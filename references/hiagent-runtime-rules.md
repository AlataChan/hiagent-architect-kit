# HiAgent Verified Runtime Rules

> This file records rules that official Markdown may not state explicitly but have been verified on target environments. Always check applicable version; do not automatically extrapolate to all future versions.

## Python Code Node Parameter Passing

HiAgent merges all configured node input parameters into one dictionary and passes it only to the first parameter of `handler`.

Required pattern:

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}
```

Prohibited:

```python
def handler(query="", card_state=""):
    return {"answer": query}
```

In the latter pattern, parameters after the first formal parameter may remain at default values, causing the platform to have bound inputs while the code reads empty values.

Real test pattern:

```python
result = handler({"query": "hello", "card_state": "{}"})
```

Do not use `handler(query="hello", card_state="{}")` as platform compatibility evidence.

## Evidence Grades

| Grade | Meaning | What you may claim |
|---|---|---|
| D | Target-version official documentation | Documented support |
| R | Target-environment runtime verification | Verified on that environment |
| E | Earlier-version or adjacent evidence | Evidence scope only |
| I | Inference | Must be marked pending PoC |

Documented support does not mean tenant configuration is verified; a single runtime verification does not mean universal support across all versions.
