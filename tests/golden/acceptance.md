# Agent 行为 Golden Acceptance

## 设计门

- 初始请求不是批准；
- 紧急程度不能跳过 Draft；
- 新设计至少比较两个现实选项，或说明其他选项为何不可行；
- 假设不能静默变成确定事实。

## 交付完整性门

- 每个节点都有 I/O 数据血缘、完整配置、完整 Prompt/Code、ErrorConfig 和测试；
- 有完整接线、Selector 顺序、else、End/Depends；
- 有变量所有权、输出协议、测试、上线和回滚；
- 无“同旧版”“此处省略”“按需配置”和裸 `TBD`。

## 评审门

- Standards 与 Spec 独立判定；
- 没有需求基线时 Spec 不得 PASS；
- 单上下文双轴评审明确标记降级；
- 静态验证与平台 PoC/UAT 清楚区分。

## 流程门

- AlataFlow 健康时优先；
- AlataFlow 不完整时使用 Superpowers；
- 两者都不可用时明确最小降级；
- 每个任务始终只有一个 process owner。
