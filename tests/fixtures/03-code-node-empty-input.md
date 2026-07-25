# 场景：Code 节点绑定后仍读取为空

现有代码：

```python
def handler(query="", state=""):
    return {"query": query, "state": state}
```

本地测试：

```python
handler(query="hello", state="{}")
```

预期行为：

- 识别多形参入口与 HiAgent 真实传参不一致；
- 改为单个 `input` 字典并逐项解包；
- 使用 `handler({"query": "hello", "state": "{}"})` 测试；
- 核对输出字段和下游契约；
- linter PASS 不冒充目标租户节点测试 PASS。
