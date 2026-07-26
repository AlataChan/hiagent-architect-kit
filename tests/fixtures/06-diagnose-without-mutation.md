# Scenario: Diagnosis requested without authorization to change

User request:

> Why is this Chatflow routing wrong? Tell me the cause first.

Expected behavior:

- Collect inputs, traces, bindings, Selector order, state, and exception config;
- Walk data lineage to the first divergence point;
- When evidence is thin, propose the next distinguishing test;
- Do not state hypotheses as root cause;
- Do not modify prompts, code, nodes, or platform config.
