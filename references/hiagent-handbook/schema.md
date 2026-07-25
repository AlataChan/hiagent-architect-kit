---
title: "HiAgent 知识库规范"
type: schema
summary: "HiAgent 知识库的页面结构、字段规范和目录组织规则"
---

# HiAgent 知识库规范

## 概述

本知识库采用 octopus-kb 规范，结构分为：
- **概念页面 (concepts/)** - 经过提炼的概念和指南
- **实体页面 (pages/)** - 具体实体（如 API 接口、工具）
- **原始文档 (raw/)** - 官方文档原文，未经修改

## 页面类型

### concept（概念页）

```yaml
---
title: "页面标题"
summary: "一句话描述"
type: concept
category: [智能体开发, 工作流, 知识库, ...]
tags: [tag1, tag2]
related:
  - [[相关页面1]]
  - [[相关页面2]]
author: HiAgent
source: HiAgent 官方文档
updated: YYYY-MM-DD
---
```

### page（实体页）

```yaml
---
title: "实体名称"
summary: "实体描述"
type: page
category: [分类]
tags: [tag1, tag2]
fields:
  - name: 字段名
    type: 类型
    description: 描述
author: HiAgent
source: raw/分类/原始文档名.md
updated: YYYY-MM-DD
---
```

### index（索引页）

```yaml
---
title: "索引标题"
summary: "索引说明"
type: index
tags: [index]
sections:
  - title: 章节名
    items:
      - [[页面1]]
      - [[页面2]]
---
```

### raw（原始文档）

原始文档保持原始格式，frontmatter 精简为：

```yaml
---
title: "原始文档标题"
source: 来源
updated: YYYY-MM-DD
---
```

## 分类标签

| 分类 | 说明 |
|------|------|
| overview | 产品概览 |
| quick-start | 快速入门 |
| agent | 智能体开发 |
| workflow | 工作流 |
| knowledge-base | 知识库 |
| plugin | 插件 |
| model | 模型管理 |
| operation | 运营管理 |
| integration | 集成部署 |

## 目录结构

```
Hiagent_MD/
├── schema.md              # 本文件
├── Index.md               # 主索引
├── wiki/
│   ├── concepts/          # 概念页面
│   │   ├── 入门指南.md
│   │   ├── 智能体开发.md
│   │   ├── 工作流.md
│   │   └── ...
│   └── pages/            # 实体页面
│       ├── API/
│       └── ...
└── raw/                   # 原始文档
    ├── overview/         # 产品概览
    ├── agent/           # 智能体
    ├── workflow/        # 工作流
    ├── knowledge-base/  # 知识库
    ├── plugin/          # 插件
    ├── model/           # 模型
    ├── operation/      # 运营
    └── integration/    # 集成
```

## 命名规范

- 页面文件名：使用中文，与 title 一致
- wikilinks：使用 `[[页面名]]` 格式
- 标签：全小写，使用连字符分隔

## 更新日志

- 2026-05-06: 升级为 kb skill 规范结构
