import { lintHiAgentPython } from "./code-node-linter.mjs";

const REQUIRED_SECTIONS = [
  ["Document information", "Document information and authority"],
  ["Requirements", "Requirements, scope, and non-goals"],
  ["Architecture", "Architecture design and decisions"],
  ["Inputs, variables, and state", "Inputs, variables, and state"],
  ["Output protocol", "Output protocol and enums"],
  ["Node inventory", "Chatflow Node inventory"],
  ["Node detailed configuration", "Node detailed configuration"],
  ["Exception handling", "Exception handling and default outputs"],
  ["Testing and acceptance", "Testing and acceptance"],
  ["Release, monitoring, and rollback", "Release, monitoring, and rollback"],
  ["Integration checklist", "Integration checklist"],
  ["Revision history", "Revision history"],
];

const NON_SELF_CONTAINED_PATTERNS = [
  /参考(?:旧版|历史|原有|之前)(?:文档|方案)?/,
  /代码同(?:旧版|上|前)/,
  /提示词同(?:旧版|上|前)/,
  /配置同(?:旧版|上|前)/,
  /详见(?:旧版|历史|原有|之前)(?:文档|方案)?/,
  /此处省略|略$/,
  /same as (?:old|previous|prior)(?:\s+(?:doc|document|plan|version))?/i,
  /see (?:old|previous|prior)(?:\s+(?:doc|document|plan|version))?/i,
  /omitted here|details omitted/i,
  /code same as (?:above|before|old)/i,
  /prompt same as (?:above|before|old)/i,
];

const REQUIRED_NODE_SUBSECTIONS = [
  "Basic config",
  "Inputs",
  "Outputs",
  "Full Prompt",
  "Full Code",
  "Selector / wiring",
  "ErrorConfig and DefaultOutput",
  "Node tests",
];

const BLOCKER_FIELDS = ["Owner", "Impact", "Unblock condition"];

/**
 * Normalize a table cell that may wrap a node name in backticks.
 * @param {string} value
 * @returns {string}
 */
function normalizeNodeName(value) {
  return value.trim().replace(/^`|`$/g, "");
}

/**
 * @param {string} text
 * @returns {{name: string, type: string}[]}
 */
function extractNodeInventory(text) {
  const section = text.match(
    /^##\s+6\..*Node inventory\s*$([\s\S]*?)(?=^###\s+6\.1|^##\s+7\.)/im,
  )?.[1];
  if (!section) return [];

  return section
    .split(/\r?\n/)
    .filter((line) => /^\s*\|/.test(line))
    .map((line) => {
      const cells = line.split("|");
      return {
        name: normalizeNodeName(cells[1] ?? ""),
        type: normalizeNodeName(cells[2] ?? ""),
      };
    })
    .filter(
      ({ name }) =>
        name &&
        name !== "Node" &&
        !/^:?-{3,}:?$/.test(name),
    );
}

/**
 * @param {string} text
 * @returns {Map<string, string>}
 */
function extractNodeDetails(text) {
  const section = text.match(
    /^##\s+7\..*Node detailed configuration\s*$([\s\S]*?)(?=^##\s+8\.)/m,
  )?.[1];
  if (!section) return new Map();

  const headingPattern = /^###\s+7\.[^\s]+\s+`?([^`\n]+)`?\s*$/gm;
  const headings = [...section.matchAll(headingPattern)];
  const details = new Map();

  headings.forEach((match, index) => {
    const name = normalizeNodeName(match[1]);
    const start = (match.index ?? 0) + match[0].length;
    const end =
      index + 1 < headings.length
        ? headings[index + 1].index
        : section.length;
    details.set(name, section.slice(start, end));
  });
  return details;
}

/**
 * @param {string} block
 * @param {string} title
 * @returns {string|undefined}
 */
function subsectionBody(block, title) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return block.match(
    new RegExp(
      `^####\\s+${escaped}\\s*$([\\s\\S]*?)(?=^####\\s+|(?![\\s\\S]))`,
      "m",
    ),
  )?.[1]?.trim();
}

/**
 * @param {string} body
 * @returns {boolean}
 */
function hasTableDataRow(body) {
  const rows = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|") && line.endsWith("|"));
  if (rows.length < 3) return false;

  return rows.slice(2).some((row) => {
    const cells = row
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());
    return cells.some((cell) => cell && !/^:?-{3,}:?$/.test(cell));
  });
}

/**
 * @param {string[]} lines
 * @param {number} index
 * @returns {boolean}
 */
function blockerLineIsComplete(lines, index) {
  const line = lines[index];
  const fieldAlternation = BLOCKER_FIELDS.join("|");
  if (!line.trim().startsWith("|")) {
    return BLOCKER_FIELDS.every((field) => {
      const match = line.match(
        new RegExp(
          `${field}\\s*[:=：]\\s*(.*?)(?=\\s*(?:${fieldAlternation})\\s*[:=：]|[；;]|$)`,
        ),
      );
      return match && isMeaningfulValue(match[1]);
    });
  }

  const header = lines
    .slice(Math.max(0, index - 5), index)
    .reverse()
    .find((candidate) =>
      BLOCKER_FIELDS.every((field) => candidate.includes(field)),
    );
  if (!header) return false;

  const headers = header
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
  const cells = line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
  return BLOCKER_FIELDS.every((field) => {
    const fieldIndex = headers.indexOf(field);
    return fieldIndex >= 0 && isMeaningfulValue(cells[fieldIndex]);
  });
}

/**
 * @param {string|undefined} value
 * @returns {boolean}
 */
function isMeaningfulValue(value) {
  const normalized = value?.trim().replace(/[。,.，]+$/, "") ?? "";
  return (
    normalized !== "" &&
    !/^(?:[-—/]|待定|待补充|TBD|N\/A|null|None)$/i.test(normalized)
  );
}

/**
 * Validate a full HiAgent implementation plan markdown document.
 * @param {string} text
 * @returns {{valid: boolean, errors: string[], warnings: string[]}}
 */
export function validatePlanText(text) {
  const errors = [];
  const warnings = [];

  if (!/^#\s+\S+/m.test(text)) {
    errors.push("Missing top-level title.");
  }

  for (const [keyword, label] of REQUIRED_SECTIONS) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const heading = new RegExp(`^##\\s+.*${escaped}`, "im");
    if (!heading.test(text)) {
      errors.push(`Missing required section: ${label}.`);
    }
  }

  if (!/```mermaid[\s\S]+?```/m.test(text)) {
    errors.push("Architecture must include a Mermaid diagram.");
  }

  if (!/\|\s*Node\s*\|\s*Type\s*\|/.test(text)) {
    errors.push('Node inventory must include "Node" and "Type" columns.');
  }

  if (NON_SELF_CONTAINED_PATTERNS.some((pattern) => pattern.test(text))) {
    errors.push(
      "Plan must be self-contained; do not defer implementation details to old documents or omit them.",
    );
  }

  const withoutExplicitBlockers = text
    .replaceAll("TBD (blocking)", "")
    .replaceAll("TBD（阻塞）", "");
  if (/\bTBD\b|TODO|\[待补充\]|\[to be filled\]/i.test(withoutExplicitBlockers)) {
    errors.push(
      "Open items must be written as TBD (blocking) with unblock conditions.",
    );
  }

  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (
      (line.includes("TBD (blocking)") || line.includes("TBD（阻塞）")) &&
      !blockerLineIsComplete(lines, index)
    ) {
      errors.push(
        "Each TBD (blocking) must include Owner, Impact, and Unblock condition.",
      );
    }
  });

  if (
    /<(?:项目名称|姓名或角色|事项|影响|证据|project name|name or role|item|impact|evidence|node_name|字段\/条件|field\/condition|依赖|dependency|YYYY-MM-DD)>/.test(
      text,
    )
  ) {
    errors.push(
      "Plan still contains template placeholders and cannot be a Final implementation plan.",
    );
  }

  const inventory = extractNodeInventory(text);
  const details = extractNodeDetails(text);
  if (inventory.length === 0) {
    errors.push("Node inventory has no recognizable node rows.");
  }

  for (const { name: node, type } of inventory) {
    const block = details.get(node);
    if (!block) {
      errors.push(
        `Node ${node} is listed in the inventory but lacks detailed configuration.`,
      );
      continue;
    }

    for (const subsection of REQUIRED_NODE_SUBSECTIONS) {
      const body = subsectionBody(block, subsection);
      if (!body) {
        errors.push(
          `Node ${node} is missing non-empty subsection "${subsection}".`,
        );
      }
    }

    const errorConfig = subsectionBody(
      block,
      "ErrorConfig and DefaultOutput",
    );
    if (
      errorConfig &&
      !/DefaultOutput|default output|N\/A|不适用/i.test(errorConfig)
    ) {
      errors.push(
        `Node ${node} ErrorConfig subsection must provide DefaultOutput/default output, or explicitly say N/A.`,
      );
    }

    const basic = subsectionBody(block, "Basic config") ?? "";
    const input = subsectionBody(block, "Inputs") ?? "";
    const output = subsectionBody(block, "Outputs") ?? "";
    const prompt = subsectionBody(block, "Full Prompt") ?? "";
    const code = subsectionBody(block, "Full Code") ?? "";
    const tests = subsectionBody(block, "Node tests") ?? "";

    if (!/\|\s*Item\s*\|\s*Value\s*\|/.test(basic)) {
      errors.push(
        `Node ${node} Basic config must provide a complete Item/Value table.`,
      );
    } else if (!hasTableDataRow(basic)) {
      errors.push(
        `Node ${node} Basic config table must include at least one data row.`,
      );
    }
    if (!/\|\s*Parameter\s*\|/.test(input)) {
      errors.push(
        `Node ${node} Inputs must provide a per-field parameter table.`,
      );
    } else if (!hasTableDataRow(input)) {
      errors.push(
        `Node ${node} Inputs table must include at least one data row.`,
      );
    }
    if (!/\|\s*Field\s*\|/.test(output)) {
      errors.push(
        `Node ${node} Outputs must provide a per-field output table.`,
      );
    } else if (!hasTableDataRow(output)) {
      errors.push(
        `Node ${node} Outputs table must include at least one data row.`,
      );
    }
    if (!/\|\s*Case\s*\|/.test(tests)) {
      errors.push(
        `Node ${node} Node tests must provide an executable test table.`,
      );
    } else if (!hasTableDataRow(tests)) {
      errors.push(
        `Node ${node} Node tests table must include at least one data row.`,
      );
    }

    if (
      /Agent|LLM|intent/i.test(type) &&
      (/^\s*(?:N\/A|不适用)/i.test(prompt) || prompt.length < 40)
    ) {
      errors.push(
        `Node ${node} is ${type}; Full Prompt must provide real content.`,
      );
    }
    if (/Code/i.test(type)) {
      const codeBlock = code.match(
        /```(?:python)?[^\n]*\n([\s\S]*?)```/i,
      )?.[1];
      if (codeBlock === undefined) {
        errors.push(
          `Node ${node} is ${type}; Full Code must provide a code block.`,
        );
      } else if (!codeBlock.trim()) {
        errors.push(
          `Node ${node} is ${type}; Full Code block must be non-empty.`,
        );
      } else {
        const lint = lintHiAgentPython(codeBlock);
        for (const lintError of lint.errors) {
          errors.push(
            `Node ${node} Code violates HiAgent contract: ${lintError}`,
          );
        }
      }
    }
    const isStartNode = /Start/i.test(type);
    if (!isStartNode) {
      if (
        !/(?:DefaultOutput|default output)/i.test(errorConfig ?? "") ||
        /^\s*(?:N\/A|不适用)(?:[。；;\s]|$)/i.test(errorConfig ?? "")
      ) {
        errors.push(
          `Node ${node} is not a Start node and must provide a concrete ErrorConfig/DefaultOutput.`,
        );
      }
      if (
        /(?:DefaultOutput|default output)\s*(?:is|为|[:：=|])?\s*(?:none|empty|unset|N\/A|不适用|null|None|无|\{\s*\}|\[\s*\]|["']{2})(?:[|。．.;；\s]|$)/i.test(
          errorConfig ?? "",
        )
      ) {
        errors.push(
          `Node ${node} DefaultOutput must provide a concrete value downstream can consume.`,
        );
      }
    }
  }

  for (const node of details.keys()) {
    if (!inventory.some((item) => item.name === node)) {
      errors.push(
        `Node detail ${node} does not appear in the node inventory.`,
      );
    }
  }

  if (!/ErrorConfig|DefaultOutput|exception ignore|异常忽略/i.test(text)) {
    warnings.push(
      "No clear HiAgent exception-configuration keywords were found.",
    );
  }

  return { valid: errors.length === 0, errors, warnings };
}
