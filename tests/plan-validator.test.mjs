import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { validatePlanText } from "../lib/plan-validator.mjs";

const completePlan = `
# Sample HiAgent Full Implementation Plan

## 1. Document information and authority
Version V1.0.

## 2. Requirements, scope, and non-goals
Scope is confirmed.

## 3. Architecture design and decisions
\`\`\`mermaid
flowchart LR
  A --> B
\`\`\`

## 4. Inputs, variables, and state
Variable ownership is defined.

## 5. Output protocol and enums
Output field order is defined.

## 6. Chatflow Node inventory
| Node | Type | Responsibility | Upstream | Downstream | Failure path |
|---|---|---|---|---|---|
| \`start\` | Start | Accept input | - | \`end\` | - |
| \`end\` | End | Emit protocol | \`start\` | - | - |

### 6.1 Main wiring table
| Upstream | Output/condition | Downstream | Order | else | Depends/notes |
|---|---|---|---:|---|---|
| \`start\` | default | \`end\` | 1 | Yes | none |

## 7. Node detailed configuration

### 7.1 \`start\`

#### Basic config
| Item | Value |
|---|---|
| Node type | Start |
| Responsibility | Accept query |
| Upstream | - |
| Downstream | end |

#### Inputs
| Parameter | Source field | Type | Required | Default | Empty/error handling |
|---|---|---|---|---|---|
| query | channel request | String | Yes | "" | Reject empty |

#### Outputs
| Field | Type | Consumer | Constraints | Example |
|---|---|---|---|---|
| query | String | end | Non-empty | hello |

#### Full Prompt
N/A: Start node does not call a model.

#### Full Code
N/A: Start node does not execute code.

#### Selector / wiring
Default wire to end; no Selector.

#### ErrorConfig and DefaultOutput
N/A: Start node is blocked by channel input validation.

#### Node tests
| Case | Input/preconditions | Expected output | Pass criteria |
|---|---|---|---|
| Happy path | query=hello | query=hello | Fields match |

### 7.2 \`end\`

#### Basic config
| Item | Value |
|---|---|
| Node type | End |
| Responsibility | Emit protocol |
| Upstream | start |
| Downstream | - |

#### Inputs
| Parameter | Source field | Type | Required | Default | Empty/error handling |
|---|---|---|---|---|---|
| answer | start.query | String | Yes | "" | Fallback when empty |

#### Outputs
| Field | Type | Consumer | Constraints | Example |
|---|---|---|---|---|
| answer | String | channel | Non-empty | hello |

#### Full Prompt
N/A: End node does not call a model.

#### Full Code
N/A: End node does not execute code.

#### Selector / wiring
N/A: Terminal node.

#### ErrorConfig and DefaultOutput
DefaultOutput is {"answer":"system temporarily unavailable"}.

#### Node tests
| Case | Input/preconditions | Expected output | Pass criteria |
|---|---|---|---|
| Happy path | answer=hello | answer=hello | Valid JSON |

## 8. Exception handling and default outputs
Includes ErrorConfig.

## 9. Testing and acceptance
Covers happy, error, and boundary paths.

## 10. Release, monitoring, and rollback
Includes canary and rollback.

## 11. Integration checklist
No blockers.

## 12. Revision history
V1.0 initial.
`;

test("accepts a self-contained implementation plan", () => {
  const result = validatePlanText(completePlan);
  assert.equal(result.valid, true, result.errors.join("\n"));
});

test("rejects plans that delegate details to old documents", () => {
  for (const shortcut of [
    "代码同旧版。",
    "参考历史文档。",
    "see old document for details",
    "same as previous plan",
  ]) {
    const result = validatePlanText(`${completePlan}\n${shortcut}`);
    assert.equal(result.valid, false);
    assert.match(result.errors.join("\n"), /self-contained/i);
  }
});

test("rejects a bare TBD but allows an explicit blocker", () => {
  const invalid = validatePlanText(`${completePlan}\nTBD`);
  const incomplete = validatePlanText(
    `${completePlan}\nTBD (blocking): waiting for platform account.`,
  );
  const emptyFields = validatePlanText(
    `${completePlan}\nTBD (blocking): Owner:; Impact:; Unblock condition:`,
  );
  const valid = validatePlanText(
    `${completePlan}\nTBD (blocking): Owner=platform admin; Impact=cannot run PoC; Unblock condition=test account can log in.`,
  );

  assert.equal(invalid.valid, false);
  assert.equal(incomplete.valid, false);
  assert.equal(emptyFields.valid, false);
  assert.match(incomplete.errors.join("\n"), /Owner.*Impact.*Unblock condition/);
  assert.equal(valid.valid, true, valid.errors.join("\n"));
});

test("rejects a node listed in inventory without a full detail section", () => {
  const invalid = completePlan.replace(
    "| `end` | End | Emit protocol | `start` | - | - |",
    "| `end` | End | Emit protocol | `start` | - | - |\n| `ghost` | Code | Missing detail | `start` | `end` | fallback |",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /ghost.*detailed configuration/i);
});

test("rejects node details missing prompt, code, ErrorConfig, or tests", () => {
  const invalid = completePlan.replace(
    "#### Full Prompt\nN/A: End node does not call a model.",
    "#### Prompt summary\nEnd node does not call a model.",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /end.*Full Prompt/);
});

test("rejects detail sections that do not exist in the node inventory", () => {
  const invalid = completePlan.replace(
    "## 8. Exception handling and default outputs",
    `### 7.3 \`orphan\`

#### Basic config
N/A.
#### Inputs
N/A.
#### Outputs
N/A.
#### Full Prompt
N/A.
#### Full Code
N/A.
#### Selector / wiring
N/A.
#### ErrorConfig and DefaultOutput
N/A.
#### Node tests
N/A.

## 8. Exception handling and default outputs`,
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /orphan.*inventory/i);
});

test("rejects an Agent node whose required content is all marked not applicable", () => {
  const agentRow =
    "| `agent` | Agent | Generate answer | `start` | `end` | fallback |";
  const agentDetail = `
### 7.3 \`agent\`

#### Basic config
N/A.
#### Inputs
N/A.
#### Outputs
N/A.
#### Full Prompt
N/A.
#### Full Code
N/A.
#### Selector / wiring
N/A.
#### ErrorConfig and DefaultOutput
N/A.
#### Node tests
N/A.
`;
  const invalid = completePlan
    .replace(
      "| `end` | End | Emit protocol | `start` | - | - |",
      `| \`end\` | End | Emit protocol | \`start\` | - | - |\n${agentRow}`,
    )
    .replace(
      "## 8. Exception handling and default outputs",
      `${agentDetail}\n## 8. Exception handling and default outputs`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /agent.*Prompt.*real content/i);
});

test("requires executable Code nodes to contain a complete code block", () => {
  const codeRow =
    "| `transform` | Code | Transform data | `start` | `end` | fallback |";
  const codeDetail = `
### 7.3 \`transform\`

#### Basic config
| Item | Value |
|---|---|
| Node type | Code |
#### Inputs
| Parameter | Source field | Type | Required | Default | Empty/error handling |
|---|---|---|---|---|---|
| query | start.query | String | Yes | "" | Fallback |
#### Outputs
| Field | Type | Consumer | Constraints | Example |
|---|---|---|---|---|
| answer | String | end | Non-empty | ok |
#### Full Prompt
N/A: Code node does not use Prompt.
#### Full Code
N/A.
#### Selector / wiring
Default wire to end.
#### ErrorConfig and DefaultOutput
DefaultOutput is {"answer":"fallback"}.
#### Node tests
| Case | Input/preconditions | Expected output | Pass criteria |
|---|---|---|---|
| Happy path | query=ok | answer=ok | Match |
`;
  const invalid = completePlan
    .replace(
      "| `end` | End | Emit protocol | `start` | - | - |",
      `| \`end\` | End | Emit protocol | \`start\` | - | - |\n${codeRow}`,
    )
    .replace(
      "## 8. Exception handling and default outputs",
      `${codeDetail}\n## 8. Exception handling and default outputs`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /transform.*Code.*code block/i);
});

test("rejects tables with headers but no data rows", () => {
  const invalid = completePlan.replace(
    '| query | channel request | String | Yes | "" | Reject empty |',
    "",
  );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /start.*Inputs.*data row/i);
});

test("rejects an empty Python fence for a Code node", () => {
  const codeRow =
    "| `transform` | Code | Transform data | `start` | `end` | fallback |";
  const codeDetail = `
### 7.3 \`transform\`

#### Basic config
| Item | Value |
|---|---|
| Node type | Code |
#### Inputs
| Parameter | Source field | Type | Required | Default | Empty/error handling |
|---|---|---|---|---|---|
| query | start.query | String | Yes | "" | Fallback |
#### Outputs
| Field | Type | Consumer | Constraints | Example |
|---|---|---|---|---|
| answer | String | end | Non-empty | ok |
#### Full Prompt
N/A: Code node does not use Prompt.
#### Full Code
\`\`\`python
   
\`\`\`
#### Selector / wiring
Default wire to end.
#### ErrorConfig and DefaultOutput
DefaultOutput is {"answer":"fallback"}.
#### Node tests
| Case | Input/preconditions | Expected output | Pass criteria |
|---|---|---|---|
| Happy path | query=ok | answer=ok | Match |
`;
  const invalid = completePlan
    .replace(
      "| `end` | End | Emit protocol | `start` | - | - |",
      `| \`end\` | End | Emit protocol | \`start\` | - | - |\n${codeRow}`,
    )
    .replace(
      "## 8. Exception handling and default outputs",
      `${codeDetail}\n## 8. Exception handling and default outputs`,
    );
  const result = validatePlanText(invalid);

  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), /transform.*Code.*non-empty/i);
});

test("rejects a non-start node whose DefaultOutput is empty or none", () => {
  for (const emptyConfig of [
    "DefaultOutput: none.",
    "DefaultOutput: {}.",
    "| Item | Value |\n|---|---|\n| DefaultOutput | none |",
    "ErrorConfig: N/A.",
  ]) {
    const invalid = completePlan.replace(
      'DefaultOutput is {"answer":"system temporarily unavailable"}.',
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
  assert.match(result.errors.join("\n"), /placeholder/i);
});
