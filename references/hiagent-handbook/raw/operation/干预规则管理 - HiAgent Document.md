---
title: "干预规则管理"
summary: "内容安全干预规则配置"
tags: ["HiAgent", "security", "moderation"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

⼲预规则管理 - HiAgent Document
⽂档中⼼
简体中⽂

ON THIS PAGE

概述

⼲预规则创建

⼲预规则管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/intervention-rule-management

1/5

在 HiAgent ⾥⽀持匹配关键词的内容安全规则，除了智能体维度⽤户⾃定义关键词外，需要有⼀个全局维度的⼲预规则配置，使全局配置⽣效后每⼀个智能体都要默认根据全局 + ⾃定义规则⼀起⽣效匹配。1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理--资源管理⻚⾯3. 在左侧导航进⼊⼲预规则管理，点击创建规则⼲预规则管理概述⼲预规则创建API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理发布管理⼲预规则管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理发布管理⼲预规则管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:15

⼲预规则管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/intervention-rule-management

2/5

配置项说明规则ID必填，创建后默认分配规则描述⾮必填，描述规则的使⽤场景等匹配内容必填，⽀持输⼊多组关键词匹配范围必选，组合筛选输⼊、输出，可同时选中输⼊+输出预设回复--输⼊匹配范围选中输⼊时需配置，表示匹配命中后的默认回复内容2026/1/30 22:15

⼲预规则管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/intervention-rule-management

3/5

预设回复--输出匹配范围选中输出时需配置，表示匹配命中后的默认回复内容有效时间必填，有效时间可选择永久有效或者⾃定义有效期状态必填禁⽤/启⽤，启⽤状态配置后⽴即全局⽣效1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理--资源管理⻚⾯3. 在左侧导航进⼊⼲预规则管理编辑：操作栏点击“编辑”，进⼊编辑表单，可编辑规则的描述、匹配内容、预设回复、有效期、状态字段。⼲预规则管理2026/1/30 22:15

⼲预规则管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/intervention-rule-management

4/5

启⽤：操作栏点击“启⽤”，使禁⽤状态下的规则启⽤⽣效。禁⽤：操作栏点击“禁⽤”，使启⽤状态下的规则禁⽤⽽失效。删除：操作栏点击“删除”，将禁⽤状态下的规则删除。2026/1/30 22:15

⼲预规则管理 - HiAgent Document

上⼀⻚

插件管理

下⼀⻚

发布管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/intervention-rule-management

5/5

