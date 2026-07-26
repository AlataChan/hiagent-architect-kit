# HiAgent Version Evidence Matrix

## How to Use

Before answering version-related questions, record the target tenant version, then consult this table and the corresponding official Markdown. When the target version has no matching evidence, do not automatically extrapolate from older versions.

| Evidence scope | Current package status | Usage limits |
|---|---|---|
| General concepts and platform introduction | Markdown included | Still requires target version |
| V1.4.x and later API examples | Corresponding Markdown included | Does not automatically represent the latest API |
| V2.2.0 and later channel integration | Corresponding Markdown included | Governed by documented scope |
| V2.4.0 Agent APIs | Original source is PDF, not distributed with package | Mark unconfirmed until converted to reviewable Markdown or target-environment PoC |
| Code node single-dictionary entry | Verified runtime rule | Check target version; re-verify if official docs conflict |

## Update Rules

When adding version evidence, record:

- document title and official version range;
- collection or verification date;
- evidence grade D/R/E/I;
- differences from prior rules;
- whether migration, compatibility, or regression testing is required.
