import test from "node:test";
import assert from "node:assert/strict";

import { lintHiAgentPython } from "../lib/code-node-linter.mjs";

test("accepts the real HiAgent single-dict handler contract", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}

result = handler({"query": "hello"})
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("rejects multiple handler parameters", () => {
  const source = `
def handler(query="", card_state=""):
    return {"answer": query}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /single-parameter/);
});

test("rejects keyword-style tests that can create false confidence", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return params

result = handler(query="hello")
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /handler\(\{\.\.\.\}\)/);
});

test("rejects returning the merged params object without explicit unpacking", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return params
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /params\.get/);
});

test("rejects direct indexing and params.get without an explicit default", () => {
  const directIndex = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = input["query"]
    return {"answer": query}
`;
  const missingDefault = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query")
    return {"answer": query}
`;

  const directResult = lintHiAgentPython(directIndex);
  const defaultResult = lintHiAgentPython(missingDefault);
  assert.equal(directResult.valid, false);
  assert.match(directResult.errors.join("\n"), /params\.get/);
  assert.equal(defaultResult.valid, false);
  assert.match(defaultResult.errors.join("\n"), /explicit default/);
});

test("allows a no-input node that returns a fixed contract", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return {"status": "ok"}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("rejects input.get and params aliases that bypass direct params.get", () => {
  const inputGet = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = input.get("query", "")
    return {"answer": query}
`;
  const aliasRead = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    alias = params
    query = alias["query"]
    return {"answer": query}
`;

  const inputResult = lintHiAgentPython(inputGet);
  const aliasResult = lintHiAgentPython(aliasRead);
  assert.equal(inputResult.valid, false);
  assert.match(inputResult.errors.join("\n"), /only be read via params\.get/);
  assert.equal(aliasResult.valid, false);
  assert.match(aliasResult.errors.join("\n"), /only be read via params\.get/);
});

test("rejects a required-unpack expression that exists only in a comment", () => {
  const source = `
def handler(input=""):
    # params = input if isinstance(input, dict) else {}
    return {"status": "ok"}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /must first unpack with params/);
});

test("rejects invalid Python syntax", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return {
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Invalid Python syntax/);
});

test("ignores forbidden-looking patterns inside comments", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    # handler(query="fake")
    # input["query"]
    return {"status": "ok"}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("does not accept a fake handler inside a module docstring", () => {
  const source = `
"""
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return {"status": "ok"}
"""
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Missing HiAgent entry function/);
});

test("allows hash characters inside Python string defaults", () => {
  const source = `
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    tag = params.get("tag", "#general")
    return {"tag": tag}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("requires unpacking before any other executable statement", () => {
  const source = `
def handler(input=""):
    query = params.get("query", "")
    params = input if isinstance(input, dict) else {}
    return {"answer": query}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /must first unpack with params/);
});

test("rejects an async handler entry point", () => {
  const source = `
async def handler(input=""):
    params = input if isinstance(input, dict) else {}
    return {"status": "ok"}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /Missing HiAgent entry function/);
});

test("allows a function docstring before the required unpack", () => {
  const source = `
def handler(input=""):
    """Convert one HiAgent input dictionary."""
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}
`;

  const result = lintHiAgentPython(source);
  assert.equal(result.valid, true, result.errors.join("\n"));
});
