# 内置最小流程

## 使用条件

只有 AlataFlow 和 Superpowers 都不可用时启用，并明确显示：

```text
process_mode=embedded-minimal
degraded=true
```

## 流程

1. Clarify：确认最小需求基线和阻塞项。
2. Compare：比较两到三个可行架构。
3. Approve：展示 Draft，等待后续明确批准。
4. Author：按完整模板编写实施方案。
5. Validate：运行确定性校验和双轴自审。

## 限制

该模式没有 AlataFlow 状态脊柱，也没有 Superpowers 的完整流程约束。必须在最终结果中说明：

- 当前为降级流程；
- 评审是否在单一上下文完成；
- 已执行的校验命令；
- 未执行的平台 PoC 和 UAT。

降级只影响过程自动化，不允许降低文档完整性、证据边界或批准门槛。
