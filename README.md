# HiAgent Architect Kit

> 一个可跨项目使用的 HiAgent 架构与实施顾问领域包。它不依赖任何客户项目路径；复杂任务优先由 AlataFlow 管理过程，本地没有 AlataFlow 时使用 Superpowers。

## 能做什么

- 回答带版本和证据边界的 HiAgent 平台问题；
- 从零设计 Agent、Chatflow、知识库和工具集成；
- 把已批准设计编写成逐节点、可直接搭建的完整实施方案；
- 从平台可实施性和需求符合度两个维度评审方案；
- 编写和校验符合真实传参方式的 Python Code 节点；
- 沿数据血缘诊断输入为空、路由错误、状态污染和协议失败。

## 包结构

| 目录 | 内容 |
|---|---|
| `agents/` | 主 Agent 定义 |
| `skills/` | 七个 HiAgent 领域 Skills |
| `adapters/` | AlataFlow、Superpowers 和最小降级流程 |
| `references/` | 精简 Markdown Handbook 和运行时规则 |
| `templates/` | 完整实施方案、评审和测试模板 |
| `lib/`、`bin/` | 流程检测、方案校验、Code 校验和安装 CLI |
| `docs/` | 整体方案和维护说明 |
| `tests/` | 确定性测试和通用场景夹具 |

## 快速验证

需要 Node.js 18 或更高版本；`lint-code` 和最终方案中的 Code 节点语法校验还需要当前环境可调用 Python 3。

```bash
npm test
npm run verify
node bin/hiagent-architect.mjs detect
```

## 安装到明确目录

安装器不猜测宿主目录，必须显式指定：

```bash
node bin/hiagent-architect.mjs setup --destination <plugin-parent-directory> --dry-run
node bin/hiagent-architect.mjs setup --destination <plugin-parent-directory>
```

安装器只复制 `package.json` 的 `files` 发布清单，不会带入源码目录中的 `.env` 等开发文件。目标已存在时默认拒绝覆盖；确认替换时显式使用 `--force`。强制替换会先校验暂存副本，再原子切换，并在同级目录保留带时间戳的旧版本备份。源目录边界按真实路径判断，不能用符号链接绕过。

Codex 也可以把本目录作为本地 Plugin 使用；其他 Agent Skills 宿主可以加载 `skills/*/SKILL.md` 和 `agents/hiagent-solution-architect.md`。

## 流程选择

```text
简单平台问答
└─ 直接查询最小必要 Handbook

复杂任务
├─ AlataFlow CLI + Skills + verify 健康 → AlataFlow
├─ 否则 Superpowers 可发现 → Superpowers
└─ 否则 → embedded-minimal（明确降级）
```

同一任务只允许一个流程主控。无论使用哪种流程，HiAgent 领域规则、完整方案模板和校验门槛保持一致。

AlataFlow 按用户级全局方式安装：

```bash
npm install -g alataflow
alataflow setup
alataflow verify
hiagent-architect detect --json
```

检测器只从当前用户的 `PATH` 解析全局 `alataflow` 命令，再根据可执行文件实际位置发现其关键 Skills；遇到 npm wrapper 时动态调用 `npm root -g`。只有规划、评审和验证等关键 Skill 文件存在且 `alataflow verify` 成功才视为健康。实现不写死 npm 前缀、用户名或源码目录。

## CLI

```bash
hiagent-architect detect [--json]
hiagent-architect verify [--root <kit-root>]
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
hiagent-architect setup --destination <dir> [--dry-run] [--force]
```

## Handbook 边界

`references/hiagent-handbook/` 只保留 Markdown。PDF、个人记忆、编辑器配置和客户实施材料均未分发。V2.4.0 接口来源尚只有 PDF，因此对应能力在转换为可审 Markdown或完成目标平台 PoC 前必须标记未确认。

分发副本中的个人绝对路径、私网地址和示例密钥样式已替换为通用占位符；源 Handbook 不会被反向修改。

## 完整方案标准

最终方案必须自包含，包含节点 I/O、完整 Prompt/Code、变量所有权、协议枚举、Selector 和接线、ErrorConfig、测试、上线和回滚。禁止“同旧版”“此处省略”和没有具体值的“按需配置”。Code 节点通过 Python AST（语法树）检查真实同步函数、参数、第一条可执行解包和取值调用，不依赖可能被注释或字符串误导的文本匹配。

`templates/full-implementation-plan.md` 是待填写骨架，不是可直接通过校验的 Final 文档。完成所有占位项和逐节点配置后再运行 `validate-plan`。

七类隔离上下文压力测试记录在 `tests/golden/pressure-test-report.md`。该报告是人工 Agent 行为验证；`npm test` 会检查证据文件是否齐全，但不会伪装成重新调用模型。

完整设计见 [docs/00-HiAgent架构与实施顾问完整方案_V1.0.md](docs/00-HiAgent架构与实施顾问完整方案_V1.0.md)。
