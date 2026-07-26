---
name: writing-hiagent-implementation-plans
description: Use when an approved HiAgent design must become a complete, self-contained Markdown plan that an implementer can build directly on the platform.
---

# Writing HiAgent Implementation Plans

## Entry Gate

Require an approved design. If the design is Draft, missing, or changed materially during writing, stop at Draft and return to `designing-hiagent-solutions`.

Start from `templates/full-implementation-plan.md`. The final plan is a deployment artifact, not an AlataFlow `task_plan.md`.

## Direct-Build Contract

The document must contain:

- metadata, authority, scope, non-goals, assumptions, and blockers;
- decisions, rejected options, and Mermaid architecture;
- runtime inputs and complete variable ownership table;
- output field order, types, enums, valid example, and fallback;
- complete node inventory and complete wiring table;
- a section for every node;
- knowledge, model, plugin, API, timeout, retry, and authentication configuration;
- normal, boundary, error, protocol, regression, PoC, UAT, rollout, monitoring, and rollback plans;
- handoff confirmation items and revision history.

Every node section must name type, purpose, upstream/downstream, exact inputs with source/type/default, exact outputs with consumers, full configuration, full Prompt or Code, Selector order/else where relevant, ErrorConfig/DefaultOutput, and tests.

## Forbidden Shortcuts

Do not use:

- "same as previous version / same as above / refer to existing documentation";
- excerpts, ellipses, pseudocode, or "core sections only";
- unspecified platform defaults or "configure as needed";
- "to be added later" unless written as `TBD (blocking)` with owner, impact, and unblock condition;
- claims that a platform PoC, deployment, or UAT passed without evidence.

If a required fact is unknown, preserve the section and mark the exact field blocked. Never invent certainty.

## Validation Gate

Run:

```bash
hiagent-architect validate-plan <plan.md>
```

Lint every Python Code node. Then use `reviewing-hiagent-plans`. A static PASS means the document passed static checks; it does not prove the target HiAgent tenant accepted the configuration.

## Completion Evidence

Report document status, validator command/result, Standards verdict, Spec verdict, and unexecuted platform checks. Missing any one means the delivery is not Final.
