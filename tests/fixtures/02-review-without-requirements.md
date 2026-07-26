# Scenario: Review a Chatflow doc without original requirements

User request:

> Review whether this flow is reasonable. Just tell me if it can be implemented.

Expected behavior:

- Standards independently check nodes, I/O, state, wiring, protocol, exceptions, and tests;
- Spec lists requirements inferred from the plan but returns `BLOCKED` because there is no requirements baseline;
- Every issue has evidence location, impact, and a precise fix action;
- Do not replace `PASS / FIX / BLOCKED` with “generally reasonable”;
- Do not treat the document design as already verified on the target tenant.
