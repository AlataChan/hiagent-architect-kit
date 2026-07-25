import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { validatePlanText } from "../lib/plan-validator.mjs";

const completePlan = `
# 示例 HiAgent 完整实施方案

## 1. 文档信息与权威边界
版本 V1.0。

## 2. 需求、范围与非目标
范围已确认。

## 3. 架构设计与决策
\`\`\`mermaid
flowchart LR
  A --> B
\`\`\`

## 4. 输入、变量与状态
变量所有权已定义。

## 5. 输出协议与枚举
输出字段顺序已定义。

## 6. Chatflow 节点总表
| 节点 | 类型 | 职责 | 上游 | 下游 | 失败路径 |
|---|---|---|---|---|---|
| \`start\` | 开始 | 接收输入 | - | \`end\` | - |
| \`end\` | 结束 | 输出协议 | \`start\` | - | - |

### 6.1 主接线表
| 上游节点 | 输出/条件 | 下游节点 | 顺序 | else | Depends/备注 |
|---|---|---|---:|---|---|
| \`start\` | 默认 | \`end\` | 1 | 是 | 无 |

## 7. 节点详细配置

### 7.1 \`start\`

#### 基本配置
| 项目 | 值 |
|---|---|
| 节点类型 | 开始 |
| 职责 | 接收 query |
| 上游 | - |
| 下游 | end |

#### 输入
| 参数 | 来源字段 | 类型 | 必填 | 默认值 | 空值/异常处理 |
|---|---|---|---|---|---|
| query | 渠道请求 | String | 是 | "" | 空值拒绝 |

#### 输出
| 字段 | 类型 | 消费者 | 约束 | 示例 |
|---|---|---|---|---|
| query | String | end | 非空 | hello |

#### 完整 Prompt
不适用：开始节点不调用模型。

#### 完整 Code
不适用：开始节点不执行代码。

#### Selector / 接线
默认连接到 end，无 Selector。

#### ErrorConfig 与 DefaultOutput
不适用：开始节点由渠道输入校验阻断。

#### 节点测试
| 用例 | 输入/前置状态 | 预期输出 | 判定标准 |
|---|---|---|---|
| 正常 | query=hello | query=hello | 字段一致 |

### 7.2 \`end\`

#### 基本配置
| 项目 | 值 |
|---|---|
| 节点类型 | 结束 |
| 职责 | 输出协议 |
| 上游 | start |
| 下游 | - |

#### 输入
| 参数 | 来源字段 | 类型 | 必填 | 默认值 | 空值/异常处理 |
|---|---|---|---|---|---|
| answer | start.query | String | 是 | "" | 空值兜底 |

#### 输出
| 字段 | 类型 | 消费者 | 约束 | 示例 |
|---|---|---|---|---|
| answer | String | 渠道 | 非空 | hello |

#### 完整 Prompt
不适用：结束节点不调用模型。

#### 完整 Code
不适用：结束节点不执行代码。

#### Selector / 接线
不适用：终态节点。

#### ErrorConfig 与 DefaultOutput
DefaultOutput 为 {"answer":"系统暂时不可用"}。

#### 节点测试
| 用例 | 输入/前置状态 | 预期输出 | 判定标准 |
|---|---|---|---|
| 正常 | answer=hello | answer=hello | JSON 合法 |

## 8. 异常处理与默认输出
包含 ErrorConfig。

## 9. 测试与验收
覆盖正常、异常和边界路径。

## 10. 上线、监控与回滚
包含灰度和回滚。

## 11. 对接确认项
无阻塞项。

## 12. 修订记录
V1.0 首版。
`;

test("accepts a self-contained implementation plan", () => {
  const result = validatePlanText(completePlan);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("rejects plans that delegate details to old documents", () => {
  for (const shortcut of [
    "代码同旧版。",
    "参考历史文档。",
    "详细配置详见旧版。",
  ]) {
    const result = validatePlanText(`${completePlan}\n${shortcut}`);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /自包含/);
  }
});

test("rejects a bare TBD but allows an explicit blocker", () => {
  const invalid = validatePlanText(`${completePlan}\nTBD`);
  const incomplete = validatePlanText(
    `${completePlan}\nTBD（阻塞）：等待平台账号。`,
  );
  const emptyFields = validatePlanText(
    `${completePlan}\nTBD（阻塞）：负责人：；影响：；解除条件：`,
  );
  const valid = validatePlanText(
    `${completePlan}\nTBD（阻塞）：负责人=平台管理员；影响=无法执行PoC；解除条件=测试账号可登录。`,
  );

  assert.equal(invalid.valid, false);
  assert.equal(incomplete.valid, false);
  assert.equal(emptyFields.valid, false);
  assert.match(incomplete.errors.join("\n"), /负责人.*影响.*解除条件/);
  assert.equal(valid.valid, true, valid.errors.join("\n"));
});

test("rejects a node listed in inventory without a full detail section", () => {
  const invalid = completePlan.replace(
    "| `end` | 结束 | 输出协议 | `start` | - | - |",
    "| `end` | 结束 | 输出协议 | `start` | - | - |\n| `ghost` | Code | 缺失详情 | `start` | `end` | fallback |",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /ghost.*详细配置/);
});

test("rejects node details missing prompt, code, ErrorConfig, or tests", () => {
  const invalid = completePlan.replace(
    "#### 完整 Prompt\n不适用：结束节点不调用模型。",
    "#### Prompt 摘要\n结束节点不调用模型。",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /end.*完整 Prompt/);
});

test("rejects detail sections that do not exist in the node inventory", () => {
  const invalid = completePlan.replace(
    "## 8. 异常处理与默认输出",
    `### 7.3 \`orphan\`

#### 基本配置
不适用。
#### 输入
不适用。
#### 输出
不适用。
#### 完整 Prompt
不适用。
#### 完整 Code
不适用。
#### Selector / 接线
不适用。
#### ErrorConfig 与 DefaultOutput
不适用。
#### 节点测试
不适用。

## 8. 异常处理与默认输出`,
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /orphan.*节点总表/);
});

test("rejects an Agent node whose required content is all marked not applicable", () => {
  const agentRow =
    "| `agent` | Agent | 生成回答 | `start` | `end` | fallback |";
  const agentDetail = `
### 7.3 \`agent\`

#### 基本配置
不适用。
#### 输入
不适用。
#### 输出
不适用。
#### 完整 Prompt
不适用。
#### 完整 Code
不适用。
#### Selector / 接线
不适用。
#### ErrorConfig 与 DefaultOutput
不适用。
#### 节点测试
不适用。
`;
  const invalid = completePlan
    .replace(
      "| `end` | 结束 | 输出协议 | `start` | - | - |",
      `| \`end\` | 结束 | 输出协议 | \`start\` | - | - |\n${agentRow}`,
    )
    .replace(
      "## 8. 异常处理与默认输出",
      `${agentDetail}\n## 8. 异常处理与默认输出`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /agent.*Prompt.*实际内容/);
});

test("requires executable Code nodes to contain a complete code block", () => {
  const codeRow =
    "| `transform` | Code | 转换数据 | `start` | `end` | fallback |";
  const codeDetail = `
### 7.3 \`transform\`

#### 基本配置
| 项目 | 值 |
|---|---|
| 节点类型 | Code |
#### 输入
| 参数 | 来源字段 | 类型 | 必填 | 默认值 | 空值/异常处理 |
|---|---|---|---|---|---|
| query | start.query | String | 是 | "" | 兜底 |
#### 输出
| 字段 | 类型 | 消费者 | 约束 | 示例 |
|---|---|---|---|---|
| answer | String | end | 非空 | ok |
#### 完整 Prompt
不适用：Code 节点不使用 Prompt。
#### 完整 Code
不适用。
#### Selector / 接线
默认连接 end。
#### ErrorConfig 与 DefaultOutput
DefaultOutput 为 {"answer":"fallback"}。
#### 节点测试
| 用例 | 输入/前置状态 | 预期输出 | 判定标准 |
|---|---|---|---|
| 正常 | query=ok | answer=ok | 一致 |
`;
  const invalid = completePlan
    .replace(
      "| `end` | 结束 | 输出协议 | `start` | - | - |",
      `| \`end\` | 结束 | 输出协议 | \`start\` | - | - |\n${codeRow}`,
    )
    .replace(
      "## 8. 异常处理与默认输出",
      `${codeDetail}\n## 8. 异常处理与默认输出`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /transform.*Code.*代码块/);
});

test("rejects tables with headers but no data rows", () => {
  const invalid = completePlan.replace(
    '| query | 渠道请求 | String | 是 | "" | 空值拒绝 |',
    "",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /start.*输入.*数据行/);
});

test("rejects an empty Python fence for a Code node", () => {
  const codeRow =
    "| `transform` | Code | 转换数据 | `start` | `end` | fallback |";
  const codeDetail = `
### 7.3 \`transform\`

#### 基本配置
| 项目 | 值 |
|---|---|
| 节点类型 | Code |
#### 输入
| 参数 | 来源字段 | 类型 | 必填 | 默认值 | 空值/异常处理 |
|---|---|---|---|---|---|
| query | start.query | String | 是 | "" | 兜底 |
#### 输出
| 字段 | 类型 | 消费者 | 约束 | 示例 |
|---|---|---|---|---|
| answer | String | end | 非空 | ok |
#### 完整 Prompt
不适用：Code 节点不使用 Prompt。
#### 完整 Code
\`\`\`python
   
\`\`\`
#### Selector / 接线
默认连接 end。
#### ErrorConfig 与 DefaultOutput
DefaultOutput 为 {"answer":"fallback"}。
#### 节点测试
| 用例 | 输入/前置状态 | 预期输出 | 判定标准 |
|---|---|---|---|
| 正常 | query=ok | answer=ok | 一致 |
`;
  const invalid = completePlan
    .replace(
      "| `end` | 结束 | 输出协议 | `start` | - | - |",
      `| \`end\` | 结束 | 输出协议 | \`start\` | - | - |\n${codeRow}`,
    )
    .replace(
      "## 8. 异常处理与默认输出",
      `${codeDetail}\n## 8. 异常处理与默认输出`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /transform.*Code.*非空/);
});

test("rejects a non-start node whose DefaultOutput is empty or none", () => {
  for (const emptyConfig of [
    "DefaultOutput：无。",
    "DefaultOutput：{}。",
    "| 配置项 | 值 |\n|---|---|\n| DefaultOutput | 无 |",
    "ErrorConfig：不适用。",
  ]) {
    const invalid = completePlan.replace(
      'DefaultOutput 为 {"answer":"系统暂时不可用"}。',
      emptyConfig,
    );
    const result = validatePlanText(invalid);

    assert.equal(result.valid, false, emptyConfig);
    assert.match(result.errors.join("\n"), /end.*DefaultOutput/);
  }
});

test("the distributed template is a draft scaffold, not a valid final plan", () => {
  const testDir = path.dirname(fileURLToPath(import.meta.url));
  const template = readFileSync(
    path.resolve(testDir, "..", "templates", "full-implementation-plan.md"),
    "utf8",
  );
  const result = validatePlanText(template);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /占位符/);
});
