import test from "node:test";
import assert from "node:assert/strict";
import {
  cpSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { validatePackage } from "../lib/package-validator.mjs";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(testDir, "..");

test("rejects machine-specific absolute paths in executable runtime files", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-package-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    writeFileSync(
      path.join(copy, "bin", "bad.mjs"),
      `export const source = "${"/" + "Users/example/private/repo"}";\n`,
    );

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /Published file contains/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects personal paths, private hosts, and secret-like values in references", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-reference-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    writeFileSync(
      path.join(copy, "references", "leak.md"),
      [
        `file=${"/" + "Users/example/private/input.txt"}`,
        `endpoint=http://${["192", "168", "1", "10"].join(".")}:8080`,
        `api_key=${"sk-" + "example-secret-value"}`,
      ].join("\n"),
    );

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /references still contains sensitive/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects an invalid plugin manifest", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-manifest-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    writeFileSync(
      path.join(copy, ".codex-plugin", "plugin.json"),
      "{ invalid json",
    );

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /plugin\.json is not valid JSON/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects a plugin manifest version that differs from package.json", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-version-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    const pluginFile = path.join(copy, ".codex-plugin", "plugin.json");
    const plugin = JSON.parse(readFileSync(pluginFile, "utf8"));
    plugin.version = "9.9.9";
    writeFileSync(pluginFile, `${JSON.stringify(plugin, null, 2)}\n`);

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /must match package\.json/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects a Skill without valid frontmatter", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-skill-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    writeFileSync(
      path.join(copy, "skills", "using-hiagent-architect", "SKILL.md"),
      "# Missing frontmatter\n",
    );

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /missing YAML frontmatter/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("scans every file declared for publishing", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-publish-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    writeFileSync(
      path.join(copy, "docs", "published-leak.txt"),
      `token=${"sk-" + "not-a-real-secret"}\n`,
    );

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /docs\/published-leak\.txt/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects symbolic links in the published file set", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-symlink-"));
  const copy = path.join(tempRoot, "kit");
  try {
    cpSync(root, copy, { recursive: true });
    const external = path.join(tempRoot, "external.txt");
    writeFileSync(external, "external content\n");
    symlinkSync(external, path.join(copy, "docs", "external-link.txt"));

    const result = validatePackage(copy);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /must not be symlinks/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});
