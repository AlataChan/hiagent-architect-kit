---
name: reviewing-hiagent-plans
description: Use when an existing HiAgent design, Chatflow specification, implementation plan, or revision needs a feasibility and requirement-conformance decision.
---

# Reviewing HiAgent Plans

## Core Principle

Review two independent questions: can HiAgent implement it, and does it implement the agreed requirement? Do not hide either behind "generally reasonable."

## Required Packet

Collect the target document, confirmed requirements/design, target platform version, changed-file or revision summary, and available PoC evidence. Missing requirement evidence limits the Spec verdict; missing platform evidence limits claims about runtime feasibility.

## Standards Axis

Check:

- real node/config availability for the target version;
- every input source, type, default, output, and consumer;
- state initialization, scope, single writer, reset, and compatibility;
- Prompt/Code completeness and Python single-dict handler contract;
- Selector order, else path, wiring, conditional-reference risk, End/Depends;
- output field order, types, enums, validation, and fallback;
- model, knowledge, plugin, API, auth, timeout, retry, ErrorConfig;
- normal/error/boundary tests, observability, rollout, and rollback;
- separation between documented design and proven platform behavior.

## Spec Axis

Independently check confirmed scenarios, non-goals, AI/human boundary, integrations, protocol, acceptance, and scope creep. Do not infer a complete requirement baseline from the solution itself.

If original requirements are unavailable, list inferred requirements and return Spec `BLOCKED`; never return final PASS.

## Findings

Each issue must contain evidence location, impact, exact repair, and blocking status. Each axis returns `PASS`, `FIX`, or `BLOCKED`; then synthesize one final verdict and LOW/MEDIUM/HIGH risk.

Use separate reviewers or isolated packets when available. If both axes run in one context, record `single-context-degraded`; the result is advisory.

## Final Rules

- Standards PASS does not compensate for Spec BLOCKED.
- A complete-looking document does not prove platform execution.
- "Confirm during implementation" is a blocker when it affects topology, contract, or acceptance.
- Re-run both affected checks after a fix; do not carry forward a stale PASS.
