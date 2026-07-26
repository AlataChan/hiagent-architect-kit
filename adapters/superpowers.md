# Superpowers Fallback Adapter Contract

## Enable Conditions

Enable only when AlataFlow fails full capability detection and Superpowers Skills are discoverable. Once enabled, Superpowers is the sole process owner for the current task.

## Lifecycle Mapping

| HiAgent work | Superpowers Skill | HiAgent domain artifact |
|---|---|---|
| Clarify and compare architectures | `superpowers:brainstorming` | Draft design and explicit approval |
| Write work plan | `superpowers:writing-plans` | Work steps and verification commands |
| Execute plan | `superpowers:executing-plans` | Implementation plan and supporting files |
| Fault localization | `superpowers:systematic-debugging` | Root-cause evidence and regression plan |
| Pre-completion verification | `superpowers:verification-before-completion` | Actual command output |
| Request review | `superpowers:requesting-code-review` | Review process discipline |
| Finish | `superpowers:finishing-a-development-branch` | Delivery status |

Superpowers owns process discipline; it does not replace HiAgent domain Skills. Full plan structure, Code node entry contract, Handbook evidence, and Standards/Spec checks remain this package's responsibility.

## Degradation Differences

Superpowers does not use AlataFlow's `.alataflow/` and `.plans/` single state spine. State `process_mode=superpowers` in the final reply, but do not lower delivery completeness or evidence requirements.

## Prohibited

- invoking both process systems because AlataFlow is unavailable;
- treating a generic code plan as the final HiAgent implementation plan;
- substituting code review for HiAgent platform review;
- skipping explicit approval after the user has seen the Draft.
