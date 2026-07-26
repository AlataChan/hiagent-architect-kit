#!/usr/bin/env node

import {
  cpSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { lintHiAgentPython } from "../lib/code-node-linter.mjs";
import {
  collectPublishedFiles,
  validatePackage,
} from "../lib/package-validator.mjs";
import { validatePlanText } from "../lib/plan-validator.mjs";
import { detectProcessEngine } from "../lib/process-selector.mjs";

const packageRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

function valueAfter(args, name) {
  const index = args.indexOf(name);
  const candidate = index >= 0 ? args[index + 1] : undefined;
  return candidate && !candidate.startsWith("-") ? candidate : undefined;
}

function printHelp() {
  console.log(`hiagent-architect commands:
  detect [--json]                         Detect one workflow process owner
  verify [--root <package-root>]          Validate the installed kit
  validate-plan <file>                    Validate a complete HiAgent plan
  lint-code <file>                        Lint a HiAgent Python Code node
  setup --destination <dir> [--dry-run] [--force]
                                          Copy the kit to an explicit directory`);
}

function fail(messages) {
  for (const message of messages) console.error(`ERROR: ${message}`);
  process.exitCode = 1;
}

function canonicalizePotentialPath(candidate) {
  let existing = path.resolve(candidate);
  const suffix = [];
  while (!existsSync(existing)) {
    const parent = path.dirname(existing);
    if (parent === existing) break;
    suffix.unshift(path.basename(existing));
    existing = parent;
  }
  return path.join(realpathSync(existing), ...suffix);
}

function runDetect(args) {
  const result = detectProcessEngine();
  if (args.includes("--json")) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  console.log(`process_mode=${result.mode}`);
  console.log(`reason=${result.reason}`);
}

function runVerify(args) {
  const root = path.resolve(valueAfter(args, "--root") ?? packageRoot);
  const result = validatePackage(root);
  if (!result.valid) {
    fail(result.errors);
    return;
  }
  console.log(`PASS: hiagent-architect-kit package is valid (${root})`);
  for (const warning of result.warnings) console.log(`WARN: ${warning}`);
}

function runValidatePlan(args) {
  const file = args.find((arg) => !arg.startsWith("-"));
  if (!file) {
    fail(["validate-plan requires a Markdown file path."]);
    return;
  }
  const result = validatePlanText(readFileSync(path.resolve(file), "utf8"));
  if (!result.valid) {
    fail(result.errors);
    return;
  }
  console.log(`PASS: ${path.resolve(file)}`);
  for (const warning of result.warnings) console.log(`WARN: ${warning}`);
}

function runLintCode(args) {
  const file = args.find((arg) => !arg.startsWith("-"));
  if (!file) {
    fail(["lint-code requires a Python file path."]);
    return;
  }
  const result = lintHiAgentPython(readFileSync(path.resolve(file), "utf8"));
  if (!result.valid) {
    fail(result.errors);
    return;
  }
  console.log(`PASS: ${path.resolve(file)}`);
}

function runSetup(args) {
  const destination = valueAfter(args, "--destination");
  if (!destination) {
    fail([
      "setup requires an explicit --destination to avoid writing to the wrong directory.",
    ]);
    return;
  }

  const parent = path.resolve(destination);
  const target = path.join(parent, "hiagent-architect-kit");
  const dryRun = args.includes("--dry-run");
  const force = args.includes("--force");
  const canonicalSource = realpathSync(packageRoot);
  const canonicalTarget = canonicalizePotentialPath(target);
  const relativeToSource = path.relative(canonicalSource, canonicalTarget);

  if (
    relativeToSource === "" ||
    (!relativeToSource.startsWith("..") &&
      !path.isAbsolute(relativeToSource))
  ) {
    fail([
      "Install target must not equal or sit inside the current source directory.",
    ]);
    return;
  }

  if (existsSync(target) && !force) {
    fail([
      `Target already exists: ${target}. To overwrite, pass --force explicitly.`,
    ]);
    return;
  }

  if (dryRun) {
    console.log(`DRY RUN: would install to ${target}`);
    return;
  }

  mkdirSync(parent, { recursive: true });
  const stagingContainer = mkdtempSync(
    path.join(parent, ".hiagent-architect-kit.stage-"),
  );
  const stagedTarget = path.join(stagingContainer, "hiagent-architect-kit");
  let backup = null;

  try {
    const published = collectPublishedFiles(packageRoot);
    if (published.errors.length > 0) {
      throw new Error(published.errors.join("; "));
    }
    for (const source of published.files) {
      const relative = path.relative(packageRoot, source);
      const destinationFile = path.join(stagedTarget, relative);
      mkdirSync(path.dirname(destinationFile), { recursive: true });
      cpSync(source, destinationFile, { preserveTimestamps: true });
    }

    const stagedValidation = validatePackage(stagedTarget);
    if (!stagedValidation.valid) {
      fail([
        "Staged install copy failed package validation.",
        ...stagedValidation.errors,
      ]);
      return;
    }

    if (existsSync(target)) {
      backup = path.join(
        parent,
        `hiagent-architect-kit.backup-${new Date()
          .toISOString()
          .replace(/[:.]/g, "-")}-${process.pid}`,
      );
      renameSync(target, backup);
    }

    try {
      renameSync(stagedTarget, target);
    } catch (error) {
      if (backup && existsSync(backup) && !existsSync(target)) {
        renameSync(backup, target);
        backup = null;
      }
      throw error;
    }
  } catch (error) {
    fail([`Install failed: ${error.message}`]);
    return;
  } finally {
    rmSync(stagingContainer, { recursive: true, force: true });
  }

  console.log(`PASS: installed to ${target}`);
  if (backup) console.log(`BACKUP: previous installation kept at ${backup}`);
}

const [command, ...args] = process.argv.slice(2);
switch (command) {
  case "detect":
    runDetect(args);
    break;
  case "verify":
    runVerify(args);
    break;
  case "validate-plan":
    runValidatePlan(args);
    break;
  case "lint-code":
    runLintCode(args);
    break;
  case "setup":
    runSetup(args);
    break;
  case "--help":
  case "-h":
  case undefined:
    printHelp();
    break;
  default:
    fail([`Unknown command: ${command}`]);
    printHelp();
}
