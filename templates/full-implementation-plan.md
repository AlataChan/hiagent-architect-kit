# `<project name>` HiAgent Full Implementation Plan

> This document is the implementation authority for this version. Implementers must be able to configure from this document alone; do not rely on older plans not included here.

## 1. Document information and authority

| Item | Content |
|---|---|
| Document version | V1.0 |
| Document status | Draft / Final / Blocked |
| Target HiAgent version | TBD (blocking): Owner; Impact; Unblock condition |
| Environments | Dev / Test / Prod |
| Requirements owner | `<name or role>` |
| Technical owner | `<name or role>` |
| Last updated | `<YYYY-MM-DD>` |

State what this document covers, what it does not cover, and how it relates to requirements, API contracts, and platform export packages.

## 2. Requirements, scope, and non-goals

### 2.1 Business goals and success criteria

### 2.2 Users, channels, languages, and scenarios

### 2.3 AI vs human boundaries

### 2.4 In scope

### 2.5 Non-goals

### 2.6 Assumptions, dependencies, and blockers

| Item | Status | Owner | Impact | Unblock condition |
|---|---|---|---|---|
| `<item>` | Confirmed / TBD (blocking) | `<role>` | `<impact>` | `<evidence>` |

## 3. Architecture design and decisions

### 3.1 Options and trade-offs

| Option | Pros | Cons | Platform risk | Decision |
|---|---|---|---|---|
| A |  |  |  |  |
| B |  |  |  |  |

### 3.2 Final decision

### 3.3 Overall architecture

```mermaid
flowchart LR
    start[Start] --> router{Router}
    router -->|business path| service[Business handling]
    router -->|fallback| fallback[Fallback]
    service --> endNode[End]
    fallback --> endNode
```

### 3.4 Key design principles

## 4. Inputs, variables, and state

### 4.1 Runtime inputs

| Field | Source | Type | Required | Default | Validation | Consumer nodes |
|---|---|---|---|---|---|---|
| `query` | Start node | String | Yes | `""` | Non-empty | `preprocess` |

### 4.2 Variable ownership

| Variable | Scope | Initializer | Sole writer | Readers | Clear condition | Compatibility |
|---|---|---|---|---|---|---|
| `<state>` | Session / all sessions | `<node>` | `<node>` | `<node>` | `<condition>` | `<policy>` |

Prefer fixed technical parameters as Code constants. Use user variables only for cross-turn state or values that operations must adjust live.

## 5. Output protocol and enums

### 5.1 Field order and types

| Order | Field | Type | Required | Enum/constraints | Notes |
|---:|---|---|---|---|---|
| 1 | `action` | String | Yes | `<enum>` |  |
| 2 | `answer` | String | Yes | Non-empty |  |

### 5.2 Valid examples

```json
{
  "action": "answer",
  "answer": "Example answer"
}
```

### 5.3 Failure fallback

Provide a complete, valid DefaultOutput that downstream can consume.

## 6. Chatflow Node inventory

| Node | Type | Responsibility | Upstream | Downstream | Failure path |
|---|---|---|---|---|---|
| `start` | Start | Accept input | - | `preprocess` | - |
| `end` | End | Emit protocol | `<all terminals>` | - | - |

### 6.1 Main wiring table

| Upstream | Output/condition | Downstream | Order | else | Depends/notes |
|---|---|---|---:|---|---|
| `<node>` | `<field/condition>` | `<node>` | 1 | Yes/No | `<dependency>` |

## 7. Node detailed configuration

> Duplicate this section for every node in the inventory. Do not write "same as above".

### 7.n `<node_name>`

#### Basic config

| Item | Value |
|---|---|
| Node type |  |
| Responsibility |  |
| Rationale |  |
| Upstream |  |
| Downstream |  |
| Model and params | Write N/A when unused |
| Timeout / retry | Concrete values |

#### Inputs

| Parameter | Source field | Type | Required | Default | Empty/error handling |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

#### Outputs

| Field | Type | Consumer | Constraints | Example |
|---|---|---|---|---|
|  |  |  |  |  |

#### Full Prompt

If no LLM is used, write N/A explicitly; otherwise provide paste-ready full content.

#### Full Code

If no Code is used, write N/A explicitly; otherwise provide full code. Python entry must be:

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}
```

#### Selector / wiring

Document condition order, full expressions, else, and End/Depends.

#### ErrorConfig and DefaultOutput

Document exception ignore, error fields, valid default output, and downstream behavior.

#### Node tests

| Case | Input/preconditions | Expected output | Pass criteria |
|---|---|---|---|
| Happy path |  |  |  |
| Error path |  |  |  |

## 8. Exception handling and default outputs

| Failure point | Detection | Retry | Degrade/handoff | DefaultOutput | Observability fields |
|---|---|---:|---|---|---|
|  |  |  |  |  |  |

Cover ErrorConfig, timeouts, auth failures, plugin errors, empty KB recall, illegal model output, and state corruption.

## 9. Testing and acceptance

### 9.1 Static validation

```bash
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
```

### 9.2 Path test matrix

| ID | Input | Preconditions | Expected node path | Expected output | Pass criteria |
|---|---|---|---|---|---|
| T001 |  |  |  |  |  |

Must cover happy, error, boundary, illegal protocol values, state recovery, and regression.

### 9.3 Platform PoC

| PoC | Environment | Steps | Expected | Actual evidence | Status |
|---|---|---|---|---|---|
|  |  |  |  |  | Not run / PASS / FAIL |

### 9.4 UAT and Go/No-Go

## 10. Release, monitoring, and rollback

### 10.1 Pre-release backups

### 10.2 Canary scope and observation window

### 10.3 Metrics and alert thresholds

### 10.4 Rollback triggers

### 10.5 Rollback steps and recovery verification

Document backup objects, operation order, state compatibility, and post-rollback regression tests.

## 11. Integration checklist

| Item | Owner | Due | Evidence | Status |
|---|---|---|---|---|
|  |  |  |  |  |

## 12. Revision history

| Version | Date | Changes | Author | Approval |
|---|---|---|---|---|
| V1.0 |  | Initial |  | Draft |
