import test from "node:test";
import assert from "node:assert/strict";
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  detectProcessEngine,
  inspectProcessCapabilities,
  selectProcessEngine,
} from "../lib/process-selector.mjs";

function writeAlataFlowSkills(packageRoot) {
  const files = [
    "meta/using-alataflow/skill.md",
    "workflow/planning/skill.md",
    "quality/review/skill.md",
    "quality/verification-loop/skill.md",
  ];
  for (const relative of files) {
    const file = path.join(packageRoot, "skills", relative);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, "# fixture\n");
  }
}

test("selects AlataFlow only when command, skills, and verification are available", () => {
  const result = selectProcessEngine({
    alataflowCommand: true,
    alataflowSkills: true,
    alataflowVerified: true,
    superpowersSkills: true,
  });

  assert.equal(result.mode, "alataflow");
  assert.equal(result.degraded, false);
  assert.equal(result.processOwners.length, 1);
});

test("falls back to Superpowers when AlataFlow is incomplete", () => {
  const result = selectProcessEngine({
    alataflowCommand: true,
    alataflowSkills: false,
    alataflowVerified: true,
    superpowersSkills: true,
  });

  assert.equal(result.mode, "superpowers");
  assert.deepEqual(result.processOwners, ["superpowers"]);
});

test("uses embedded-minimal mode when neither process engine is available", () => {
  const result = selectProcessEngine({
    alataflowCommand: false,
    alataflowSkills: false,
    alataflowVerified: false,
    superpowersSkills: false,
  });

  assert.equal(result.mode, "embedded-minimal");
  assert.equal(result.degraded, true);
  assert.deepEqual(result.processOwners, ["embedded-minimal"]);
});

test("does not allow an environment override to bypass healthy AlataFlow", () => {
  const result = detectProcessEngine({
    capabilities: {
      alataflowCommand: true,
      alataflowSkills: true,
      alataflowVerified: true,
      superpowersSkills: true,
    },
    env: {
      HIAGENT_FORCE_PROCESS_MODE: "superpowers",
    },
  });

  assert.equal(result.mode, "alataflow");
  assert.deepEqual(result.processOwners, ["alataflow"]);
});

test("recognizes a globally installed AlataFlow package from PATH", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "fake-alataflow-"));
  try {
    const packageRoot = path.join(tempRoot, "lib", "node_modules", "alataflow");
    const packageBin = path.join(packageRoot, "bin", "alataflow.js");
    const globalBin = path.join(tempRoot, "bin");
    mkdirSync(path.dirname(packageBin), { recursive: true });
    writeAlataFlowSkills(packageRoot);
    mkdirSync(globalBin, { recursive: true });
    writeFileSync(
      packageBin,
      `#!${process.execPath}\nif (process.argv[2] === 'verify') console.log('verified'); else process.exit(1);\n`,
    );
    chmodSync(packageBin, 0o755);
    symlinkSync(packageBin, path.join(globalBin, "alataflow"));

    const capabilities = inspectProcessCapabilities({
      home: path.join(tempRoot, "empty-home"),
      env: {
        PATH: [
          globalBin,
          path.dirname(process.execPath),
          "/usr/bin",
          "/bin",
        ].join(path.delimiter),
      },
    });

    assert.equal(capabilities.alataflowCommand, true);
    assert.equal(capabilities.alataflowSkills, true);
    assert.equal(capabilities.alataflowVerified, true);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("derives the global package from npm root when the CLI is a wrapper", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "wrapped-alataflow-"));
  try {
    const globalBin = path.join(tempRoot, "bin");
    const npmRoot = path.join(tempRoot, "npm-global", "lib", "node_modules");
    mkdirSync(globalBin, { recursive: true });
    writeAlataFlowSkills(path.join(npmRoot, "alataflow"));

    const alataWrapper = path.join(globalBin, "alataflow");
    writeFileSync(
      alataWrapper,
      `#!${process.execPath}\nif (process.argv[2] === 'verify') console.log('verified'); else process.exit(1);\n`,
    );
    chmodSync(alataWrapper, 0o755);

    const npmWrapper = path.join(globalBin, "npm");
    writeFileSync(
      npmWrapper,
      `#!${process.execPath}\nif (process.argv.slice(2).join(' ') === 'root -g') console.log(${JSON.stringify(npmRoot)}); else process.exit(1);\n`,
    );
    chmodSync(npmWrapper, 0o755);

    const capabilities = inspectProcessCapabilities({
      home: path.join(tempRoot, "empty-home"),
      env: {
        PATH: [
          globalBin,
          path.dirname(process.execPath),
          "/usr/bin",
          "/bin",
        ].join(path.delimiter),
      },
    });

    assert.equal(capabilities.alataflowCommand, true);
    assert.equal(capabilities.alataflowSkills, true);
    assert.equal(capabilities.alataflowVerified, true);
    assert.equal(
      capabilities.evidence.alataflowSkillsPath,
      path.join(npmRoot, "alataflow", "skills"),
    );
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("rejects an AlataFlow install with an empty skills directory", () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), "empty-alataflow-"));
  try {
    const packageRoot = path.join(tempRoot, "lib", "node_modules", "alataflow");
    const packageBin = path.join(packageRoot, "bin", "alataflow.js");
    const globalBin = path.join(tempRoot, "bin");
    mkdirSync(path.dirname(packageBin), { recursive: true });
    mkdirSync(path.join(packageRoot, "skills"), { recursive: true });
    mkdirSync(globalBin, { recursive: true });
    writeFileSync(
      packageBin,
      `#!${process.execPath}\nif (process.argv[2] === 'verify') console.log('verified'); else process.exit(1);\n`,
    );
    chmodSync(packageBin, 0o755);
    symlinkSync(packageBin, path.join(globalBin, "alataflow"));

    const capabilities = inspectProcessCapabilities({
      home: path.join(tempRoot, "empty-home"),
      env: {
        PATH: [
          globalBin,
          path.dirname(process.execPath),
          "/usr/bin",
          "/bin",
        ].join(path.delimiter),
      },
    });

    assert.equal(capabilities.alataflowCommand, true);
    assert.equal(capabilities.alataflowVerified, true);
    assert.equal(capabilities.alataflowSkills, false);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});
