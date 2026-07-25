# Superpowers 备选适配契约

## 启用条件

只有在 AlataFlow 未通过完整能力检测，且 Superpowers Skills 可发现时启用。启用后，当前任务的流程主控只能是 Superpowers。

## 生命周期映射

| HiAgent 工作 | Superpowers Skill | HiAgent 领域产物 |
|---|---|---|
| 澄清与架构比较 | `superpowers:brainstorming` | Draft 设计和显式批准 |
| 编写工作计划 | `superpowers:writing-plans` | 工作步骤和验证命令 |
| 执行计划 | `superpowers:executing-plans` | 实施方案和辅助文件 |
| 故障定位 | `superpowers:systematic-debugging` | 根因证据和回归方案 |
| 完成前验证 | `superpowers:verification-before-completion` | 实际命令输出 |
| 请求复审 | `superpowers:requesting-code-review` | 复审流程纪律 |
| 收尾 | `superpowers:finishing-a-development-branch` | 交付状态 |

Superpowers 负责流程纪律，不能替代 HiAgent 领域 Skills。特别是完整方案结构、Code 节点入口、Handbook 证据和 Standards/Spec 检查仍由本包负责。

## 降级差异

Superpowers 不使用 AlataFlow 的 `.alataflow/` 和 `.plans/` 单一状态脊柱。应在最终回复中说明当前 `process_mode=superpowers`，但不得降低交付完整性或证据要求。

## 禁止

- 因为 AlataFlow 不可用而同时调用两套流程；
- 把通用代码计划当作最终 HiAgent 实施方案；
- 用代码评审代替 HiAgent 平台评审；
- 跳过用户看到 Draft 后的明确批准。
