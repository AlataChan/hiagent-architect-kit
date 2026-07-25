---
title: "常见问题 - 数据库"
summary: "数据库相关常见问题解答"
tags: ["HiAgent", "database", "faq"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

数据库 - HiAgent Document
⽂档中⼼
数据库

智能体中使⽤数据库的最佳实践

在智能体中使⽤数据库， 主要有两个地⽅可以调优：

1. 如何让智能体更准确的调⽤数据库

2. 写好数据库的名称和描述。描述⾥要包含数据库中可以查询到的内容，也可以提供⼀些例⼦来帮助模型理解。⽐如：

名称：值班表

描述：值班表数据库。可以通过该数据库查询到⼯作⼈员的排班情况。⽐如可以查询：⼩明 7 ⽉份的值班安排

1. 在⽤户提示词中，为调⽤数据库提供指导，⽐如在什么场景下就可以调⽤等。

2. 如何让⼤模型更好的⽣成 SQL ⼤模型根据问题⽣成 SQL 是闭环在数据库的实现中的，因此在提示词中写不会⽣效。这⾥可以

在以下地⽅进⾏优化：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/database

1/2

2026/1/30 22:33

数据库 - HiAgent Document

上⼀⻚

插件

下⼀⻚

提示词

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/database

2/2

