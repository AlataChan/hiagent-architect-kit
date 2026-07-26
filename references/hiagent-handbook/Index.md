---
title: "HiAgent Knowledge Base"
summary: "Main index for the HiAgent agent development platform product documentation knowledge base"
type: index
tags: [index, HiAgent, 知识库]
---

# HiAgent Product Documentation Knowledge Base

This is the product documentation knowledge base for the HiAgent agent development platform, providing complete user guides and development references.

## Document Categories

| Category | Description | Document count |
|------|------|--------|
| [[wiki/concepts/入门指南]] | Product overview, quick start | 4 |
| [[wiki/concepts/智能体开发]] | Agent creation, configuration, development | 11 |
| [[wiki/concepts/工作流]] | Workflow configuration and usage | 3 |
| [[wiki/concepts/知识库]] | Knowledge base configuration and usage | 7 |
| [[wiki/concepts/插件与提示词]] | Plugin system and prompt templates | 7 |
| [[wiki/concepts/模型管理]] | Model integration and management | 4 |
| [[wiki/concepts/运营管理]] | Publishing, workspace, users, approval | 16 |
| [[wiki/concepts/集成与部署]] | Integration, deployment, API, channels | 12 |

## Document Statistics

- **Raw documents**: 61 (in `raw/` directory)
- **Concept pages**: 9 (in `wiki/concepts/` directory)
- **Main index**: 1 (this document)

## Knowledge Base Structure

```
Hiagent_MD/
├── schema.md              # Knowledge base schema
├── Index.md               # Main index (this document)
├── wiki/
│   └── concepts/          # Concept pages
│       ├── Index.md        # Index entry
│       ├── 入门指南.md
│       ├── 智能体开发.md
│       ├── 工作流.md
│       ├── 知识库.md
│       ├── 插件与提示词.md
│       ├── 模型管理.md
│       ├── 运营管理.md
│       └── 集成与部署.md
└── raw/                    # Raw documents (61)
    ├── overview/          # Overview (4)
    ├── agent/             # Agent (11)
    ├── workflow/          # Workflow (3)
    ├── knowledge-base/     # Knowledge base (7)
    ├── plugin/            # Plugin (7)
    ├── model/             # Model (4)
    ├── operation/         # Operations (16)
    └── integration/       # Integration (12)
```

## Quick Navigation

### Getting Started
- [[raw/overview/HiAgent 介绍 - HiAgent Document]] - Product overview
- [[raw/overview/使用前必读 - HiAgent Document]] - Prerequisites
- [[raw/overview/HiAgent OpenAPI 通用说明 - HiAgent Document]] - API specification

### Agent Development
- [[raw/agent/搭建智能体 - HiAgent Document]] - Create an Agent
- [[raw/agent/智能体接口文档 - HiAgent Document]] - API documentation
- [[raw/knowledge-base/知识库接口 - HiAgent Document]] - Knowledge base API

### Integration Channels
- [[raw/integration/企业微信 AI 群聊机器人搭建 - HiAgent Document]]
- [[raw/integration/微信公众号 AI 群聊机器人搭建 - HiAgent Document]]
- [[raw/integration/如何做飞书问答助手 - HiAgent Document]]

## Changelog

- 2026-05-06: Upgraded to kb skill schema structure; created `raw/` directory for categorized raw documents
- 2026-04-06: Initial knowledge base index created
