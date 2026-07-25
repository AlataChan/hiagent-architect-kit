# HiAgent References 路由索引

## 优先读取

1. `platform-version-matrix.md`：确认版本证据范围。
2. `hiagent-runtime-rules.md`：确认已验证运行时规则。
3. 下表中与当前问题直接相关的 Handbook 文件夹。

| 问题 | 目录 |
|---|---|
| 平台是什么、如何开始 | `hiagent-handbook/raw/overview/` |
| Agent 创建、管理和 API | `hiagent-handbook/raw/agent/` |
| 工作流、节点和异常 | `hiagent-handbook/raw/workflow/` |
| 知识库、上传和接口 | `hiagent-handbook/raw/knowledge-base/` |
| 插件、数据库、提示词 | `hiagent-handbook/raw/plugin/` |
| 模型管理和体验 | `hiagent-handbook/raw/model/` |
| 发布、审批、组织、审计 | `hiagent-handbook/raw/operation/` |
| 渠道、认证、部署、回调 | `hiagent-handbook/raw/integration/` |
| 概念导航 | `hiagent-handbook/wiki/concepts/` |

## 使用规则

- 先查问题对应的单个目录，不默认读取全部 Handbook。
- 原始 Markdown 可能含页面抽取噪声；引用前核对上下文。
- 文件名中的版本范围优先于推测。
- 版本不匹配时说明证据范围并提出 PoC。
- 对外实施方案只写文档标题或包内相对路径，不暴露源机器路径。
