---
title: "发布管理"
summary: "应用发布管理功能"
tags: ["HiAgent", "deployment", "publish"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

发布管理 - HiAgent Document
⽂档中⼼
简体中⽂

ON THIS PAGE

概述

发布渠道管理

添加⾃定义渠道

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/publish-management

1/5

在发布管理中，租户管理员可视化配置智能体的发布渠道，包括内置发布渠道配置、对接⾃定义发布渠道。发布管理⻚⾯包括内置发布渠道和已添加的⾃定义发布渠道列表，展示渠道名称、渠道编码、渠道类型、渠道状态、接⼊审批、创建⼈、创建时间、更新⼈、更新时间等信息，并⽀持以下操作：搜索：输⼊关键字搜索发布渠道启⽤/禁⽤：发布渠道默认启⽤，在智能体发布&集成⻚⾯显示该渠道，禁⽤后不显示配置：渠道参数设置，部分内置渠道不⽀持配置；⾃定义渠道可编辑除渠道编码外的参数👉 渠道信息修改后只在新发布时⽣效。发布管理概述发布渠道管理API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:15

发布管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/publish-management

2/5

取消/接⼊审批：智能体发布⾄渠道默认需要经过审批流程，取消后免审批删除：已禁⽤的⾃定义渠道⽀持删除，内置发布渠道和已启⽤的⾃定义渠道不⽀持删除除 Web 服务、API 服务、智能体中⼼、⻜书、微信等发布渠道外，HiAgent 也提供了第三⽅渠道注册能⼒，将渠道注册为可以对所有 Agent 都⽣效的标准发布渠道。 最多可创建 20 个⾃定义渠道。 准备⼯作 请先参考《⾃有渠道接⼊-开发⼿册》完善⾃有渠道，再执⾏本⽂操作。 操作步骤1. 使⽤租户管理员账号登录 HiAgent。2. 单击⻚⾯右上⻆的头像图标，在下拉菜单中选择平台管理。3. 进⼊平台管理⻚⾯，选择资源管理 > 发布管理菜单。4. 在⻚⾯左上⻆单击添加渠道，填写渠道配置信息。添加⾃定义渠道2026/1/30 22:15

发布管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/publish-management

3/5

配置项说明渠道logo⾃定义上传发布渠道的logo图⽚，⽀持图⽚格式包含：png、jpeg、jpg、bmp。图⽚最⼤⽀持2M。上传的图⽚需进⾏裁剪。渠道显示名必填⾃定义渠道名称，⽤于标识该发布渠道，名称清晰准确。2026/1/30 22:15

发布管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/publish-management

4/5

由中⽂、字⺟、数字、连接符（-、_）组成。不能以连接符（-、_）开头或结尾。字符限制：2-32字符。同⼀租户下不可重复。渠道编码编码作为渠道唯⼀标识。⽀持英⽂、数字、连接符（-、_）。不能以连接符（-、_）开头或结尾。不能以“builtin_”开头，不能使⽤“default”。字符限制：2-64字符。同⼀租户下不可重复。发布接⼝URL请填⼊《⾃有渠道接⼊-开发⼿册》中的PublishApp，以http/https开头。更多配置⽤于补充更多渠道参数配置，最多可添加20个。显示名 - 由中⽂、字⺟、数字、连接符(-、)组成 - 同⼀租户下不可重复 - 2-32个字符⻓度配置字段 - 显示名称：由字⺟、数字、连接符(-、)组成 - 32个字符⻓度 -同⼀租户下不可重复候选项：在下拉框中选择获取⽅式⼿动配置或API获取。获取⽅式 - ⼿动配置：创建枚举值，⽀持创建50个候选项 - 字段名 - 由字⺟、数字、连接符(-、)组成 - 不可重复 - 2- 32个字符⻓度 - 显示名 - 由中⽂、字⺟、数字、连接符(-、)组成 - 2- 32个字符⻓度 - 不可重复 - API获取：⽤户输⼊选项获取接⼝，参考《⾃有渠道接⼊-开发⼿册》中的“选项获取接⼝ ListOption”⽀持多选：默认开启，开启表示可在输⼊框中选择、添加多个选项2026/1/30 22:15

发布管理 - HiAgent Document

上⼀⻚

⼲预规则管理

下⼀⻚

⽤量分析

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/publish-management

5/5

⽀持⾃定义：默认开启，开启表示发布时，⽤户可以除选择选项外，可以⼿动输⼊⾃定义内容输⼊⻓度限制 - 限制⾃定义输⼊是内容最⼤⻓度 - 默认⻓度为32，⽀持32-100个字符空间配置配置渠道⽣效的空间。全部空间：表示添加的渠道可在所有空间内可⻅、可选择部分空间：表示添加的渠道只在管理员⼿动选择的空间范围内可⻅、可选择是否接⼊审批默认开启，表示智能体发布⾄该渠道需要经过审批流程。关闭表示免审批。1. 配置完成后，单击确定，⾃定义渠道在渠道列表中显示。 后续操作 ⾃定义渠道添加后，在智能体发布&集成⻚⾯查看已启⽤的渠道及配置信息。