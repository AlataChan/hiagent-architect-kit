# HiAgent Architect Kit

> A portable HiAgent architecture and implementation-advisor domain package. It does not depend on any customer project path. Complex work is process-managed by AlataFlow first; when AlataFlow is unavailable locally, Superpowers is used.

## What it can do

- Answer HiAgent platform questions with version and evidence boundaries;
- Design Agents, Chatflows, knowledge bases, and tool integrations from scratch;
- Turn an approved design into a node-by-node, build-ready full implementation plan;
- Review plans for platform implementability and requirements fit;
- Write and lint Python Code nodes that match the real runtime calling convention;
- Diagnose empty inputs, bad routing, state pollution, and protocol failures along data lineage.

## Package layout

| Directory | Contents |
|---|---|
| `agents/` | Primary agent definition |
| `skills/` | Seven HiAgent domain Skills |
| `adapters/` | AlataFlow, Superpowers, and minimal fallback process |
| `references/` | Condensed Markdown handbook and runtime rules |
| `templates/` | Full implementation plan, review, and test templates |
| `lib/`, `bin/` | Process detection, plan validation, Code linting, and install CLI |
| `docs/` | Overall design and maintenance notes |
| `tests/` | Deterministic tests and generic scenario fixtures |

## Quick verification

Requires Node.js 18+. `lint-code` and Code-node syntax checks in final plans also need a callable Python 3 on the current machine.

```bash
npm test
npm run verify
node bin/hiagent-architect.mjs detect
```

## Install to an explicit directory

The installer does not guess the host directory; you must set it explicitly:

```bash
node bin/hiagent-architect.mjs setup --destination <plugin-parent-directory> --dry-run
node bin/hiagent-architect.mjs setup --destination <plugin-parent-directory>
```

The installer copies only the `package.json` `files` publish list and will not bring development files such as `.env` from the source tree. If the target already exists, overwrite is refused by default; use `--force` to replace. Forced replace validates a staging copy first, switches atomically, and keeps a timestamped backup of the previous install beside the target. Source-directory boundaries are judged by real paths and cannot be bypassed with symlinks.

Codex can also load this directory as a local plugin; other Agent Skills hosts can load `skills/*/SKILL.md` and `agents/hiagent-solution-architect.md`.

## Process selection

```text
Simple platform Q&A
└─ Query the minimum necessary handbook directly

Complex work
├─ AlataFlow CLI + Skills + verify healthy → AlataFlow
├─ Else Superpowers discoverable → Superpowers
└─ Else → embedded-minimal (explicit degradation)
```

Only one process owner is allowed per task. Regardless of process, HiAgent domain rules, the full-plan template, and validation gates stay the same.

Install AlataFlow as a user-global tool:

```bash
npm install -g alataflow
alataflow setup
alataflow verify
hiagent-architect detect --json
```

The detector resolves the global `alataflow` command from the current user's `PATH`, then discovers related Skills from the executable's real location; for npm wrappers it dynamically calls `npm root -g`. It is healthy only when planning/review/verification Skill files exist and `alataflow verify` succeeds. The implementation does not hard-code npm prefixes, usernames, or source directories.

## CLI

```bash
hiagent-architect detect [--json]
hiagent-architect verify [--root <kit-root>]
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
hiagent-architect setup --destination <dir> [--dry-run] [--force]
```

## Handbook boundaries

`references/hiagent-handbook/` keeps Markdown only. PDFs, personal memory, editor config, and customer delivery materials are not distributed. V2.4.0 API sources still exist only as PDF, so related capabilities must stay unconfirmed until converted to reviewable Markdown or proven on the target platform via PoC.

Personal absolute paths, private network addresses, and sample secret patterns in distributed copies are replaced with generic placeholders; the source handbook is not rewritten in place.

**Note:** `references/hiagent-handbook/raw/**` remains Chinese platform source material (option 1 English migration). Condensed wiki/index pages in this kit are English.

## Full plan standard

A final plan must be self-contained: node I/O, full Prompt/Code, variable ownership, protocol enums, Selector and wiring, ErrorConfig, tests, release, and rollback. Forbidden: “same as old version”, “omitted here”, and “configure as needed” without concrete values. Code nodes are checked with Python AST for a real sync function, parameters, the first executable unpack, and get calls—not brittle text matching that comments or strings can fool.

`templates/full-implementation-plan.md` is a fill-in scaffold, not a Final document that already passes validation. Complete every placeholder and per-node section, then run `validate-plan`.

Seven isolated-context pressure-test records live in `tests/golden/pressure-test-report.md`. That report is manual agent-behavior evidence; `npm test` checks that evidence files exist and are well-formed, and does not pretend to re-invoke a model.

Full design: [docs/00-HiAgent架构与实施顾问完整方案_V1.0.md](docs/00-HiAgent架构与实施顾问完整方案_V1.0.md).
