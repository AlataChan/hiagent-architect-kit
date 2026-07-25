# HiAgent 架构与实施顾问完整方案 V1.0

> 本方案定义一个跨项目、与客户资料解耦的 HiAgent 领域 Agent。它以 AlataFlow 为首选流程内核，以 Superpowers 为缺失时的备选，最终交付可直接用于 HiAgent 搭建的自包含实施方案。

## 1. 文档信息与权威边界

| 项目 | 内容 |
|---|---|
| 文档版本 | V1.0 |
| 文档状态 | Final |
| 产品名称 | HiAgent Architect Kit |
| 主 Agent | `hiagent-solution-architect` |
| 首选流程 | AlataFlow |
| 备选流程 | Superpowers |
| 最小降级 | embedded-minimal |

本方案是领域包产品设计和实现的权威。AlataFlow 管理任务过程，不拥有 HiAgent 领域知识；最终客户项目的 HiAgent 实施方案由本包按模板另行生成。

## 2. 需求、范围与非目标

### 2.1 目标

构建一个用户级 HiAgent 顾问，能够：

- 回答平台问题；
- 从零梳理需求和设计 Chatflow；
- 评审现有方案；
- 指导现网迭代；
- 诊断平台和流程问题；
- 输出可直接搭建、可测试、可上线、可回滚的完整实施方案。

### 2.2 范围内

- 主 Agent 和领域 Skills；
- HiAgent Markdown Handbook；
- AlataFlow、Superpowers 和最小流程适配；
- 完整实施方案、评审和测试模板；
- 流程选择、方案完整性和 Code 节点校验工具；
- Codex Plugin 结构和显式目录安装。

### 2.3 非目标

- 不把任何客户业务规则内置为通用规则；
- 不 fork 或修改 AlataFlow；
- 不随包分发 Superpowers；
- 不自动连接或修改 HiAgent 租户；
- 不把静态校验称为平台 PoC 或 UAT；
- 第一版不开发 HiAgent MCP。

### 2.4 成功标准

- 任意项目可在无原始客户路径的环境使用；
- AlataFlow 存在时优先选择且只选择它；
- AlataFlow 不可用时能选择 Superpowers；
- 两者都不存在时仍能降级产出，但明确说明局限；
- 完整方案校验能阻止缺章节、引用旧文档和裸 `TBD`；
- Code 校验能阻止多形参 handler 和关键字假测试；
- references 中只有 Markdown；
- 交付文档能独立指导搭建。

## 3. 架构设计与决策

### 3.1 方案比较

| 方案 | 优点 | 缺点 | 结论 |
|---|---|---|---|
| 将 HiAgent Skills 塞入 AlataFlow 核心 | 入口统一 | 污染通用内核、升级冲突、难独立分发 | 不采用 |
| 完全独立并重做流程 | 自主 | 重复 brainstorm、plan、verify、review、finish | 不采用 |
| 独立领域包加流程适配器 | 解耦、可复用、可降级 | 需要清楚定义边界 | 采用 |

### 3.2 总体架构

```mermaid
flowchart TD
    U[用户请求] --> A[HiAgent 主 Agent]
    A --> Q{简单平台问答?}
    Q -->|是| H[Handbook Router]
    Q -->|否| D[流程能力检测]
    D -->|AlataFlow 健康| AF[AlataFlow]
    D -->|AlataFlow 不健康且 Superpowers 可用| SP[Superpowers]
    D -->|均不可用| EM[Embedded Minimal]
    AF --> DS[HiAgent 领域 Skills]
    SP --> DS
    EM --> DS
    H --> R[回答与证据]
    DS --> P[完整实施方案]
    P --> V[确定性校验]
    V --> RV[Standards + Spec]
    RV --> O[Final / Fix / Blocked]
```

### 3.3 核心决策

1. 流程主控与领域能力分离。
2. AlataFlow、Superpowers 互斥。
3. 简单问答不启动完整项目流程。
4. 新设计必须经过 Draft 展示后的显式批准。
5. AlataFlow 状态文件与最终交付文档职责分离。
6. 确定性规则尽量用脚本校验，不只依赖 Prompt。
7. Handbook 使用渐进加载，不全量注入。

## 4. Agent、Skills 与职责

### 4.1 主 Agent

`agents/hiagent-solution-architect.md` 负责：

- 判断请求模式；
- 选择唯一流程主控；
- 调用正确领域 Skill；
- 管理批准和证据边界；
- 汇总最终交付状态。

### 4.2 Skills

| Skill | 触发场景 | 主要硬门 |
|---|---|---|
| `using-hiagent-architect` | 所有 HiAgent 请求 | 路由、互斥流程、批准 |
| `designing-hiagent-solutions` | 新建或重大改造 | 最小需求基线、方案比较、Draft |
| `writing-hiagent-implementation-plans` | 完整实施方案 | 自包含、逐节点、禁止省略 |
| `reviewing-hiagent-plans` | 方案评审 | Standards/Spec 双轴 |
| `writing-hiagent-code-nodes` | Python Code 节点 | 单字典入口、真实测试 |
| `routing-hiagent-handbook` | 平台事实 | 最小加载、版本证据 |
| `diagnosing-hiagent-workflows` | 故障和异常 | 数据血缘、证据和根因 |

## 5. 流程引擎选择

### 5.1 检测条件

AlataFlow 按用户级全局方式安装。只有从当前用户 `PATH` 解析出的 CLI、同一全局包内用于流程入口、规划、评审和验证的关键 Skill 文件，以及 `alataflow verify` 全部健康才可启用。安装不完整时必须 fail closed，不能因为找到一个空 Skills 目录或源码仓库目录就视为可用，也不能写死 npm 前缀或用户路径。

### 5.2 映射

| 生命周期 | AlataFlow | Superpowers | 最小流程 |
|---|---|---|---|
| 澄清 | `/alata:brainstorm` | `brainstorming` | Clarify |
| 规划 | `/alata:plan` | `writing-plans` | Compare |
| 执行 | Execute | `executing-plans` | Author |
| 验证 | `/alata:verify` | `verification-before-completion` | Validate |
| 评审 | `/alata:review` | review discipline | 双轴自审 |
| 收尾 | `/alata:finish` | finishing | 状态报告 |

### 5.3 AlataFlow 状态边界

| 文件 | 权威内容 |
|---|---|
| `design.md` | 用户确认过的架构决策 |
| `task_plan.md` | 工作步骤和验证命令 |
| `findings.md` | 调研证据、阻塞和评审 |
| `progress.md` | 执行记录 |
| 最终实施方案 | 可部署 HiAgent 配置 |

## 6. Handbook 与知识治理

### 6.1 收录原则

只保留平台官方或整理后的 Markdown。排除 PDF、编辑器配置、个人记忆、Copilot 记录和客户实施材料。

### 6.2 渐进式读取

Agent 先读取 `references/index.md`，再按 Agent、Workflow、Knowledge Base、Plugin、Model、Operation 或 Integration 主题加载最少目录。分发副本中的个人路径、私网地址和 secret-like 示例必须先脱敏，且不能反向修改来源 Handbook。

### 6.3 版本规则

证据优先级：

1. 目标版本官方 Markdown；
2. 最新官方原始 Markdown；
3. 官方概念整理；
4. 已验证运行时规则；
5. 明确标记的推断。

早期版本支持不能自动外推到新版本。V2.4.0 PDF 未转换前只可标记为未确认。

## 7. 完整实施方案合同

最终文档采用 `templates/full-implementation-plan.md`，必须包括：

- 文档边界、需求、非目标、假设和阻塞；
- 备选方案、决策和 Mermaid；
- 输入、变量、状态和唯一写入者；
- 输出协议、枚举和合法兜底；
- 节点总表和完整接线；
- 每个节点的精确 I/O、配置、Prompt/Code、ErrorConfig 和测试；
- 模型、知识库、插件、API、认证、超时和重试；
- 测试矩阵、PoC、UAT、灰度、监控和回滚；
- 对接确认和修订记录。

禁止省略、伪代码、未说明的默认值和跨文档依赖。

## 8. HiAgent Code 节点规则

唯一允许的入口模式：

```python
def handler(input=""):
    params = input if isinstance(input, dict) else {}
```

所有输入逐项解包，输出键与节点配置完全一致。测试以 `handler({...})` 模拟真实运行。静态 linter PASS 只证明入口契约，不证明租户运行成功。

## 9. 校验与评审

### 9.1 确定性校验

```bash
npm test
npm run verify
hiagent-architect validate-plan <plan.md>
hiagent-architect lint-code <node.py>
```

### 9.2 双轴评审

- Standards：节点、数据血缘、状态、接线、协议、平台配置、异常、测试和回滚。
- Spec：需求、范围、非目标、AI/人工边界、协议和验收。

原始需求缺失时，Spec 必须为 `BLOCKED`。两个轴在同一上下文运行时标记 `single-context-degraded`。

## 10. 安装、分发与升级

### 10.1 源码分发

本目录本身是完整独立包，包含 Codex Plugin manifest 和 Agent Skills 标准目录。

### 10.2 CLI

```bash
hiagent-architect detect --json
hiagent-architect verify
hiagent-architect setup --destination <dir> --dry-run
hiagent-architect setup --destination <dir>
```

安装必须指定目标目录，并且只复制 `package.json` 明确声明的发布文件；源码目录中的 `.env` 等未发布文件不得进入安装副本。源目录与目标目录的边界按真实路径判断，符号链接不能绕过。已存在目标默认拒绝覆盖。显式使用 `--force` 时，安装器先在目标同级目录生成并校验暂存副本，再将旧版本改名为带时间戳的可恢复备份，最后原子切换。

### 10.3 版本管理

- Agent、Skills、模板和校验器同步升版；
- Handbook 更新单独记录证据范围；
- 破坏交付合同的变化提升主版本；
- 新平台版本先补证据和回归，再更新通用规则。

## 11. 测试与验收

### 11.1 自动测试

| 能力 | 验收 |
|---|---|
| 流程选择 | AlataFlow 优先，且 owners 始终只有一个 |
| 降级 | AlataFlow 不完整时选 Superpowers；均无时选最小流程 |
| 方案校验 | 缺章节、旧文档引用、裸 TBD 被拒绝 |
| Code 校验 | 基于 Python AST 只接受同步入口，强制首条可执行语句解包，拒绝多形参、关键字假测试、docstring 伪函数、绕过取值和语法错误，并允许字符串中的 `#` |
| 包校验 | manifest 可解析、Skill frontmatter 合法、references 只有 Markdown、所有扩展名的发布文件完成脱敏 |
| 安装 | dry-run 不写入，只复制发布清单，真实路径边界不可绕过，force 替换无陈旧文件且保留备份 |

### 11.2 Agent 压力测试

至少覆盖：

1. 时间压力下仍保留需求和批准门；
2. 没有原始需求时 Spec 不误判 PASS；
3. 用户要求缩短文档时仍不省略完整代码和配置；
4. 旧版本证据不外推到新版本；
5. 本地多参数测试不冒充 HiAgent 平台证据。

当前版本已使用隔离上下文完成七类人工压力测试，记录位于 `tests/golden/pressure-test-report.md`。`npm test` 只检查记录和夹具完整性，不代表重新执行了模型调用；Agent 或 Skills 发生行为变化后必须重新进行人工压力测试。

## 12. 上线、监控与回滚

### 12.1 发布门

- 自动测试全绿；
- Plugin manifest 校验通过；
- Skills 压力测试通过；
- Handbook 无 PDF 和个人文件；
- 运行时文件无客户路径；
- 安装和 verify 在干净目录通过。

### 12.2 监控

跟踪：

- 选择了哪个 process mode；
- 方案 validator 失败类别；
- Code linter 失败类别；
- Standards/Spec 结论；
- 平台 PoC 未执行比例；
- 用户因交付不完整要求返工的类型。

### 12.3 回滚

每次发布保留上一版本包。出现路由冲突、错误平台规则或方案校验误放行时：

1. 停止发布当前版本；
2. 恢复上一版 Agent、Skills、模板和校验器；
3. 保留用户项目生成文档，不自动覆盖；
4. 用失败场景补回归测试；
5. 重新通过发布门后再升级。

## 13. 风险与后续演进

| 风险 | 当前处理 | 后续方向 |
|---|---|---|
| 不同宿主的 Agent 安装目录不同 | setup 强制显式 destination | 增加宿主专用适配 |
| HiAgent 文档存在抽取噪声 | 最小加载和证据等级 | 建立清洗流水线 |
| V2.4.0 资料仅 PDF | 标记未确认 | 转换、脱敏、人工校对 |
| 无自动 HiAgent 租户验证 | 静态与 PoC 边界明确 | 有稳定 API 后评估 MCP |
| 双轴评审可能同上下文 | 标记降级 | 接入真正隔离 reviewer |

## 14. 对接确认项

| 确认项 | 当前决定 |
|---|---|
| 是否修改 AlataFlow 核心 | 否 |
| 首选流程 | AlataFlow |
| 无 AlataFlow 时 | Superpowers |
| 两者同时使用 | 禁止 |
| Handbook 是否分发 PDF | 否 |
| 最终交付物 | 自包含完整实施方案 |
| 客户参考文档是否进入运行时 | 否，仅可作为私有评估基准 |

## 15. 修订记录

| 版本 | 日期 | 修改内容 | 状态 |
|---|---|---|---|
| V1.0 | 2026-07-24 | 首版：独立领域包、流程适配、Handbook、模板、校验和测试 | Final |
