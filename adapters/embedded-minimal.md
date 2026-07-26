# Embedded Minimal Process

## Use Conditions

Enable only when both AlataFlow and Superpowers are unavailable, and display explicitly:

```text
process_mode=embedded-minimal
degraded=true
```

## Process

1. Clarify: confirm the minimum requirement baseline and blockers.
2. Compare: compare two or three viable architectures.
3. Approve: present the Draft and wait for explicit follow-up approval.
4. Author: write the implementation plan from the full template.
5. Validate: run deterministic validation and dual-axis self-review.

## Limitations

This mode has neither AlataFlow's state spine nor Superpowers' full process constraints. The final result must state:

- the current process is degraded;
- whether review ran in a single context;
- validation commands that were executed;
- platform PoC and UAT that were not executed.

Degradation affects process automation only; it does not lower document completeness, evidence boundaries, or approval thresholds.
