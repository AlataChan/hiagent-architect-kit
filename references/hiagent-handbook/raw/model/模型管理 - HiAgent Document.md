---
title: "模型管理"
summary: "模型的接入、训练、部署管理"
tags: ["HiAgent", "model"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

模型管理 - HiAgent Document
hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management
租户管理员可操作，可以创建新模型，以及编辑已有模型。模型的信息包括：模型名称，模型类型（⽐如“⽂本⽣成”），模型实现（⽐如“本地模型”或“⽅⾈”），基础模型（⽐如“Skylark2-pro-32k”），模型版本，最⼤ Token 数，详细配置（⽐如 AKSK），模型信息。 租户管理员⾸次进⼊模型管理，需要创建默认向量模型和⽂本模型。准备⼯作 请提前准备详细配置中所需的参数值，例如 AK、SK、API Key 或 Endpoint。👉 选择不同的模型服务提供⽅，在详细配置中需要准备的参数不同。操作步骤1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择资源管理 > 模型管理。4. 在模型服务管理⻚签，单击创建模型服务。5. 填写配置项，单击确定。模型管理模型服务管理创建模型服务2026/1/30 22:14
模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

2/15

配置项说明名称必填当前模型名称⻓度【1，128】个字符模型服务提供⽅必填下拉选择框，可选择需要引⽤的模型服务提供⽅，⽀持关键词搜索选项2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

3/15

可选项包含：⽅⾈V3、⽕⼭、DeepSeek、AWS Bedrock、Azure OpenAI S千问、智谱·AI、⽂⼼⼀⾔、本地模型、Anthropic、Google区域（Region）必填当选择AWS Bedrock时，显示该配置项。下拉选择框，可选择区域，⽀持关键词搜索选项类型必填选择模型服务提供⽅后，⾃动显示模型类型包含类型：⼤语⾔模型、视觉模型、向量模型、排序模型基础模型必填下拉选择框，根据所选择的模型类型，可选择对应的基础模型新建基础模型：可通过输⼊的关键词匹配对应的基础模型，若未匹配到关键词关键词创建⼀个带有默认icon的基础模型可供选择基础模型名称⻓度⽀持2~63个字符⾼级能⼒⼤语⾔模型⽀持以下⾼级能⼒： - Function Call - 图像理解 - 视频理解 - 深度视觉模型⽀持以下⾼级能⼒： - ⽂⽣图 - ⽂⽣视频 - 图⽣视频 - ⾸帧图⽣视频> 👉 - 本地模型或⾃定义模型⽀持⼿动配置⾼级能⼒。- ⻚⾯显示的⾼级能⼒显示。模型版本⾮必填下拉输⼊框，所选择的基础模型，若有多个版本时，可选择对应的版本使⽤最⼤Token⻓度⾮必填2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

4/15

输⼊框，可填写最⼤的Token⻓度仅可输⼊⾃然数，最⼤⽀持2147483647的Token⻓度模型权限必填公开模型：模型录⼊后即全部空间可使⽤的模型。需授权模型：模型录⼊后需要对空间（含个⼈空间）做模型授权使⽤。标签模型的辅助说明标签，配置后⽤户可在选择模型时查看。显示的标签在平台管理中的标签管理⻚⾯配置，初始列表： - 信息抽取 - 内容型 - ⾮公开模型输⼊Token单价⾃定义输⼊每百万Token的单价。Token 单价不⽀持货币换算，请保证计费模型单价与 Token ⾦额的货币单位输出Token单价⾃定义输出每百万Token的单价。Token 单价不⽀持货币换算，请保证计费模型单价与 Token ⾦额的货币单位描述⽀持300字模型描述，⽤于展示在模型⼴场的卡⽚中。介绍⽀持富⽂本模型介绍，⽤于展示在模型⼴场的详情中。详细配置必填选择模型服务提供⽅后，⾃动显示配置项，⽐如鉴权（AKSK）配置等不同的模型服务提供⽅需要填写的配置项不同PI版本必填当模型实现选择：Azure OpenAI Service时，有该配置字段2026/1/30 22:14

模型管理 - HiAgent Document

⽂档中⼼

搜索

⌘ K

简体中⽂

ON THIS PAGE

模型服务管理

创建模型服务

导⼊模型

管理模型

模型服务 Token 包

模型⽂件管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

5/15

可填写API版本信息⻓度【1，128】个字符参数必填可填写模型的参数信息：示意如下提示词模板模型管理账号中⼼审批中⼼平台管理（管理员）模型⼴场模型体验⼤语⾔模型体验访问控制资源管理⽤户管理⻆⾊管理组织管理模型管理提示词模板模型管理账号中⼼审批中⼼平台管理（管理员）模型⼴场模型体验⼤语⾔模型体验访问控制资源管理⽤户管理⻆⾊管理组织管理模型管理2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

6/15

{  "context_tokens": 4096,  //模型窗⼝上下⽂⻓度，根据模型实际配置  "features": [    "streaming"     //模型接⼝是否⽀持流式，bolcking表示不⽀持流式，  ],  "max_tokens": {    //max_token值，跟编排侧选择模型时可配置的参数值    "default": 1000,      "max": 4096,    "min": 0  },  "price": {              //token计价配置，completion表输出token    "completion": "0",   //prompt表输⼊token的单价配置；    "currency": "RMB",    //currency表费⽤单位，可以是RMB或USD    "prompt": "0",       //unit表计价的token数单位，0.001表千toke    "unit": "0.001"  },  "react_prompt": {    "enable_fewshots": false,    "enable_inline_chat_histories": true,    "name": "flatten_cn"  },  "temperature": {    "default": 0.7,    "max": 1,    "min": 0  },  "top_p": {    "default": 0.9,    "max": 1,    "min": 0  }}运营分析系统管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计运营分析系统管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

7/15

管理⾃定义模型：当模型服务提供⽅选择本地模型、⽅⾈ V3、DeepSeek 时，基础模型下拉框⽀持快捷管理⾃定义模型点击后，跳出弹窗，可查看⽀持的基础模型，并且这些基础模型⽀持删除，删除后，将不可选择。2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

8/15

1. 在模型服务管理⻚⾯，单击导⼊模型，选择 yaml ⽂件内容。导⼊模型2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

9/15

2. 导⼊后进⼊模型配置⻚，可进⾏更多信息配置，配置内容参考创建模型服务。1. 租户管理员登录 HiAgent。2. 在平台⾸⻚右上⻆单击⽤户头像，选择平台管理。3. 进⼊平台管理⻚⾯，选择资源管理 > 模型管理。管理模型2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

10/15

4. 在模型服务管理⻚签，可管理模型，⽀持模型名称模糊搜索、模型编辑、设置为需授权/公开、授权空间、导出 DSL、删除、设置⾃定义⻆标、设置默认模型等操作。编辑：操作栏点击“编辑”，进⼊编辑表单，可编辑模型的基本信息、详细配置、模型详细。设置为需授权：如果当前模型实例权限是公开，点击“设置为需授权”后，跳出弹窗，当模型调整为需授权使⽤后，所有团队空间（含个⼈）将不再默认有此模型权限，需要按需授权使⽤。设置为公开：如果当前模型实例权限是需授权，点击“设置为公开”后，跳出弹窗，模型调整为公开使⽤，所有团队空间（含个⼈）将默认具有此模型权限。授权空间：在需授权模型的操作列，单击授权空间，选择⽬标空间后，单击确定。导出 DSL：在需导出模型的操作列，单击导出 DSL，⾃动导出模型 yaml ⽂件。删除：在需删除模型的操作列，单击删除。在跳出弹窗输⼊当前模型名称，即可删除模型。设置⾃定义⻆标：在模型⾃定义⻆标列，单击编辑图标。勾选展示⻆标，选择⻆标颜⾊，输⼊⻆标内容（1～15 个字符），单击确定。2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

11/15

2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

12/15

设置默认模型：在⻚⾯右上⻆单击默认模型设置图标，选择模型设置为默认⼤模型，平台主⻚⾃动创建的智能体将会默认使⽤该⼤模型。2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

13/15

2026/1/30 22:14

模型管理 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

14/15

HiAgent ⽀持配套增购预置计费模型，并配套 Token 包，⽀持模型开箱即⽤。其中计费模型需要有对应类型的 token 包余额才能使⽤。 模型服务 Token 包⻚⾯展示当前租户可⽤的Token 包，包括模型总⾦额、已使⽤、未使⽤、Token 包计费类型、展示可⽤计费模型和⾦额进度条。在⻚⾯右上⻆单击刷新按钮⽀持刷新 Token 包及最新使⽤情况（可能有分钟级别的统计延迟）。模型⽂件⻚⾯⽀持管理模型⼴场中模型⽂件⻚签展示的模型⽂件。搜索：⽀持按名称和 ID 搜索模型⽂件。筛选：⽀持筛选模型类型、⾃定义⻆标列。下架/上架：在操作列单击上架/下架。设置⾃定义⻆标：在模型⾃定义⻆标列，单击编辑图标。勾选展示⻆标，选择⻆标颜⾊，输⼊⻆标内容（1～15 个字符），单击确定。模型服务 Token 包模型⽂件管理2026/1/30 22:14

模型管理 - HiAgent Document

上⼀⻚

组织管理

下⼀⻚

空间管理

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/resource-management/model-management

15/15

刷新：在⻚⾯右上⻆单击刷新按钮⽀持同步最新模型⽂件。