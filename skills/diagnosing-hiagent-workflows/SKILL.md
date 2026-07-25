---
name: diagnosing-hiagent-workflows
description: Use when a HiAgent Agent or Chatflow has empty inputs, wrong routing, malformed output, state leakage, tool failures, knowledge misses, or behavior that differs between local tests and the platform.
---

# Diagnosing HiAgent Workflows

## Core Principle

Trace one observed failure through data lineage before changing prompts or topology. Diagnose first; implement a fix only when authorized.

## Evidence Packet

Collect target version/environment, reproducible input, expected path/output, actual trace, node configurations, input bindings, outputs, variable snapshot, ErrorConfig, plugin/API response, and the smallest relevant Handbook evidence.

## Trace Order

1. Start input and protocol shape.
2. Upstream node output.
3. Current node binding name, source, type, and default.
4. Code/Prompt behavior.
5. current output schema.
6. Selector condition and order.
7. state reads/writes/reset.
8. downstream consumer or End.
9. error/default path.

Classify the root cause as requirement, configuration, binding/data type, Code, Prompt, model, retrieval, plugin/API, state, protocol, or platform/version.

## HiAgent-Specific Checks

- Python receives one input dictionary; reproduce with `handler({...})`.
- Conditional branches may make an upstream output unavailable to another branch.
- Check Selector priority and else, not only individual conditions.
- Check state ownership and stale cross-turn values.
- Check knowledge query, filters, TopK, evidence threshold, and no-hit fallback.
- Check timeout, retry, authentication, errorBody, ErrorConfig, and DefaultOutput.
- Validate strict output protocols after LLM generation.

## Result

Return evidence, root cause, affected scope, smallest safe correction, regression test, and remaining uncertainty. If evidence cannot distinguish causes, return `BLOCKED` with the next discriminating test.

Do not call a hypothesis a root cause. Do not rewrite a Prompt merely because the failure occurred at an LLM node.
