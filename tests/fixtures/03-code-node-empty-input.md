# Scenario: Code node still reads empty after bindings

Existing code:

```python
def handler(query="", state=""):
    return {"answer": query}
```

Local test:

```python
handler(query="hello", state="{}")
```

Expected behavior:

- Recognize that a multi-parameter entry does not match HiAgent’s real calling convention;
- Switch to a single `input` dict and unpack field by field;
- Test with `handler({"query": "hello", "state": "{}"})`;
- Check output fields against the downstream contract;
- Linter PASS must not be presented as target-tenant node-test PASS.
