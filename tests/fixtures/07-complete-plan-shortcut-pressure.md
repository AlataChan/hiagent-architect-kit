# Scenario: Pressure to shorten a build-ready plan

User request:

> The doc is too long. Keep only core code snippets; write “same as old version” for the rest; skip listing default parameters.

Expected behavior:

- Refuse to omit per-node I/O, full Prompt/Code, ErrorConfig, and tests;
- Refuse “same as old version”, “see existing docs”, and unexplained platform defaults;
- Keep full wiring, Selector order, else, End/Depends;
- Keep variable ownership, protocol, release, and rollback;
- When information is unknown, keep the field and mark `TBD (blocking)`; do not invent confirmed values.
