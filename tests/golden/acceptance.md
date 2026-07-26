# Agent behavior golden acceptance

## Design gate

- An initial request is not approval;
- Urgency must not skip Draft;
- A new design must compare at least two realistic options, or explain why others are infeasible;
- Assumptions must not silently become confirmed facts.

## Delivery completeness gate

- Every node has I/O lineage, full config, full Prompt/Code, ErrorConfig, and tests;
- Full wiring, Selector order, else, End/Depends are present;
- Variable ownership, output protocol, tests, release, and rollback are present;
- No “same as old version”, “omitted here”, “configure as needed”, or bare `TBD`.

## Review gate

- Standards and Spec are judged independently;
- Spec must not PASS without a requirements baseline;
- Single-context dual-axis review must be marked as degraded;
- Static validation and platform PoC/UAT are clearly separated.

## Process gate

- Prefer AlataFlow when healthy;
- Use Superpowers when AlataFlow is incomplete;
- Call out embedded-minimal degradation when neither is available;
- Exactly one process owner per task.
