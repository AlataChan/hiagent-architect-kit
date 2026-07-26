# AlataFlow Adapter Contract

## Enable Conditions

Enable only when all three are true:

- the `alataflow` CLI is callable;
- AlataFlow Skills are discoverable;
- `alataflow verify` succeeds.

If any one fails, do not claim AlataFlow mode; fall through to Superpowers detection.

AlataFlow is installed globally at user scope. The detector resolves `alataflow` from the current user `PATH`, then discovers `skills/` in the same installation via the executable's real location; for npm wrapper scenarios it dynamically calls `npm root -g`. Do not hard-code npm global prefix, username, home directory, or source repository paths.

## Lifecycle Mapping

| HiAgent work | AlataFlow stage | Primary artifact |
|---|---|---|
| Clarify requirements and compare architectures | `/alata:brainstorm` | `.plans/<slug>/design.md` |
| Plan writing and verification tasks | `/alata:plan` | `task_plan.md`, `findings.md` |
| Author implementation plan | Execute | Standalone final implementation plan Markdown |
| Static and script validation | `/alata:verify` | Actual commands and output |
| Dual-axis domain review | `/alata:review` | Standards/Spec verdict |
| Finish | `/alata:finish` | Status, open items, and delivery record |

## Authority Boundaries

- `design.md` records confirmed decisions; it does not store the full platform configuration.
- `task_plan.md` records work steps, dependencies, and verification commands.
- The final implementation plan is the build and delivery authority.
- `findings.md` records evidence, blockers, and review results.

## Documentation Tasks

Execute for document delivery means "author the final implementation plan," not "already deployed on HiAgent." Verification must include at least:

```bash
npm test
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
```

If platform PoC and UAT were not executed, they must remain manual gates in the final plan.

## Review Adaptation

- Standards: HiAgent platform feasibility, data lineage, configuration completeness, and security boundaries.
- Spec: conformance to the approved design, scope, and acceptance criteria.

Both axes should use isolated contexts. When isolation is not possible, record `single-context-degraded`; conclusions are advisory only.
