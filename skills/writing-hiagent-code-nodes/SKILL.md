---
name: writing-hiagent-code-nodes
description: Use when writing, reviewing, testing, or debugging Python for a HiAgent Code node, especially when bound inputs appear empty or tests pass outside the platform.
---

# Writing HiAgent Code Nodes

## Runtime Contract

HiAgent merges configured node inputs into one dictionary and passes it only to the first handler parameter. Always start with:

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}
```

Never declare business inputs as separate handler parameters.

## Input and Output Rules

- Unpack every configured input explicitly with a typed-safe default.
- Normalize `None`, blank strings, malformed JSON, and unexpected object types.
- Return a dictionary whose keys exactly match configured output fields.
- Keep fixed technical constants in code unless they truly require cross-session operations control.
- Do not import unavailable packages; list any tenant dependency and platform prerequisite.
- Define timeout, retry, and ErrorConfig/DefaultOutput outside the code where the node supports them.

## Realistic Test

Call the handler exactly as HiAgent does:

```python
result = handler({"query": "Where is my order?", "locale": "en-US"})
assert result["answer"]
```

Never use `handler(query="...", locale="...")`; that can manufacture a false pass.

Test empty input, wrong types, malformed structured strings, required-field absence, normal input, and output schema.

## Gate

Save the complete node code and run:

```bash
hiagent-architect lint-code <node.py>
```

Passing the linter proves the entry contract only. Platform execution still requires a HiAgent node test with actual bindings and captured output.

## Red Flags

- multiple handler parameters;
- implicit reads from undeclared variables;
- returning prose when downstream expects an object;
- catching every exception and returning an uncontracted shape;
- local keyword-argument tests used as platform evidence.
