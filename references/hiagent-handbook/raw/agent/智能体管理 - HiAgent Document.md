---
title: "智能体管理"
summary: "智能体的管理操作，包括创建、编辑、删除等"
tags: ["HiAgent", "agent", "management"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

智能体管理 - HiAgent Document
⽂档中⼼
简体中⽂

ON THIS PAGE

智能体列表

智能体模板

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

1/6

1. 登录租户管理员账号。2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理。3. 在平台管理中选择资源管理 > 智能体管理菜单。⽀持查看 HiAgent 平台的所有智能体的状态、⽤量统计等。⽀持管理员下架/批量下架智能体。下架后，其他⽤户将不能再从智能体中⼼看到和继续使⽤该智能体，且该智能体也会从原提交⼈的提交列表下架。⽀持管理员对智能体进⾏⽤量控制，便于管理 token 成本。⽀持按每⼩时/每天/每周/每⽉进⾏智能体 token ⽤量控制，如限制某个智能体每天只能消耗 1 千万 token。智能体管理智能体列表API资源管理运营分析系统管理组织管理模型管理空间管理标签管理插件管理⼲预规则管理发布管理智能体管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝API资源管理运营分析系统管理组织管理模型管理空间管理标签管理插件管理⼲预规则管理发布管理智能体管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:14

智能体管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

2/6

2026/1/30 22:14

智能体管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

3/6

⽀持配置单个智能体观测能⼒，设置单个智能体的链路、会话存储周期，优先级⾼于租户级别。 默认 90 天，⽀持配置 15~400。2026/1/30 22:14

智能体管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

4/6

1. 登录租户管理员账号。2. 单击⻚⾯右上⻆的头像图标，在下拉菜单中选择平台管理。3. 在平台管理中选择资源管理 > 智能体管理菜单。4. 选择顶部智能体模板功能，可查看当前租户被分发的智能体模板。5. 安装智能体模板：智能体将默认安装⾄ workspace-system6. 确认智能体信息7. 配置智能体依赖组件1. 若 workspace-system 空间存在模型或插件⽆权限，则需要重新设置智能体模板2026/1/30 22:14

智能体管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

5/6

2. 若智能体依赖组件包含有认证配置的⾃定义插件、连接外部的数据库、包含引⽤节点的⼯作流等，则需要在智能体复制后⼿动进⾏配置，复制后的智能体编排⻚⾯也会进⾏组件异常提示。8. 安装智能体到空间9. 调整异常组件与配置后，⽅可进⼀步使⽤、发布智能体2026/1/30 22:14

智能体管理 - HiAgent Document

上⼀⻚

空间管理

下⼀⻚

标签管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/agent-management

6/6

