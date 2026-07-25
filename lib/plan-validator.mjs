import { lintHiAgentPython } from "./code-node-linter.mjs";

const REQUIRED_SECTIONS = [
  ["文档信息", "文档信息与权威边界"],
  ["需求", "需求、范围与非目标"],
  ["架构设计", "架构设计与决策"],
  ["输入、变量与状态", "输入、变量与状态"],
  ["输出协议", "输出协议与枚举"],
  ["节点总表", "Chatflow 节点总表"],
  ["节点详细配置", "节点详细配置"],
  ["异常处理", "异常处理与默认输出"],
  ["测试与验收", "测试与验收"],
  ["上线、监控与回滚", "上线、监控与回滚"],
  ["对接确认项", "对接确认项"],
  ["修订记录", "修订记录"],
];

const NON_SELF_CONTAINED_PATTERNS = [
  /参考(?:旧版|历史|原有|之前)(?:文档|方案)?/,
  /代码同(?:旧版|上|前)/,
  /提示词同(?:旧版|上|前)/,
  /配置同(?:旧版|上|前)/,
  /详见(?:旧版|历史|原有|之前)(?:文档|方案)?/,
  /此处省略|略$/,
];

const REQUIRED_NODE_SUBSECTIONS = [
  "基本配置",
  "输入",
  "输出",
  "完整 Prompt",
  "完整 Code",
  "Selector / 接线",
  "ErrorConfig 与 DefaultOutput",
  "节点测试",
];

function normalizeNodeName(value) {
  return value.trim().replace(/^`|`$/g, "");
}

function extractNodeInventory(text) {
  const section = text.match(
    /^##\s+6\..*节点总表\s*$([\s\S]*?)(?=^###\s+6\.1|^##\s+7\.)/m,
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
        name !== "节点" &&
        !/^:?-{3,}:?$/.test(name),
    );
}

function extractNodeDetails(text) {
  const section = text.match(
    /^##\s+7\..*节点详细配置\s*$([\s\S]*?)(?=^##\s+8\.)/m,
  )?.[1];
  if (!section) return new Map();

  const headingPattern =
    /^###\s+7\.[^\s]+\s+`?([^`\n]+)`?\s*$/gm;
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

function subsectionBody(block, title) {
  const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return block.match(
    new RegExp(
      `^####\\s+${escaped}\\s*$([\\s\\S]*?)(?=^####\\s+|(?![\\s\\S]))`,
      "m",
    ),
  )?.[1]?.trim();
}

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
    return cells.some(
      (cell) => cell && !/^:?-{3,}:?$/.test(cell),
    );
  });
}

function blockerLineIsComplete(lines, index) {
  const line = lines[index];
  if (!line.trim().startsWith("|")) {
    return ["负责人", "影响", "解除条件"].every((field) => {
      const match = line.match(
        new RegExp(
          `${field}\\s*[:=：]\\s*(.*?)(?=\\s*(?:负责人|影响|解除条件)\\s*[:=：]|[；;]|$)`,
        ),
      );
      return match && isMeaningfulValue(match[1]);
    });
  }

  const header = lines
    .slice(Math.max(0, index - 5), index)
    .reverse()
    .find(
      (candidate) =>
        candidate.includes("负责人") &&
        candidate.includes("影响") &&
        candidate.includes("解除条件"),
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
  return ["负责人", "影响", "解除条件"].every((field) => {
    const fieldIndex = headers.indexOf(field);
    return (
      fieldIndex >= 0 &&
      isMeaningfulValue(cells[fieldIndex])
    );
  });
}

function isMeaningfulValue(value) {
  const normalized = value?.trim().replace(/[。,.，]+$/, "") ?? "";
  return (
    normalized !== "" &&
    !/^(?:[-—/]|待定|待补充|TBD|N\/A|null|None)$/i.test(normalized)
  );
}

export function validatePlanText(text) {
  const errors = [];
  const warnings = [];

  if (!/^#\s+\S+/m.test(text)) {
    errors.push("缺少一级标题。");
  }

  for (const [keyword, label] of REQUIRED_SECTIONS) {
    const heading = new RegExp(`^##\\s+.*${keyword}`, "m");
    if (!heading.test(text)) {
      errors.push(`缺少必需章节：${label}。`);
    }
  }

  if (!/```mermaid[\s\S]+?```/m.test(text)) {
    errors.push("架构设计必须包含 Mermaid 图。");
  }

  if (!/\|\s*节点\s*\|\s*类型\s*\|/.test(text)) {
    errors.push("节点总表必须包含“节点”和“类型”列。");
  }

  if (NON_SELF_CONTAINED_PATTERNS.some((pattern) => pattern.test(text))) {
    errors.push("方案必须自包含，不能把实现细节委托给旧文档或省略。");
  }

  const withoutExplicitBlockers = text.replaceAll("TBD（阻塞）", "");
  if (/\bTBD\b|TODO|\[待补充\]/i.test(withoutExplicitBlockers)) {
    errors.push("未决项必须写成 TBD（阻塞）并说明解除条件。");
  }

  const lines = text.split(/\r?\n/);
  lines.forEach((line, index) => {
    if (
      line.includes("TBD（阻塞）") &&
      !blockerLineIsComplete(lines, index)
    ) {
      errors.push(
        "每个 TBD（阻塞）必须同时写明负责人、影响和解除条件。",
      );
    }
  });

  if (
    /<(?:项目名称|姓名或角色|事项|影响|证据|node_name|字段\/条件|依赖|YYYY-MM-DD)>/.test(
      text,
    )
  ) {
    errors.push("方案仍包含模板占位符，不能作为 Final 实施方案。");
  }

  const inventory = extractNodeInventory(text);
  const details = extractNodeDetails(text);
  if (inventory.length === 0) {
    errors.push("节点总表没有可识别的节点行。");
  }

  for (const { name: node, type } of inventory) {
    const block = details.get(node);
    if (!block) {
      errors.push(`节点 ${node} 已列入节点总表，但缺少对应的详细配置。`);
      continue;
    }

    for (const subsection of REQUIRED_NODE_SUBSECTIONS) {
      const body = subsectionBody(block, subsection);
      if (!body) {
        errors.push(`节点 ${node} 缺少非空的“${subsection}”小节。`);
      }
    }

    const errorConfig = subsectionBody(
      block,
      "ErrorConfig 与 DefaultOutput",
    );
    if (
      errorConfig &&
      !/DefaultOutput|默认输出|不适用/.test(errorConfig)
    ) {
      errors.push(
        `节点 ${node} 的 ErrorConfig 小节必须给出 DefaultOutput/默认输出，或明确说明不适用。`,
      );
    }

    const basic = subsectionBody(block, "基本配置") ?? "";
    const input = subsectionBody(block, "输入") ?? "";
    const output = subsectionBody(block, "输出") ?? "";
    const prompt = subsectionBody(block, "完整 Prompt") ?? "";
    const code = subsectionBody(block, "完整 Code") ?? "";
    const tests = subsectionBody(block, "节点测试") ?? "";

    if (!/\|\s*项目\s*\|\s*值\s*\|/.test(basic)) {
      errors.push(`节点 ${node} 的基本配置必须提供“项目/值”完整表格。`);
    } else if (!hasTableDataRow(basic)) {
      errors.push(`节点 ${node} 的基本配置表必须至少包含一条数据行。`);
    }
    if (!/\|\s*参数\s*\|/.test(input)) {
      errors.push(`节点 ${node} 的输入必须提供逐字段参数表。`);
    } else if (!hasTableDataRow(input)) {
      errors.push(`节点 ${node} 的输入表必须至少包含一条数据行。`);
    }
    if (!/\|\s*字段\s*\|/.test(output)) {
      errors.push(`节点 ${node} 的输出必须提供逐字段输出表。`);
    } else if (!hasTableDataRow(output)) {
      errors.push(`节点 ${node} 的输出表必须至少包含一条数据行。`);
    }
    if (!/\|\s*用例\s*\|/.test(tests)) {
      errors.push(`节点 ${node} 的节点测试必须提供可执行测试表。`);
    } else if (!hasTableDataRow(tests)) {
      errors.push(`节点 ${node} 的节点测试表必须至少包含一条数据行。`);
    }

    if (
      /Agent|LLM|意图识别/i.test(type) &&
      (/^\s*不适用/.test(prompt) || prompt.length < 40)
    ) {
      errors.push(`节点 ${node} 是 ${type}，完整 Prompt 必须提供实际内容。`);
    }
    if (/Code|代码/i.test(type)) {
      const codeBlock = code.match(
        /```(?:python)?[^\n]*\n([\s\S]*?)```/i,
      )?.[1];
      if (codeBlock === undefined) {
        errors.push(`节点 ${node} 是 ${type}，完整 Code 必须提供代码块。`);
      } else if (!codeBlock.trim()) {
        errors.push(`节点 ${node} 是 ${type}，完整 Code 代码块必须非空。`);
      } else {
        const lint = lintHiAgentPython(codeBlock);
        for (const lintError of lint.errors) {
          errors.push(`节点 ${node} 的 Code 不符合 HiAgent 契约：${lintError}`);
        }
      }
    }
    const isStartNode = /开始|Start/i.test(type);
    if (!isStartNode) {
      if (
        !/(?:DefaultOutput|默认输出)/i.test(errorConfig ?? "") ||
        /^\s*(?:不适用|N\/A)(?:[。；;\s]|$)/i.test(errorConfig ?? "")
      ) {
        errors.push(
          `节点 ${node} 不是开始节点，必须提供 ErrorConfig/DefaultOutput 实际配置。`,
        );
      }
      if (
        /(?:DefaultOutput|默认输出)\s*(?:为|[:：=|])?\s*(?:无|空|未配置|不适用|N\/A|null|None|\{\s*\}|\[\s*\]|["']{2})(?:[|。；;\s]|$)/i.test(
          errorConfig ?? "",
        )
      ) {
        errors.push(
          `节点 ${node} 的 DefaultOutput 必须提供可被下游消费的具体值。`,
        );
      }
    }
  }

  for (const node of details.keys()) {
    if (!inventory.some((item) => item.name === node)) {
      errors.push(`节点详情 ${node} 未出现在节点总表中。`);
    }
  }

  if (!/ErrorConfig|默认输出|异常忽略/.test(text)) {
    warnings.push("未找到明确的 HiAgent 异常配置关键词。");
  }

  return { valid: errors.length === 0, errors, warnings };
}
