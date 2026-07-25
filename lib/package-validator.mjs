import {
  existsSync,
  lstatSync,
  readdirSync,
  readFileSync,
} from "node:fs";
import path from "node:path";

const REQUIRED_PATHS = [
  ".codex-plugin/plugin.json",
  "README.md",
  "agents/hiagent-solution-architect.md",
  "adapters/alataflow.md",
  "adapters/superpowers.md",
  "adapters/embedded-minimal.md",
  "references/index.md",
  "references/hiagent-runtime-rules.md",
  "templates/full-implementation-plan.md",
  "skills/using-hiagent-architect/SKILL.md",
  "skills/designing-hiagent-solutions/SKILL.md",
  "skills/writing-hiagent-implementation-plans/SKILL.md",
  "skills/reviewing-hiagent-plans/SKILL.md",
  "skills/writing-hiagent-code-nodes/SKILL.md",
  "skills/routing-hiagent-handbook/SKILL.md",
  "skills/diagnosing-hiagent-workflows/SKILL.md",
];

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    const absolute = path.join(directory, entry);
    const metadata = lstatSync(absolute);
    if (metadata.isSymbolicLink()) {
      files.push(absolute);
    } else if (metadata.isDirectory()) {
      files.push(...walk(absolute));
    } else {
      files.push(absolute);
    }
  }
  return files;
}

const SENSITIVE_PATTERN =
  /\/Users\/[^/\s]+\/|[A-Za-z]:\\Users\\|\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}|33\.234\.\d{1,3}\.\d{1,3})\b|\bsk-[A-Za-z0-9_-]{8,}\b/;

function parseJson(file, label, errors) {
  try {
    return JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${label} 不是有效 JSON：${error.message}`);
    return null;
  }
}

function publishedFiles(root, packageJson, errors) {
  const entries = Array.isArray(packageJson?.files) ? packageJson.files : [];
  if (entries.length === 0) {
    errors.push("package.json 必须通过 files 明确声明发布范围。");
    return [];
  }

  const files = new Set([path.join(root, "package.json")]);
  for (const entry of entries) {
    if (typeof entry !== "string" || entry.trim() === "") {
      errors.push("package.json files 只能包含非空字符串。");
      continue;
    }

    const absolute = path.resolve(root, entry);
    const relative = path.relative(root, absolute);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      errors.push(`package.json files 越出包目录：${entry}`);
      continue;
    }
    if (!existsSync(absolute)) {
      errors.push(`package.json files 指向不存在的路径：${entry}`);
      continue;
    }

    const metadata = lstatSync(absolute);
    if (metadata.isSymbolicLink()) {
      errors.push(`发布清单不允许符号链接：${entry}`);
      continue;
    }
    if (metadata.isDirectory()) {
      for (const file of walk(absolute)) files.add(file);
    } else {
      files.add(absolute);
    }
  }
  for (const file of files) {
    if (lstatSync(file).isSymbolicLink()) {
      errors.push(`发布文件不允许符号链接：${path.relative(root, file)}`);
    }
  }
  return [...files];
}

export function collectPublishedFiles(root) {
  const errors = [];
  const packageJson = parseJson(
    path.join(root, "package.json"),
    "package.json",
    errors,
  );
  return {
    files: publishedFiles(root, packageJson, errors),
    errors,
    packageJson,
  };
}

function validatePluginManifest(root, packageJson, errors) {
  const relative = ".codex-plugin/plugin.json";
  const manifest = parseJson(path.join(root, relative), relative, errors);
  if (!manifest) return;

  if (manifest.name !== "hiagent-architect-kit") {
    errors.push(`${relative} name 必须是 hiagent-architect-kit。`);
  }
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(manifest.version ?? "")) {
    errors.push(`${relative} version 必须是语义化版本。`);
  }
  if (
    packageJson &&
    (manifest.name !== packageJson.name ||
      manifest.version !== packageJson.version)
  ) {
    errors.push(`${relative} 的 name/version 必须与 package.json 一致。`);
  }
  if (manifest.skills !== "./skills/") {
    errors.push(`${relative} skills 必须指向 ./skills/。`);
  }
  if (
    typeof manifest.description !== "string" ||
    manifest.description.trim() === ""
  ) {
    errors.push(`${relative} description 不能为空。`);
  }
}

function parseSkillFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;

  const values = {};
  const keys = [];
  for (const line of match[1].split(/\r?\n/)) {
    if (line.trim() === "") continue;
    const field = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.+)$/);
    if (!field) return { invalidLine: line, keys, values };
    keys.push(field[1]);
    values[field[1]] = field[2].trim();
  }
  return { invalidLine: null, keys, values };
}

function validateSkills(root, errors) {
  const skillsRoot = path.join(root, "skills");
  if (!existsSync(skillsRoot)) return;

  for (const entry of readdirSync(skillsRoot)) {
    const skillRoot = path.join(skillsRoot, entry);
    if (!lstatSync(skillRoot).isDirectory()) continue;
    const file = path.join(skillRoot, "SKILL.md");
    if (!existsSync(file)) {
      errors.push(`Skill 缺少 SKILL.md：skills/${entry}`);
      continue;
    }

    const frontmatter = parseSkillFrontmatter(readFileSync(file, "utf8"));
    if (!frontmatter) {
      errors.push(`Skill 缺少 YAML frontmatter：skills/${entry}/SKILL.md`);
      continue;
    }
    if (frontmatter.invalidLine) {
      errors.push(
        `Skill frontmatter 含无效行：skills/${entry}/SKILL.md：${frontmatter.invalidLine}`,
      );
      continue;
    }

    const unexpected = frontmatter.keys.filter(
      (key) => !["name", "description"].includes(key),
    );
    if (unexpected.length > 0) {
      errors.push(
        `Skill frontmatter 仅允许 name/description：skills/${entry}/SKILL.md`,
      );
    }
    if (frontmatter.values.name !== entry) {
      errors.push(`Skill name 必须与目录名一致：skills/${entry}/SKILL.md`);
    }
    if (!frontmatter.values.description?.startsWith("Use when ")) {
      errors.push(
        `Skill description 必须以 “Use when ” 开头：skills/${entry}/SKILL.md`,
      );
    }
  }
}

export function validatePackage(root) {
  const errors = [];
  const warnings = [];

  for (const relative of REQUIRED_PATHS) {
    if (!existsSync(path.join(root, relative))) {
      errors.push(`缺少必需文件：${relative}`);
    }
  }

  const referencesRoot = path.join(root, "references");
  if (existsSync(referencesRoot)) {
    for (const file of walk(referencesRoot)) {
      if (path.extname(file).toLowerCase() !== ".md") {
        errors.push(
          `references 只允许 Markdown：${path.relative(root, file)}`,
        );
        continue;
      }

      const content = readFileSync(file, "utf8");
      if (SENSITIVE_PATTERN.test(content)) {
        errors.push(
          `references 未完成脱敏：${path.relative(root, file)}`,
        );
      }
    }
  }

  const published = collectPublishedFiles(root);
  errors.push(...published.errors);
  validatePluginManifest(root, published.packageJson, errors);
  validateSkills(root, errors);

  for (const file of published.files) {
    const content = readFileSync(file).toString("utf8");
    if (SENSITIVE_PATTERN.test(content)) {
      errors.push(`发布文件包含本机路径、内网地址或密钥：${path.relative(root, file)}`);
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}
