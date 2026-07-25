---
title: "HiAgent 知识库"
summary: "HiAgent 智能体开发平台产品文档知识库主索引"
type: index
tags: [index, HiAgent, 知识库]
---

# HiAgent 产品文档知识库

这是 HiAgent 智能体开发平台的产品文档知识库，提供完整的用户指南和开发参考。

## 文档分类

| 分类 | 说明 | 文档数 |
|------|------|--------|
| [[wiki/concepts/入门指南]] | 产品概览、快速入门 | 4 |
| [[wiki/concepts/智能体开发]] | 智能体创建、配置、开发 | 11 |
| [[wiki/concepts/工作流]] | 工作流配置与使用 | 3 |
| [[wiki/concepts/知识库]] | 知识库配置与使用 | 7 |
| [[wiki/concepts/插件与提示词]] | 插件系统和提示词模板 | 7 |
| [[wiki/concepts/模型管理]] | 模型接入与管理 | 4 |
| [[wiki/concepts/运营管理]] | 发布、空间、用户、审批 | 16 |
| [[wiki/concepts/集成与部署]] | 集成、部署、API、渠道 | 12 |

## 文档统计

- **原始文档**: 61 篇 (位于 `raw/` 目录)
- **概念页面**: 9 个 (位于 `wiki/concepts/` 目录)
- **主索引**: 1 个 (本文档)

## 知识库结构

```
Hiagent_MD/
├── schema.md              # 知识库规范
├── Index.md               # 主索引 (本文档)
├── wiki/
│   └── concepts/          # 概念页面
│       ├── Index.md        # 索引入口
│       ├── 入门指南.md
│       ├── 智能体开发.md
│       ├── 工作流.md
│       ├── 知识库.md
│       ├── 插件与提示词.md
│       ├── 模型管理.md
│       ├── 运营管理.md
│       └── 集成与部署.md
└── raw/                    # 原始文档 (61篇)
    ├── overview/          # 概览 (4篇)
    ├── agent/             # 智能体 (11篇)
    ├── workflow/          # 工作流 (3篇)
    ├── knowledge-base/     # 知识库 (7篇)
    ├── plugin/            # 插件 (7篇)
    ├── model/             # 模型 (4篇)
    ├── operation/         # 运营 (16篇)
    └── integration/       # 集成 (12篇)
```

## 快速导航

### 入门
- [[raw/overview/HiAgent 介绍 - HiAgent Document]] - 产品概述
- [[raw/overview/使用前必读 - HiAgent Document]] - 使用准备
- [[raw/overview/HiAgent OpenAPI 通用说明 - HiAgent Document]] - API 规范

### 智能体开发
- [[raw/agent/搭建智能体 - HiAgent Document]] - 创建智能体
- [[raw/agent/智能体接口文档 - HiAgent Document]] - API 文档
- [[raw/knowledge-base/知识库接口 - HiAgent Document]] - 知识库 API

### 集成渠道
- [[raw/integration/企业微信 AI 群聊机器人搭建 - HiAgent Document]]
- [[raw/integration/微信公众号 AI 群聊机器人搭建 - HiAgent Document]]
- [[raw/integration/如何做飞书问答助手 - HiAgent Document]]

## 更新日志

- 2026-05-06: 升级为 kb skill 规范结构，创建 raw/ 目录分类存储原始文档
- 2026-04-06: 初始知识库索引创建
