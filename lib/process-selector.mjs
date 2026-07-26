import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, realpathSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const ALATAFLOW_REQUIRED_SKILLS = [
  "meta/using-alataflow/skill.md",
  "workflow/planning/skill.md",
  "quality/review/skill.md",
  "quality/verification-loop/skill.md",
];

const SUPERPOWERS_REQUIRED_SKILLS = [
  "brainstorming/SKILL.md",
  "writing-plans/SKILL.md",
  "verification-before-completion/SKILL.md",
];

/**
 * Select exactly one workflow owner.
 *
 * AlataFlow is healthy only when its CLI, skills, and self-verification are
 * all available. An incomplete AlataFlow installation must fail closed.
 */
export function selectProcessEngine(capabilities) {
  const alataReady =
    capabilities.alataflowCommand === true &&
    capabilities.alataflowSkills === true &&
    capabilities.alataflowVerified === true;

  if (alataReady) {
    return {
      mode: "alataflow",
      degraded: false,
      processOwners: ["alataflow"],
      reason: "AlataFlow CLI, Skills, and verify are all available.",
    };
  }

  if (capabilities.superpowersSkills === true) {
    return {
      mode: "superpowers",
      degraded: false,
      processOwners: ["superpowers"],
      reason: "AlataFlow is incomplete; using Superpowers as process fallback.",
    };
  }

  return {
    mode: "embedded-minimal",
    degraded: true,
    processOwners: ["embedded-minimal"],
    reason:
      "Neither AlataFlow nor Superpowers is available; using embedded-minimal.",
  };
}

function resolveCommand(
  command,
  env = process.env,
  platform = process.platform,
) {
  const probe = platform === "win32" ? "where" : "which";
  const result = spawnSync(probe, [command], {
    encoding: "utf8",
    env,
    stdio: ["ignore", "pipe", "ignore"],
  });
  if (result.status !== 0) return null;
  return result.stdout.trim().split(/\r?\n/)[0] || null;
}

function firstCompleteSkillsRoot(candidates, requiredFiles) {
  return (
    candidates.find(
      (candidate) =>
        candidate &&
        requiredFiles.every((relative) =>
          existsSync(path.join(candidate, relative)),
        ),
    ) ?? null
  );
}

function resolveGlobalNpmRoot(env, platform) {
  const npmCommandPath = resolveCommand("npm", env, platform);
  if (!npmCommandPath) return null;
  try {
    return execFileSync(npmCommandPath, ["root", "-g"], {
      encoding: "utf8",
      timeout: 10000,
      stdio: ["ignore", "pipe", "ignore"],
      env,
      shell: platform === "win32",
    }).trim();
  } catch {
    return null;
  }
}

export function inspectProcessCapabilities(options = {}) {
  const home = options.home ?? os.homedir();
  const env = options.env ?? process.env;
  const platform = options.platform ?? process.platform;
  const alataflowCommandPath = resolveCommand("alataflow", env, platform);
  const alataflowCommand = Boolean(alataflowCommandPath);
  const alataflowPackageRoot = alataflowCommandPath
    ? path.resolve(path.dirname(realpathSync(alataflowCommandPath)), "..")
    : null;
  const globalNpmRoot = alataflowCommand
    ? resolveGlobalNpmRoot(env, platform)
    : null;

  const alataflowSkillsPath = firstCompleteSkillsRoot(
    [
      alataflowPackageRoot && path.join(alataflowPackageRoot, "skills"),
      globalNpmRoot && path.join(globalNpmRoot, "alataflow", "skills"),
    ],
    ALATAFLOW_REQUIRED_SKILLS,
  );

  let alataflowVerified = false;
  let verifyEvidence = "alataflow command not found";
  if (alataflowCommand) {
    try {
      const output = execFileSync(alataflowCommandPath, ["verify"], {
        encoding: "utf8",
        timeout: 15000,
        stdio: ["ignore", "pipe", "pipe"],
        env,
        shell: platform === "win32",
      });
      alataflowVerified = true;
      verifyEvidence = output.trim().slice(0, 500);
    } catch (error) {
      verifyEvidence =
        error?.stderr?.toString().trim().slice(0, 500) ||
        error?.message ||
        "alataflow verify failed";
    }
  }

  const superpowersSkillsPath = firstCompleteSkillsRoot(
    [
      env.HIAGENT_SUPERPOWERS_HOME &&
        path.join(env.HIAGENT_SUPERPOWERS_HOME, "skills"),
      path.join(home, ".codex", "superpowers", "skills"),
      path.join(home, ".claude", "skills", "superpowers"),
    ],
    SUPERPOWERS_REQUIRED_SKILLS,
  );

  return {
    alataflowCommand,
    alataflowSkills: Boolean(alataflowSkillsPath),
    alataflowVerified,
    superpowersSkills: Boolean(superpowersSkillsPath),
    evidence: {
      alataflowCommandPath,
      alataflowSkillsPath,
      globalNpmRoot,
      alataflowVerify: verifyEvidence,
      superpowersSkillsPath,
    },
  };
}

export function detectProcessEngine(options = {}) {
  const capabilities =
    options.capabilities ?? inspectProcessCapabilities(options);
  return {
    ...selectProcessEngine(capabilities),
    capabilities,
  };
}
