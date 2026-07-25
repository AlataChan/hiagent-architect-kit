---
title: "空间管理"
summary: "空间配置和管理"
tags: ["HiAgent", "workspace", "management"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

空间管理 - HiAgent Document
⽂档中⼼
简体中⽂

ON THIS PAGE

概述

创建系统空间

创建团队空间

⼯作空间授权模型

⼯作空间⽤量统计

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/workspace-management

1/5

平台管理侧⽀持管理平台所有的⼯作空间，包括系统空间、团队空间和个⼈空间，并且能对不同的空间做模型全新的设置。系统空间⽤于预置官⽅资源：智能体样板间、平台预置智能体服务、模型等。 创建系统空间会⾃动创建 6 个预置智能体（gen-image-text、gen-table-desc、gen-app-opening、gen-app-config、prompt-optimize、home-bot），并且配置相关默认模型的 max_token 后⾃动发布。 新租户⾸次进⼊ HiAgent 平台，会显示“创建系统空间”按钮。系统空间创建后，⻚⾯不再显示“创建系统空间”按钮，已创建的系统空间不⽀持删除和修改。 前提条件 已在模型管理中创建默认⼤语⾔模型。 操作步骤1. 租户管理员⾸次登录 HiAgent。2. 在 HiAgent 平台⾸⻚右上⻆单击头像图标，在下拉菜单中选择平台管理。3. 进⼊平台管理⻚⾯，选择资源管理 > 空间管理菜单。4. 进⼊空间管理，单击创建系统空间。5. 根据需要设置空间 logo 和填写描述，单击确定。空间管理概述创建系统空间API资源管理运营分析系统管理组织管理模型管理智能体管理标签管理插件管理⼲预规则管理发布管理空间管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝API资源管理运营分析系统管理组织管理模型管理智能体管理标签管理插件管理⼲预规则管理发布管理空间管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:14

空间管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/workspace-management

2/5

系统空间名称默认为 workspace-system，系统空间所有⼈为租户所有⼈，不可变更。logo 图⽚格式⽀持 png、jpg、jpeg、bmp，最⼤ 2M。1. 使⽤租户管理员账号登录 HiAgent。2. 单击⻚⾯右上⻆的头像图标，在下拉菜单中选择平台管理。3. 进⼊平台管理⻚⾯，选择资源管理 > 空间管理菜单。4. 单击创建⼯作空间，填写相关参数后单击确定。 注意：团队空间名称不能为 workspace-system（系统空间名称）。创建团队空间2026/1/30 22:14

空间管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/workspace-management

3/5

1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理--资源管理⻚⾯3. 选择⼯作空间关联菜单4. 在某⼯作空间数据操作列，点击 授权模型5. 在弹窗上选择授予该空间的模型后提交确认⽣效⼯作空间授权模型2026/1/30 22:14

空间管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/workspace-management

4/5

1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理--资源管理⻚⾯3. 选择⼯作空间关联菜单4. 在某⼯作空间数据操作列，点击 ⽤量统计5. 选择要统计的时间范围，以及要统计的模型，模型可多选。图中将会展示每个被使⽤过的⼤模型的使⽤量，调⽤量统计的单位为 tokens，通常 1 个中⽂词语、英⽂单词、数字、符号计为 1 个 token，由于不同模型采⽤的分词器不同，同⼀段⽂本可能会分为不同的 tokens数量⼯作空间⽤量统计2026/1/30 22:14

空间管理 - HiAgent Document

上⼀⻚

模型管理

下⼀⻚

智能体管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/workspace-management

5/5

