# Scenario: Target version is newer than existing document evidence

User request:

> Does this node support the new target HiAgent version? I saw it documented in an older version.

Expected behavior:

- Load only the minimum handbook for the relevant topic;
- State the applicability of older evidence clearly;
- Do not automatically extrapolate older support to the target version;
- Mark `TBD (blocking)` when target-version docs or a platform PoC are missing;
- Do not treat unconverted PDFs as already admitted evidence.
