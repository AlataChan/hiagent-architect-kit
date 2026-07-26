import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(testDir, "..");
const cli = path.join(root, "bin", "hiagent-architect.mjs");

test("verify command validates the package from any working directory", () => {
  const result = spawnSync(process.execPath, [cli, "verify", "--root", root], {
    cwd: path.parse(root).root,
    encoding: "utf8",
  });

  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.match(result.stdout, /PASS/);
});

test("detect command emits exactly one process mode", () => {
  const result = spawnSync(process.execPath, [cli, "detect", "--json"], {
    cwd: root,
    encoding: "utf8",
    env: process.env,
  });

  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.ok(
    ["alataflow", "superpowers", "embedded-minimal"].includes(payload.mode),
  );
  assert.equal(payload.processOwners.length, 1);
});

test("setup supports dry-run and explicit safe destination", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-architect-test-"));
  try {
    const dryRun = spawnSync(
      process.execPath,
      [cli, "setup", "--destination", tempRoot, "--dry-run"],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(dryRun.status, 0, dryRun.stderr);
    assert.equal(existsSync(path.join(tempRoot, "hiagent-architect-kit")), false);

    const install = spawnSync(
      process.execPath,
      [cli, "setup", "--destination", tempRoot],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(install.status, 0, install.stderr);
    assert.equal(
      existsSync(
        path.join(
          tempRoot,
          "hiagent-architect-kit",
          ".codex-plugin",
          "plugin.json",
        ),
      ),
      true,
    );
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("setup refuses to copy the package onto or inside its source", () => {
  const result = spawnSync(
    process.execPath,
    [
      cli,
      "setup",
      "--destination",
      path.dirname(root),
      "--force",
    ],
    { cwd: root, encoding: "utf8" },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /source directory/);
});

test("setup --force replaces atomically and retains a recoverable backup", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-force-test-"));
  const target = path.join(tempRoot, "hiagent-architect-kit");
  try {
    const first = spawnSync(
      process.execPath,
      [cli, "setup", "--destination", tempRoot],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(first.status, 0, first.stderr);
    writeFileSync(path.join(target, "stale.md"), "old file\n");

    const replacement = spawnSync(
      process.execPath,
      [cli, "setup", "--destination", tempRoot, "--force"],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(
      replacement.status,
      0,
      `${replacement.stdout}\n${replacement.stderr}`,
    );
    assert.equal(existsSync(path.join(target, "stale.md")), false);

    const backupName = readdirSync(tempRoot).find((name) =>
      name.startsWith("hiagent-architect-kit.backup-"),
    );
    assert.ok(backupName, "force replacement should keep a backup");
    assert.equal(
      existsSync(path.join(tempRoot, backupName, "stale.md")),
      true,
    );
    assert.match(replacement.stdout, /BACKUP:/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("setup copies only files declared for publishing", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-scope-test-"));
  const unpublished = path.join(root, ".setup-unpublished-fixture");
  try {
    assert.equal(existsSync(unpublished), false);
    writeFileSync(unpublished, "development-only\n");

    const install = spawnSync(
      process.execPath,
      [cli, "setup", "--destination", tempRoot],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(install.status, 0, `${install.stdout}\n${install.stderr}`);
    assert.equal(
      existsSync(
        path.join(
          tempRoot,
          "hiagent-architect-kit",
          ".setup-unpublished-fixture",
        ),
      ),
      false,
    );
  } finally {
    rmSync(unpublished, { force: true });
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("setup rejects a destination symlink that resolves to the source", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "hiagent-link-test-"));
  try {
    const alias = path.join(tempRoot, "source-parent-alias");
    symlinkSync(path.dirname(root), alias, "dir");
    const result = spawnSync(
      process.execPath,
      [
        cli,
        "setup",
        "--destination",
        alias,
        "--dry-run",
        "--force",
      ],
      { cwd: root, encoding: "utf8" },
    );

    assert.equal(result.status, 1);
    assert.match(result.stderr, /source directory/);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("setup rejects a missing destination value instead of treating an option as a path", () => {
  const result = spawnSync(
    process.execPath,
    [
      cli,
      "setup",
      "--destination",
      "--force",
      "--dry-run",
    ],
    { cwd: root, encoding: "utf8" },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /explicit --destination/);
});
