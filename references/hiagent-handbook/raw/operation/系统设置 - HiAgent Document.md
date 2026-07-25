---
title: "系统设置"
summary: "系统配置项"
tags: ["HiAgent", "system", "settings"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

系统设置 - HiAgent Document
hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings
HiAgent 平台管理端⽀持发布平台公告，发布后在 HiAgent 平台⾸⻚顶端显示。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。4. 选择公告⻚签，编辑公告内容和公告过期时间，内容⽀持实时预览。 最多可输⼊ 300 个字符。5. 单击发布配置，公告将⽴即发布。 已上线公告在设置的过期时间点将会⾃动下线，也⽀持⼿动下线。系统设置公告知识库2026/1/30 22:21
系统设置 - HiAgent Document

⽂档中⼼

搜索

⌘ K

简体中⽂

ON THIS PAGE

公告

知识库

观测

Code 依赖包

系统限制

语⾳服务

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

2/9

知识库配置⽤于承载租户和外部系统对接配置，当前⽀持知识库⻜书应⽤配置。知识库⻜书应⽤配置后，⽀持⻜书导⼊知识库。 准备⼯作 请提前在⻜书开放平台获取租户级别的知识库⻜书应⽤设置的 clientId、clientSecret、redirectUri。步骤如下：1. 访问⻜书开放平台，在开发者后台中创建企业⾃建应⽤。2. 创建后在凭证与基础信息菜单会得到对应 App ID 和 App Secret，即所需的 clientId 和clientSecret。3. 在安全设置菜单的重定向 URL 中添加 redirectUrl 链接，链接为http://x``.x.x.x:x/product/llm/info/oauth/kbs-feishu ，可直接复制本⽂操作步骤中的 redirectUrl。4. 配置完成后在版本管理与发布菜单创建版本并发布⽣效。 操作步骤5. 租户管理员登录 HiAgent。6. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。7. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。8. 选择知识库⻚签，单击修改配置，配置以下参数，单击保存。配置项说明⻜书导⼊⽀持启⽤或关闭，启⽤后才能配置⻜书相关参数。baseUrl300字符以内，默认值`https://open.larkoffice.com`。clientId请参考本章节准备⼯作获取，30字符以内。clientSecret请参考本章节准备⼯作获取，50字符以内。redirectUrl⾃动显示redirectUrl链接，⽀持复制。scope1000字符以内，默认值：API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置HiAgent OpenAPI 通⽤说明智能体API调⽤2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

3/9

观测⽀持配置租户级别的链路、会话存储周期，默认 90 天。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。docx:document:readonlydocs:document.media:downloadboard:whiteboard:node:readsheets:spreadsheet:readonlywiki:wiki:readonlydrive:drive.metadata:readonlydrive:file:downloadspace:document:retrieve观测智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

4/9

3. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。4. 选择观测⻚签，单击修改配置，设置存储周期。⽀持配置 15~400。存储周期将对智能体调⽤、⼯作流运⾏、模型调⽤等所有观测数据⽣效。在指定的保留期之后，将⽆法再通过平台观测模块或 API 访问跟踪数据（例如输⼊和输出等）。但与每个跟踪关联的某些元数据会⽆限期保留在数据库中，⽤于运营分析和计费。管理租户下 Code 节点可使⽤的 Python 依赖包，强制重启后重新安装的依赖包会重建沙箱环境。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。4. 选择Code 依赖包⻚签，上传租户⾃有依赖包。单个⽂件不超过 50 MiB仅⽀持 whl 格式⽂件，单个⽂件不超过 50 MiB单次最多上传 10 个⽂件Code 依赖包2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

5/9

已上传依赖包⽀持以下操作：安装：租户上传依赖包为⾃有依赖包，在操作列⼿动安装后可使⽤卸载：⾃有依赖包⽀持卸载，全局范围的包不⽀持删除：⾃有依赖包⽀持删除，全局范围的包不⽀持⽀持调整组织可允许的最⼤层级。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。4. 选择系统设置⻚签，单击修改配置，⽀持调整组织可允许的最⼤层级。 默认层级为 7，可调整范围为 7-20。系统限制2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

6/9

设置租户下使⽤的语⾳模型，包括语⾳合成、语⾳识别、语⾳通话能⼒。开启相应能⼒后，开放到智能体编排⻚⾯使⽤。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择系统管理 > 系统设置。4. 选择语⾳服务⻚签，启⽤语⾳合成能⼒、语⾳识别能⼒、语⾳通话能⼒开关，并单击修改配置。语⾳服务2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

7/9

语⾳识别能⼒配置项说明是否可⻅⽀持启⽤或关闭，启⽤后才能配置相关参数。服务地址必填，256字符以内。应⽤ID必填，30字符以内。TokenUrl必填，256字符以内。AccessToken必填，256字符以内。语⾳合成能⼒配置项说明是否可⻅⽀持启⽤或关闭，启⽤后才能配置相关参数。2026/1/30 22:21

系统设置 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

8/9

服务地址必填，256字符以内。应⽤ID必填，30字符以内。TokenUrl必填，256字符以内。AccessToken必填，256字符以内。⾳⾊列表必填⽀持添加多组⾳⾊ - ⾳⾊名称：必填，2-64字符 - ⾳⾊Code：必填，2-32字符⽀持快速添加⾳⾊列表，以JSON代码模式编辑语⾳通话能⼒配置项说明是否可⻅⽀持启⽤或关闭，启⽤后才能配置相关参数。环境基线采样时间必填⽤户⾸次通话开始到判断基线⾳量的时间⻓度，取平均值做⾳量基线。默认值1，输⼊范围0.1-5，⽀持两位⼩数。⽤户对话结束判断⽂字连续⽆变化次数：必填，默认值20，数值范围10-50。⾳量低持续次数 - 必填 - 持续多少次的⾳量值低于环境基线后被判断通话结束，默认探测周期是150ms。 - 默认5，数值范围1-20。2026/1/30 22:21

系统设置 - HiAgent Document

上⼀⻚

第三⽅认证

HiAgent OpenAPI 通⽤说明

下⼀⻚

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/system-settings

9/9

