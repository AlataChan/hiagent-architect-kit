# HiAgent Architecture and Implementation Advisor — Complete Solution V1.0

> This document defines a cross-project HiAgent domain Agent decoupled from customer materials. AlataFlow is the preferred process kernel; Superpowers is the fallback when AlataFlow is unavailable. The final deliverable is a self-contained implementation plan that can be used directly to build on HiAgent.

## 1. Document Information and Authority Boundaries

| Item | Content |
|---|---|
| Document version | V1.0 |
| Document status | Final |
| Product name | HiAgent Architect Kit |
| Primary Agent | `hiagent-solution-architect` |
| Preferred process | AlataFlow |
| Fallback process | Superpowers |
| Minimal degradation | embedded-minimal |

This document is authoritative for domain package product design and implementation. AlataFlow manages task process; it does not own HiAgent domain knowledge. Final customer-project HiAgent implementation plans are generated separately by this package from templates.

## 2. Requirements, Scope, and Non-Goals

### 2.1 Goals

Build a user-level HiAgent advisor that can:

- answer platform questions;
- clarify requirements and design Chatflows from scratch;
- review existing plans;
- guide production iteration;
- diagnose platform and workflow issues;
- output complete implementation plans that are directly buildable, testable, launchable, and rollback-ready.

### 2.2 In Scope

- primary Agent and domain Skills;
- HiAgent Markdown Handbook;
- AlataFlow, Superpowers, and minimal process adapters;
- complete implementation plan, review, and test templates;
- process selection, plan completeness, and Code node validation tooling;
- Codex Plugin structure and explicit-directory installation.

### 2.3 Non-Goals

- do not embed any customer business rules as universal rules;
- do not fork or modify AlataFlow;
- do not bundle Superpowers with the package;
- do not automatically connect to or modify HiAgent tenants;
- do not call static validation platform PoC or UAT;
- no HiAgent MCP in v1.

### 2.4 Success Criteria

- usable in any project without original customer paths;
- when AlataFlow exists, it is selected preferentially and exclusively;
- when AlataFlow is unavailable, Superpowers can be selected;
- when neither exists, degraded output is still possible with stated limitations;
- complete plan validation blocks missing sections, references to old documents, and bare `TBD`;
- Code validation blocks multi-parameter handlers and keyword false tests;
- references contain Markdown only;
- delivery documents can guide building independently.

## 3. Architecture Design and Decisions

### 3.1 Option Comparison

| Option | Pros | Cons | Conclusion |
|---|---|---|---|
| Embed HiAgent Skills in AlataFlow core | Unified entry | Pollutes generic kernel, upgrade conflicts, hard to distribute independently | Rejected |
| Fully independent process rebuild | Autonomy | Duplicates brainstorm, plan, verify, review, finish | Rejected |
| Independent domain package + process adapters | Decoupling, reuse, degradation | Requires clear boundary definition | Adopted |

### 3.2 Overall Architecture

```mermaid
flowchart TD
    U[User request] --> A[HiAgent primary Agent]
    A --> Q{Simple platform Q&A?}
    Q -->|Yes| H[Handbook Router]
    Q -->|No| D[Process capability detection]
    D -->|AlataFlow healthy| AF[AlataFlow]
    D -->|AlataFlow unhealthy and Superpowers available| SP[Superpowers]
    D -->|Neither available| EM[Embedded Minimal]
    AF --> DS[HiAgent domain Skills]
    SP --> DS
    EM --> DS
    H --> R[Answer and evidence]
    DS --> P[Complete implementation plan]
    P --> V[Deterministic validation]
    V --> RV[Standards + Spec]
    RV --> O[Final / Fix / Blocked]
```

### 3.3 Core Decisions

1. Separate process owner from domain capability.
2. AlataFlow and Superpowers are mutually exclusive.
3. Simple Q&A does not start a full project process.
4. New design requires explicit approval after Draft presentation.
5. AlataFlow state files and final delivery documents have separate responsibilities.
6. Deterministic rules are validated by scripts where possible, not Prompt alone.
7. Handbook uses progressive loading, not full injection.

## 4. Agent, Skills, and Responsibilities

### 4.1 Primary Agent

`agents/hiagent-solution-architect.md` is responsible for:

- determining request mode;
- selecting a single process owner;
- invoking the correct domain Skill;
- managing approval and evidence boundaries;
- summarizing final delivery status.

### 4.2 Skills

| Skill | Trigger scenario | Primary hard gates |
|---|---|---|
| `using-hiagent-architect` | All HiAgent requests | Routing, exclusive process, approval |
| `designing-hiagent-solutions` | New build or major change | Minimum requirement baseline, option comparison, Draft |
| `writing-hiagent-implementation-plans` | Complete implementation plan | Self-contained, per-node, no omission |
| `reviewing-hiagent-plans` | Plan review | Standards/Spec dual axis |
| `writing-hiagent-code-nodes` | Python Code node | Single-dictionary entry, realistic test |
| `routing-hiagent-handbook` | Platform facts | Minimal load, version evidence |
| `diagnosing-hiagent-workflows` | Faults and anomalies | Data lineage, evidence, root cause |

## 5. Process Engine Selection

### 5.1 Detection Conditions

AlataFlow is installed globally at user scope. Enable only when the CLI resolved from the current user `PATH`, key Skill files in the same global package used for process entry, planning, review, and verification, and `alataflow verify` are all healthy. Incomplete installation must fail closed; do not treat an empty Skills directory or source repo directory as available, and do not hard-code npm prefix or user paths.

### 5.2 Mapping

| Lifecycle | AlataFlow | Superpowers | Minimal process |
|---|---|---|---|
| Clarify | `/alata:brainstorm` | `brainstorming` | Clarify |
| Plan | `/alata:plan` | `writing-plans` | Compare |
| Execute | Execute | `executing-plans` | Author |
| Verify | `/alata:verify` | `verification-before-completion` | Validate |
| Review | `/alata:review` | review discipline | Dual-axis self-review |
| Finish | `/alata:finish` | finishing | Status report |

### 5.3 AlataFlow State Boundaries

| File | Authoritative content |
|---|---|
| `design.md` | User-confirmed architecture decisions |
| `task_plan.md` | Work steps and verification commands |
| `findings.md` | Research evidence, blockers, and reviews |
| `progress.md` | Execution log |
| Final implementation plan | Deployable HiAgent configuration |

## 6. Handbook and Knowledge Governance

### 6.1 Inclusion Principles

Keep only platform-official or curated Markdown. Exclude PDFs, editor configuration, personal memory, Copilot records, and customer implementation materials.

### 6.2 Progressive Reading

The Agent reads `references/index.md` first, then loads the minimum directory by Agent, Workflow, Knowledge Base, Plugin, Model, Operation, or Integration topic. Personal paths, private-network addresses, and secret-like examples in distribution copies must be redacted first and must not reverse-modify the source Handbook.

### 6.3 Version Rules

Evidence priority:

1. target-version official Markdown;
2. latest official raw Markdown;
3. official concept summaries;
4. verified runtime rules;
5. explicitly labeled inference.

Earlier-version support cannot automatically extrapolate to new versions. V2.4.0 PDF material is unconfirmed until converted.

## 7. Complete Implementation Plan Contract

The final document uses `templates/full-implementation-plan.md` and must include:

- document boundaries, requirements, non-goals, assumptions, and blockers;
- alternatives, decisions, and Mermaid;
- inputs, variables, state, and single writers;
- output protocol, enums, and valid fallback;
- node inventory and complete wiring;
- exact I/O, configuration, Prompt/Code, ErrorConfig, and tests for every node;
- model, knowledge base, plugin, API, authentication, timeout, and retry;
- test matrix, PoC, UAT, canary, monitoring, and rollback;
- handoff confirmation and revision history.

Omission, pseudocode, unstated defaults, and cross-document dependencies are prohibited.

## 8. HiAgent Code Node Rules

The only permitted entry pattern:

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
```

Unpack every input explicitly; output keys must exactly match node configuration. Tests simulate runtime with `handler({...})`. Static linter PASS proves entry contract only, not tenant runtime success.

## 9. Validation and Review

### 9.1 Deterministic Validation

```bash
npm test
npm run verify
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
```

### 9.2 Dual-Axis Review

- Standards: nodes, data lineage, state, wiring, protocol, platform configuration, exceptions, tests, and rollback.
- Spec: requirements, scope, non-goals, AI/human boundary, protocol, and acceptance.

When original requirements are missing, Spec must be `BLOCKED`. When both axes run in one context, mark `single-context-degraded`.

## 10. Installation, Distribution, and Upgrade

### 10.1 Source Distribution

This directory is a complete standalone package including Codex Plugin manifest and Agent Skills standard directory layout.

### 10.2 CLI

```bash
hiagent-architect detect --json
hiagent-architect verify
hiagent-architect setup --destination <dir> --dry-run
hiagent-architect setup --destination <dir>
```

Installation must specify a destination directory and copy only files declared in `package.json`; unpublished files such as `.env` in the source directory must not enter the install copy. Source and destination boundaries are judged by real paths; symlinks cannot bypass them. Existing destinations are refused by default. With explicit `--force`, the installer first builds and validates a staging copy alongside the target, renames the old version to a timestamped recoverable backup, then atomically switches.

### 10.3 Version Management

- Agent, Skills, templates, and validators version together;
- Handbook updates record evidence scope separately;
- breaking delivery contract changes bump major version;
- new platform versions add evidence and regression before updating universal rules.

## 11. Testing and Acceptance

### 11.1 Automated Tests

| Capability | Acceptance |
|---|---|
| Process selection | AlataFlow preferred; exactly one owner always |
| Degradation | Superpowers when AlataFlow incomplete; minimal when both missing |
| Plan validation | Missing sections, old doc references, bare TBD rejected |
| Code validation | Python AST accepts sync entry only; enforces first executable unpack statement; rejects multi-parameter, keyword false tests, docstring pseudo-functions, bypass reads, and syntax errors; allows `#` in strings |
| Package validation | Parseable manifest, valid Skill frontmatter, Markdown-only references, redaction on all published file extensions |
| Installation | dry-run writes nothing; copies publish manifest only; real path boundaries not bypassable; force replace has no stale files and retains backup |

### 11.2 Agent Stress Tests

Must cover at least:

1. time pressure still preserves requirement and approval gates;
2. Spec does not false PASS without original requirements;
3. user requests shorter document but full code and configuration are not omitted;
4. older-version evidence is not extrapolated to new versions;
5. local multi-parameter tests do not masquerade as HiAgent platform evidence.

The current version completed seven categories of manual stress tests in isolated contexts; records are in `tests/golden/pressure-test-report.md`. `npm test` checks record and fixture integrity only; it does not re-run model calls. After Agent or Skill behavior changes, manual stress tests must be re-run.

## 12. Launch, Monitoring, and Rollback

### 12.1 Release Gates

- all automated tests green;
- Plugin manifest validation passes;
- Skills stress tests pass;
- Handbook has no PDF or personal files;
- runtime files have no customer paths;
- install and verify pass in a clean directory.

### 12.2 Monitoring

Track:

- which process mode was selected;
- plan validator failure categories;
- Code linter failure categories;
- Standards/Spec conclusions;
- proportion of platform PoC not executed;
- user rework types due to incomplete delivery.

### 12.3 Rollback

Retain the previous package version for each release. On routing conflict, incorrect platform rules, or plan validator false pass:

1. stop releasing the current version;
2. restore previous Agent, Skills, templates, and validators;
3. retain user-project generated documents; do not auto-overwrite;
4. add regression tests from failure scenarios;
5. upgrade again only after passing release gates.

## 13. Risks and Future Evolution

| Risk | Current handling | Future direction |
|---|---|---|
| Different host Agent install directories | setup requires explicit destination | host-specific adapters |
| HiAgent docs have extraction noise | minimal load and evidence grades | build cleaning pipeline |
| V2.4.0 material PDF-only | mark unconfirmed | convert, redact, manual proofread |
| No automatic HiAgent tenant validation | clear static vs PoC boundary | evaluate MCP when APIs stabilize |
| Dual-axis review may share context | mark degraded | integrate truly isolated reviewer |

## 14. Handoff Confirmation Items

| Item | Current decision |
|---|---|
| Modify AlataFlow core | No |
| Preferred process | AlataFlow |
| Without AlataFlow | Superpowers |
| Use both simultaneously | Prohibited |
| Distribute Handbook PDF | No |
| Final deliverable | Self-contained complete implementation plan |
| Customer reference docs in runtime | No; private evaluation baseline only |

## 15. Revision History

| Version | Date | Changes | Status |
|---|---|---|---|
| V1.0 | 2026-07-24 | Initial release: independent domain package, process adapters, Handbook, templates, validation, and tests | Final |
