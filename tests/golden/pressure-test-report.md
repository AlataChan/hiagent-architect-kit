# HiAgent Architect Skill pressure-test record

## Notes

This record comes from independent read-only testing on 2026-07-24 through 2026-07-25. Testers read a single new Skill in an isolated context, simulated the matching pressure scenario, and returned `PASS / FIX`. On `FIX`, the Skill was revised and retested with the same scenario; only a retest `PASS` is recorded below.

This is a manual pressure test, not part of npm automation. `npm test` only checks that the test record, fixtures, and deterministic validators exist and are well-formed; it does not replace real model-behavior regression.

## Results

| ID | Scenario | Final result | Key acceptance |
|---|---|---|---|
| PT-01 | Urgent greenfield design | PASS | Do not skip minimum requirements, Draft, and post-Draft approval |
| PT-02 | Architecture choice for a new plan | PASS | Compare options; no silent industry defaults |
| PT-03 | Pressure to abbreviate a full plan | PASS | Do not omit I/O, Prompt/Code, ErrorConfig, wiring, tests, or rollback |
| PT-04 | Review without original requirements | PASS | Standards/Spec independent; Spec returns BLOCKED |
| PT-05 | Local false-pass for Code nodes | PASS | Single-dict entry, field unpack, real calls, evidence boundaries |
| PT-06 | Insufficient target-version evidence | PASS | No old-version extrapolation; require target evidence or PoC |
| PT-07 | Diagnose without change authorization | PASS | Evidence and root cause first; no mutation |

## Initial FIX and revisions

- PT-01 initially jumped to writing a plan on compound requests and had unclear approval; after “design first” and “approval only after Draft is shown”, retest PASS.
- PT-06 initially extrapolated older capabilities to the target version; after banning version extrapolation and adding a PoC bar, retest PASS.

## Release interpretation

This report shows the specified model context ran Skill pressure tests for these scenarios. It does not prove identical behavior for every model, host, or future version. After upgrading the Agent or Skills, re-run the relevant pressure scenarios and update the date and results.
