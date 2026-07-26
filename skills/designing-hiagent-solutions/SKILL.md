---
name: designing-hiagent-solutions
description: Use when a new HiAgent Agent, Chatflow, workflow, knowledge architecture, tool integration, or material platform change needs requirements and architecture decisions.
---

# Designing HiAgent Solutions

## Core Principle

Do not turn an attractive diagram into an approved design. Establish the minimum business and platform baseline, compare viable architectures, and obtain post-Draft approval.

## Minimum Baseline

Confirm or explicitly mark:

- users, channels, regions, and languages;
- in-scope journeys, edge cases, and non-goals;
- AI/human boundary and escalation conditions;
- identity, conversation history, cross-turn state, and ownership;
- knowledge sources, freshness, retrieval, and no-evidence behavior;
- plugins, APIs, authentication, timeout, retry, and failure behavior;
- runtime inputs and required output protocol;
- target HiAgent version/environment and platform access;
- success metrics, UAT, rollout, and rollback.

Ask only the next blocking question. If answers are unavailable, record `TBD (blocking)`, impact, owner, and unblock evidence.

## Architecture Comparison

Present two or three realistic options. Compare node complexity, deterministic control, state ownership, observability, platform constraints, change cost, and failure isolation. If only one option is viable, explain why the others fail.

Prefer the smallest architecture that satisfies the confirmed contract:

- fixed transforms and validation → Code;
- language understanding and response generation → LLM/Agent;
- deterministic routing → Selector or Code;
- reusable bounded orchestration → sub-workflow;
- changing business rules → knowledge/skill only when retrieval uncertainty is acceptable;
- cross-turn facts → state variables with one declared writer.

Do not add user variables for fixed technical constants.

## Draft Contract

Write `Status: Draft` and include:

1. confirmed requirements and non-goals;
2. assumptions and blockers;
3. options and tradeoffs;
4. recommended architecture and Mermaid;
5. node boundaries, state ownership, contracts, and failure paths;
6. explicit approval question.

The user's initial instruction is not approval. Only a response after seeing this Draft can set `Status: Approved`.

## Red Flags

- "Build from a typical scenario first"
- choosing a topology before confirming output/integration contracts;
- letting multiple nodes write the same state;
- using an LLM for strict protocol validation;
- claiming platform feasibility without Handbook evidence or PoC;
- converting unanswered requirements into silent defaults.
