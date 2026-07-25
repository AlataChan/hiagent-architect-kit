# HiAgent 已验证运行时规则

> 本文件记录官方 Markdown 可能未明确说明、但已经通过目标环境运行验证的规则。使用时必须核对适用版本；不能自动外推到所有未来版本。

## Python Code 节点传参

HiAgent 会把节点配置的全部输入参数合并为一个字典，并只传给 `handler` 的第一个参数。

必须使用：

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
    query = params.get("query", "")
    return {"answer": query}
```

禁止：

```python
def handler(query="", card_state=""):
    return {"answer": query}
```

后一种写法中，除第一个形参外的参数可能保持默认值，造成平台已经绑定、代码却读到空值。

真实测试方式：

```python
result = handler({"query": "hello", "card_state": "{}"})
```

禁止使用 `handler(query="hello", card_state="{}")` 作为平台兼容性证据。

## 证据等级

| 等级 | 含义 | 可作何种声明 |
|---|---|---|
| D | 目标版本官方文档 | 可声明文档支持 |
| R | 目标环境运行验证 | 可声明该环境已验证 |
| E | 早期版本或相邻证据 | 只能说明证据范围 |
| I | 推断 | 必须标记待 PoC |

文档支持不等于租户配置已经验证；单次运行验证也不等于所有版本普遍支持。
