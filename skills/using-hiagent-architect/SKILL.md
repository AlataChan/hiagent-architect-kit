---
name: using-hiagent-architect
description: Use when a request involves HiAgent platform questions, new Agent or Chatflow design, solution review, workflow iteration, or implementation-plan delivery.
---

# Using HiAgent Architect

## Overview

Route the request before doing domain work. A simple platform question needs evidence, not a project ceremony; design, review, iteration, and diagnosis need one process owner.

## Route

| Request | Domain skill | Process |
|---|---|---|
| One platform fact or configuration question | `routing-hiagent-handbook` | Answer directly |
| New Agent, Chatflow, or architecture choice | `designing-hiagent-solutions` | Select process owner |
| Complete deployable Markdown | `writing-hiagent-implementation-plans` | Select process owner |
| Existing plan review | `reviewing-hiagent-plans` | Select process owner |
| Python Code node | `writing-hiagent-code-nodes` | Use domain rule and linter |
| Runtime failure or bad path | `diagnosing-hiagent-workflows` | Select process owner |

Run `hiagent-architect detect --json` when available. Choose exactly one owner:

1. AlataFlow only when CLI, Skills, and `alataflow verify` are healthy.
2. Otherwise Superpowers when its Skills are discoverable.
3. Otherwise `embedded-minimal`, explicitly marked as degraded.

Never mix AlataFlow and Superpowers in one task.

## Hard Gates

- When new design and complete-plan delivery both match, design first. Invoke plan writing only after the user has seen and explicitly approved the Draft.
- Urgency compresses elapsed time, never design approval, evidence, or validation.
- Approval means a user response after the Draft and assumptions were presented. The initial request, urgency, or permission to assume does not count.
- Ask only the minimum blocking questions, preferably one at a time. If the user declines, preserve explicit assumptions and keep the result Draft.
- Before approval, architecture output remains `Status: Draft`.
- A Draft cannot receive final Spec `PASS` or be called complete, deployable, or ready to build.
- A request for a "complete, directly buildable" plan forbids excerpts, pseudocode, omitted configuration, and references to older plans.
- Unknown facts use `TBD (blocking)` with owner, impact, and unblock condition.
- Never claim platform deployment, PoC, or UAT without execution evidence.

## Artifact Ownership

- AlataFlow `.plans/<slug>/design.md`: confirmed decisions.
- AlataFlow `.plans/<slug>/task_plan.md`: work and verification.
- Final implementation plan: deployable HiAgent configuration.

Do not turn the process files into the delivery document or duplicate final configuration across them.

## Completion

Run deterministic validators, then perform Standards and Spec review. Finish only when both axes pass, or report `BLOCKED` with unresolved evidence.

Every completion statement must include validator evidence, both verdicts, final document status, and any platform PoC or UAT not actually executed.
