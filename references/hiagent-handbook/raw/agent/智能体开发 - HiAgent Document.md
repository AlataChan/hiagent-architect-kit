---
title: "智能体开发"
summary: "智能体开发指南和最佳实践"
tags: ["HiAgent", "agent", "development"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

智能体开发 - HiAgent Document
⽂档中⼼
智能体开发
模

块

智

能

体

搭

建

功能

⽤户对话⽀持反馈详情 - ⽤户对不满意答案点踩时⽀持补充具体反馈问题和详情

不满意问题⽀持纠错并回流到问答库 - 可单独查看⽤户的不满意问答内容，可选择忽略/按需回流到问答库； - 也可选择忽略，即不再关注此不满意的问答内容。

引⽤与归属效果优化 - 点击回复⾥⻆标可直接定位到卡⽚空间知识⽂档并定位

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

1/8

2026/1/30 22:35

智能体开发 - HiAgent Document

⻓期记忆实现与知识库共⽤基建 - 即满⾜viking场景、ES7场景等知识库⽀持的向量库环境基建。 - ⻓期记忆的记忆提取模型和记忆向量模型是租户维度单独设置，使⽤前需确保已设置对

⽤基建能⼒的数据迁移操作；

⽀持使⽤⽕⼭语⾳模型进⾏实时语⾳通话能⼒ - 当前仅⽀持⽕⼭的语⾳模型，需要单独开通对应的服务； - ⽀持不同的租户使⽤不同的语⾳模型 - 语⾳相关能⼒要求环境使⽤https访问

智能体对话⽀持⽂件上传控制 - 可智能体维度控制是否允许上传⽂件； - 可⾃定义上传⽂件类型 - 仅控制⽂件类型，⽂件⼤⼩仍随之前的配置参数，默认50M，可变更调整

内置公开提示词模板 - 内置⼏个常⽤场景提示词模板，可按需使⽤

消息节点输出能⼒增强 - ⽀持内层消息节点内容输出到对话框 > 包括⼯作流嵌套场景、智能体嵌套场景 - 消息节点输出内容⽀持渲染成reasoning效果配置 > 前端展示效果差异化，按照

出内容⽀持控制是否作为多轮对话场景的上下⽂内容 > 多轮对话场景，控制消息输出的内容是否影响上下⽂

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

2/8

2026/1/30 22:35

智能体开发 - HiAgent Document

⼯

作

流

LLM节点⽀持视频理解能⼒

新增⽀持⽂⽣图节点 - 仅⽀持⾖包⽂⽣图模型

⽀持节点级别超时时间和重试次数设置 - 包括：LLM节点、代码节点、意图识别节点、⽂⽣图节点

code节点⽀持租户管理员⾃助上传三⽅Python依赖包 - 只⽀持本地上传whl格式依赖包后安装； - ⽣效范围是租户内code节点使⽤场景，如「⼯作流」code节点、「评测」code评估器

此能⼒需要提前准备NFS

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

3/8

2026/1/30 22:35

智能体开发 - HiAgent Document

⼯作流试运⾏结果⽀持直接输出结果展示

意图识别和数据库节点⽀持新增⾃定义参数 - ⾃定义参数后可在⾼级设置引⽤此参数值

节点画布性能优化，⽀持百级别节点丝滑使⽤ - 性能优化和部分样式的调整

节点连线⽀持快速添加节点

知

识

库

⽀持通过adapter对接三⽅⽂件源，⽬前已对接鸿翼OpenContent

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

4/8

2026/1/30 22:35

智能体开发 - HiAgent Document

导⼊导出调整：

跨空间导⼊导出⽀持携带⽂件和分段的启禁⽤状态

⽂案调整避免歧义，原单⽂件导⼊调整为标准导⼊，原批量导⼊调整为跨空间导⼊

⽀持导⼊⻜书知识库、云盘⽂件夹中的普通⽂件。原导⼊时的云⽂档、知识库分类合并，合并后只需要在URL中输⼊⽬标地址，就会⾃动解析⽬标路径下所有⽀持的⽂件，可以批量勾选导⼊

注：需要⼿动在 ⻜书应⽤的权限控制 和 租户后台的⻜书配置scope 中新增以下内容以授权访问普通⽂件，否则会拉取失败。

drive:drive.metadata:readonly、drive:file:download、space:document:retrieve

完整 scope 如下：

docx:document:readonly docs:document.media:download board:whiteboard:node:read sheets:spreadsheet:readonly wiki:wiki:readonly drive:drive.metadata:readonl

解析健康状态展示，当前⽀持展示

全平台最近投递的1000个⽂件的解析成功占⽐

全平台当前处于解析中的所有⽂件的状态统计

外部直连数据库新增Trino（476版本）。注：host默认使⽤http连接，如果需要使⽤https，需要在ip或域名前加上`https://`前缀

WORD&PPT⽀持原⽂预览和分段定位，当前仅⽀持定位到⻚。

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

5/8

2026/1/30 22:35

智能体开发 - HiAgent Document

⽀持切换解析服务，⽀持选择内置解析、Textin解析、⾃定义解析。

Textin需⾃⾏采购，⽬前仅⽀持私部（异步调⽤）v3.0.0的api

⾃定义解析需⾃⾏通过SDK实现

如果平台只有内置解析，则不会展示该功能⼊⼝

⽀持解析WPS。上传后会被⾃动转换成 word 后再解析，如果解析失败或不符预期请本地将其另存为新格式后重试。wps⽂件暂时不⽀持对话预览

⽀持删除解析中的⽂件

⽀持终⽌/重试解析任务

⽀持设置知识库和数据库级别的终端⽤户召回权限优化。只有当终端⽤户有库级别的访问权限，才会继续判断⽂件和表的权限。

⽀持在⽂件上传时指定终端⽤户访问权限

⽀持在开启引⽤归属后，展示和⾼亮分段中命中的索引

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

6/8

2026/1/30 22:35

智能体开发 - HiAgent Document

⽀持访问由⽕⼭引擎云市场提供信息的MCP Marketplace，并安装指定MCP到当前⼯作空间下。

注：部分MCP可能⽆法兼容平台的运⾏环境

需要读本地⽂件系统

需要使⽤本地操作系统其他功能，如浏览器、系统库等

local mcp server的启动命令⾮uvx, npx, docker的

MCP Server的⼯具⽀持流式输出

插

件

⻜书插件⽀持⽤户OAuth2授权，⽀持OAuth2的⻜书插件以OAuth_2结尾，该类型插件可⽀持⽤户在调⽤时跳转到⻜书⻚⾯授权获取user_access_token，以访问⽤户个⼈的⻜书资料。

注：⾮OAuth2的⻜书插件仍将保留，这类插件仅能获取tenant_access_token，⽆法访问⽤户个⼈⻜书数据。

⻜书云⽂档新增create_document_by_markdown⼯具，⽀持将markdown⾃动转成⽂档block并写⼊

插件⽀持批量上架

由于三⽅已停⽌服务，Bing、表单识别、HotNews三款插件将下架

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

下⼀⻚

7/8

2026/1/30 22:35

智能体开发 - HiAgent Document

平台基座

hiagent.deyunai.com:32300/platform/doc/news-and-announcements/releasenote-2.2.0/agent-development

8/8

