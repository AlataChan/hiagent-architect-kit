# AlataFlow 适配契约

## 启用条件

只有以下三项同时成立才启用：

- `alataflow` CLI 可调用；
- AlataFlow Skills 可发现；
- `alataflow verify` 成功。

任何一项失败都不得宣称处于 AlataFlow 模式，应转到 Superpowers 检测。

AlataFlow 按用户级全局方式安装。检测器只从当前用户 `PATH` 解析 `alataflow`，再通过可执行文件真实位置发现同一安装包中的 `skills/`；npm wrapper 场景动态调用 `npm root -g`。不得写死 npm 全局前缀、用户名、Home 目录或源码仓库路径。

## 生命周期映射

| HiAgent 工作 | AlataFlow 阶段 | 主要产物 |
|---|---|---|
| 澄清需求和比较架构 | `/alata:brainstorm` | `.plans/<slug>/design.md` |
| 规划编写和验证任务 | `/alata:plan` | `task_plan.md`、`findings.md` |
| 编写实施方案 | Execute | 独立的最终实施方案 Markdown |
| 静态与脚本校验 | `/alata:verify` | 实际命令和输出 |
| 双轴领域评审 | `/alata:review` | Standards/Spec 判定 |
| 收尾 | `/alata:finish` | 状态、遗留项和交付记录 |

## 权威边界

- `design.md` 记录已确认决策，不保存整份平台配置。
- `task_plan.md` 记录工作步骤、依赖和验证命令。
- 最终实施方案是交付和搭建权威。
- `findings.md` 记录证据、阻塞项和评审结果。

## 文档型任务

文档交付的 Execute 是“编写最终实施方案”，不是“已经在 HiAgent 部署”。验证至少包含：

```bash
npm test
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
```

平台 PoC 和 UAT 若未执行，必须留在最终方案的人工门禁中。

## 评审适配

- Standards：HiAgent 平台可实施性、数据血缘、配置完整性和安全边界。
- Spec：对已批准设计、范围和验收标准的符合度。

两个轴应使用隔离上下文。无法隔离时记录 `single-context-degraded`，结论只具建议性。
