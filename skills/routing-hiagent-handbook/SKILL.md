---
name: routing-hiagent-handbook
description: Use when answering a HiAgent platform capability, node configuration, knowledge base, plugin, model, operations, API, integration, or version-specific question.
---

# Routing HiAgent Handbook

## Core Principle

Load the smallest authoritative reference set that answers the question. Do not inject the full Handbook or turn an extraction artifact into a certainty.

## Routing

Read `references/index.md`, then load only matching Markdown:

| Topic | Reference area |
|---|---|
| Concepts and orientation | `hiagent-handbook/wiki/concepts/` |
| Agent creation and APIs | `hiagent-handbook/raw/agent/` |
| Workflow and node behavior | `hiagent-handbook/raw/workflow/` |
| Knowledge base | `hiagent-handbook/raw/knowledge-base/` |
| Plugins and prompt templates | `hiagent-handbook/raw/plugin/` |
| Models | `hiagent-handbook/raw/model/` |
| Publishing and operations | `hiagent-handbook/raw/operation/` |
| Runtime and third-party integration | `hiagent-handbook/raw/integration/` |

Read `references/hiagent-runtime-rules.md` for verified runtime overrides and `references/platform-version-matrix.md` for version scope.

## Evidence Order

1. version-matched official Markdown;
2. latest official raw Markdown;
3. official concept summary;
4. verified runtime override with evidence;
5. inference, explicitly labelled and requiring PoC.

When sources conflict, prefer the version matching the target environment. If the target version is unknown and the difference affects implementation, return `TBD (blocking)`.

If the target version is known but evidence covers only an earlier version, do not extrapolate compatibility. State the earlier-version fact and mark the target-version behavior unconfirmed until matching documentation is normalized or a platform PoC is executed.

## Answer Contract

State the answer, applicable version, source file, and whether it is documented, runtime-verified, or inferred. Separate platform fact from architecture recommendation.

## Red Flags

- loading every reference for a narrow question;
- treating page extraction dates as platform versions;
- claiming a PDF-only feature is covered when the PDF was not normalized;
- exposing local source paths in a distributed deliverable;
- converting customer-specific operating experience into a universal HiAgent fact without scope and evidence.
