---
title: "HiAgent Knowledge Base Schema"
type: schema
summary: "Page structure, field conventions, and directory organization rules for the HiAgent knowledge base"
---

# HiAgent Knowledge Base Schema

## Overview

This knowledge base follows the octopus-kb schema, structured as:

- **Concept pages (concepts/)** — distilled concepts and guides
- **Entity pages (pages/)** — concrete entities (e.g., API endpoints, tools)
- **Raw documents (raw/)** — official source text, unmodified

## Page Types

### concept (concept page)

```yaml
---
title: "Page title"
summary: "One-line description"
type: concept
category: [智能体开发, 工作流, 知识库, ...]
tags: [tag1, tag2]
related:
  - [[Related page 1]]
  - [[Related page 2]]
author: HiAgent
source: HiAgent official documentation
updated: YYYY-MM-DD
---
```

### page (entity page)

```yaml
---
title: "Entity name"
summary: "Entity description"
type: page
category: [category]
tags: [tag1, tag2]
fields:
  - name: field_name
    type: type
    description: description
author: HiAgent
source: raw/category/raw-document-name.md
updated: YYYY-MM-DD
---
```

### index (index page)

```yaml
---
title: "Index title"
summary: "Index description"
type: index
tags: [index]
sections:
  - title: section_name
    items:
      - [[Page 1]]
      - [[Page 2]]
---
```

### raw (raw document)

Raw documents keep original format; frontmatter is minimal:

```yaml
---
title: "Original document title"
source: source
updated: YYYY-MM-DD
---
```

## Category Tags

| Category | Description |
|------|------|
| overview | Product overview |
| quick-start | Quick start |
| agent | Agent development |
| workflow | Workflow |
| knowledge-base | Knowledge base |
| plugin | Plugin |
| model | Model management |
| operation | Operations management |
| integration | Integration and deployment |

## Directory Structure

```
Hiagent_MD/
├── schema.md              # This file
├── Index.md               # Main index
├── wiki/
│   ├── concepts/          # Concept pages
│   │   ├── 入门指南.md
│   │   ├── 智能体开发.md
│   │   ├── 工作流.md
│   │   └── ...
│   └── pages/            # Entity pages
│       ├── API/
│       └── ...
└── raw/                   # Raw documents
    ├── overview/         # Product overview
    ├── agent/           # Agent
    ├── workflow/        # Workflow
    ├── knowledge-base/  # Knowledge base
    ├── plugin/          # Plugin
    ├── model/           # Model
    ├── operation/      # Operations
    └── integration/    # Integration
```

## Naming Conventions

- Page filenames: use Chinese, matching `title`
- Wikilinks: use `[[Page name]]` format
- Tags: all lowercase, hyphen-separated

## Changelog

- 2026-05-06: Upgraded to kb skill schema structure
