---
title: "HiAgent 运行态部署"
summary: "运行态部署指南"
tags: ["HiAgent", "deployment", "runtime"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

HiAgent 运⾏态部署 - HiAgent Document
⽂档中⼼
HiAgent 运⾏态部署

修改记录

TIP 版本信息

当前版本：v2.2.0-alpha

最新镜像 Tag：v2.2.0-2509091512

2.2.0 运⾏态相对 2.1.x 版本的修改记录，2.1.x 版本⽂档：HiAgent 运⾏态部署⽂档 2.1.0

环境变量新增 REDIS_SENTINEL_USERNAME、REDIS_SENTINEL_PASSWORD，以⽀持配置 redis 哨兵密码

原有环境变量 REDIS_USERNAME，⽀持配置除了 default 以外的 redis ⽤户名

背景

在 HiAgent 平台发布完成的智能体，可以部署成单独运⾏的运⾏态智能体

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

1/43

2026/1/30 22:28

前置

HiAgent 运⾏态部署 - HiAgent Document

HiAgent 中的智能体已完成调试

操作步骤

发布智能体

进⼊智能体调试⻚⾯，点击发布按钮

填写版本信息

发布平台选择“Agent 运⾏配置”

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

2/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

3/43

2026/1/30 22:28

提交发布

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

4/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

5/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

打开发布历史

点击发布历史按钮

导出配置

选择版本

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

6/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

7/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

选择导出格式

导出配置 zip 包

可以根据需求修改 zip ⾥的智能体配置

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

8/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

部署运⾏态

发布智能体，获取到配置 zip 包后，可以开始部署运⾏态智能体

获取运⾏态基础镜像

运⾏态基础镜像有多种获取⽅式

Docker

可以通过 docker pull 拉取镜像，⽐如：

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

9/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

# 运⾏态基础镜像，必须

$ docker pull hub.byted.org/epscprelease/llmops-agent:${VERSION}
# mcp运⾏镜像，可选

$ docker pull hub.byted.org/epscprelease/mcp-runner:${VERSION}

TOS

可以在 tos 中下载镜像 tar 包，⽐如：

根据需要下载 amd 或者 arm 架构镜像包

镜像包同时包含三个镜像：

llmops-agent

mcp-runner-py

mcp-runner-js

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

10/43

2026/1/30 22:28

部署配置

环境变量配置

HiAgent 运⾏态部署 - HiAgent Document

运⾏态部署运⾏依赖⼀些部署配置和外部中间件，以下是相关的环境变量配置

必

填

示例值

备注

是

http://llmops-app-server:6789

top地

类别

变量名

HI_AGENT_SERVER_ADDR

HI_AGENT_AK

HiAgent

平台

变量名称

HiAgent服

务地址

HiAgent访

问AK

HI_AGENT_SK

HiAgent访

是

HI_AGENT_CONFIG_PATH

数据库

MYSQL_HOST

MYSQL_PORT

MYSQL_USER

问SK

HiAgent配

置路径

Mysql地址

Mysql端⼝

Mysql⽤户

是

xxx

yyy

在HiA

路径：

在HiA

路径：

否

/app/conf/hi-agent.zip

挂载进

是

是

是

127.0.0.1

3306

root

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

11/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

MYSQL_DB

Mysql db

MYSQL_PASSWORD

Mysql密码

缓存

REDIS_HOST

REDIS_PORT

REDIS_PASSWORD

REDIS_DB

REDIS_USERNAME

Redis地址

Redis端⼝

Redis密码

Redis db

Redis⽤户

名

是

是

是

是

是

是

singlechat

xxx

127.0.0.1

6379

xxx

1

是

default

REDIS_MODE

Redis模式

否

sentinel-哨兵

cluster-集群

single-单机，默认

REDIS_MASTER_NAME

哨兵master

节点名称

否

REDIS_USERNAME

Redis⽤户

名

是

default

⽬前仅

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

12/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

REDIS_SENTINEL_USERNAME

REDIS_SENTINEL_PASSWORD

S3_ENDPOINT

S3_REGION

S3_AK

S3_SK

对象存

储

S3_BUCKET

Redis哨兵

⽤户名

Redis哨兵

密码

S3地址

S3区域

S3 AK

S3 SK

S3桶

S3_PUBLIC_ENDPOINT

S3公开地址

S3_PATH_STYLE

S3路径⻛格

S3_SDK_IMPLEMENT

S3 sdk实现

S3_SIGNATURE_VERSION

S3签名版本

S3_SSL_VERIFY

S3 ssl验证

否

否

否

否

否

否

否

否

否

否

否

否

http://minio.vke-system

cn-beijing

xxx

yyy

runtime-public

https://xxx.com

true

minio

v4

true

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

13/43

外接

⾮外

随着

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

PLUGIN_DAEMON_HOST

插件

daemon服

务地址

否

http://localhost:8889

MCP_PY_IMAGE

Python运⾏

否

runner-py:v2.1.0-alpha-

镜像

1753430389

插件MCP

hub.byted.org/epscprelease/mcp-

MCP_JS_IMAGE

PLUGIN_REGISTRY_CA

LLMSHIELD_HOST

LLMSHIELD_ENHANCED_HOST

插件MCP

Javascript

运⾏镜像

插件镜像证

书

llmshield地

址

llmshield地

址

否

否

否

hub.byted.org/epscprelease/mcp-

runner-js:v2.1.0-alpha-

随着

1753430389

{"[vecps.cargo.io]

(http://vecps.cargo.io)": "-----

BEGIN CERTIFICATE-----\nxxx\n-

----END CERTIFICATE-----"}

插件

⼤模型

安全防

⽕墙

（可

选）

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

14/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

LLMSHIELD_ENHANCED_AK

LLMSHIELD_ENHANCED_SK

LLMSHIELD_ENHANCED_VERSION

CODE_RUNNER_ADDR

llmshield

AK

llmshield

SK

llmshield版

本

codebox地

址

否

否

否

否

http://localhost:8888

其他

PYTESSERACT_SERVER_ADDR

PADDLE_SERVER_ADDR

pytesseract

服务地址

paddle服务

地址

否

否

http://pytesseract-server.vke-

system:8001

http://paddle-server.vke-

system:8002

外接

(ht

⾮外

使⽤o

使⽤o

智能体配置

TIP 解压 zip 包修改配置⽂件后，需要压缩成新的 zip 包

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

15/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document
智能体配置是导出配置⾥⾯的 single-chat-config，可以根据需要修改。配置示例：

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

16/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

17/43

2026/1/30 22:28

{

HiAgent 运⾏态部署 - HiAgent Document

    "TenantID": "cu48ak3elukjti1neqm0",

    "WorkspaceID": "cuq7jp191ju1329l8up0",

    "AppID": "d17v175enf3mh082gu2g",
    "AppName": "运⾏态智能体",

    "PublishID": "d18i025u5qsb5glnpqsg",

    "PublishVersion": "v1.0.0",

    "AppType": "Chat",

    "AgentMode": "Single",

    "AppConfigPreview": {
        "Name": "运⾏态智能体",

        "OpenMessage": "",

        "OpenQuery": [],

        "Icon": "",

        "Background": "",

        "MessageTimes": 0,

        "SuggestEnabled": false,

        "Image": "upload/full/b2/a2/f74b2e0be8bda946d78199948ddef6615ee3cd8df5421a3e42ae8d33818e",

        "AgentMode": "Single",

        "AgentNodeSuggestEnabledMap": {},

        "VoiceConfig": {},

        "WorkspaceID": "cuq7jp191ju1329l8up0",

        "ShortcutPromptConfigList": null,

        "AsrConfig": {

            "Enable": false

        },

        "LongMemoryManageEnabled": false,

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

18/43

2026/1/30 22:28

g

g

HiAgent 运⾏态部署 - HiAgent Document

        "IsPublicAccess": true,

        "BaseResp": null

    },

    "AppConfig": {

        "ModelID": "cv41p13c7qogciscldd0",

        "ModelConfig": {

            "Temperature": 0.5,

            "TopP": 0.5,

            "MaxTokens": 512,

            "RoundsReserved": 3,

            "RagNum": 3,

            "Strategy": "react",

            "MaxIterations": 5,

            "RagEnabled": false,

            "IsAdvancedMode": false

        },

        "PrePrompt": "",

        "VariableConfigs": [],

        "ToolIDs": [

            "jn8ohnnuhlcn1q76p4dg"

        ],

        "WorkflowIDs": [],

        "DatabaseIDs": [],

        "KnowledgeIDs": [],

        "KnowledgeConfig": {

            "MatchType": "force",

            "TopK": 3,

"Si il
hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

it "

0 5

19/43

2026/1/30 22:28

            "Similarity": 0.5,

            "RetrievalSearchMethod": 0

HiAgent 运⾏态部署 - HiAgent Document

        },

        "QADatasetIDs": [],

        "QADatasetConfig": {

            "TopK": 3,

            "Similarity": 0.5,

            "RetrievalSearchMethod": 0,

            "MatchType": "force"

        },

        "GraphIDs": [],

        "GraphConfig": {

            "MatchType": "force",

            "SearchDepth": 3,

            "TopK": 30,

            "SearchType": 2

        },

        "TerminologyIDs": [],

        "TerminologyConfig": {

            "MatchType": "force",

            "TopK": 3,

            "Similarity": 0.5,

            "RetrievalSearchMethod": 0

        },

        "ChatAdvancedConfig": {

            "OpeningConfig": {

                "OpeningEnabled": false

            },

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

20/43

2026/1/30 22:28

,

HiAgent 运⾏态部署 - HiAgent Document

            "SuggestEnabled": false,

            "ReferenceEnabled": false,

            "ReviewEnabled": false,

            "SuggestPromptConfig": {

                "Prompt": "",

                "Enabled": false

            },

            "VoiceConfig": {},

            "AsrConfig": {

                "Enable": false

            },

            "AdvancedReviewType": "unused"

        },

        "ModelName": "",

        "UpdateTime": "2025-06-17 15:58:01",

        "Version": "v1.0.0",

        "VersionDescription": "",

        "SummaryModelID": "",

        "SummaryModelName": "",

        "PromptConfig": {

            "PromptMode": "regex"

        }

    },

    "MultiAgentConfig": null,

    "ChatFlowConfig": null,

    "RuntimeChatReq": {

        "conversation_id": "",

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

ll

21/43

2026/1/30 22:28

        "chat_histories": null,

HiAgent 运⾏态部署 - HiAgent Document

        "inputs": {},

        "query": "",

        "model_config": {

            "pre_prompt": "",

            "pre_prompt_render_syntax": "regex",

            "prompt_type": "simple",

            "chat_prompt_config": null,

            "completion_prompt_config": null,

            "user_input_form": null,

            "dataset_query_variable": "",

            "opening_statement": "",

            "more_like_this": {

                "enabled": false

            },

            "suggested_questions_after_answer": {

                "enabled": false

            },

            "speech_to_text": null,

            "retriever_resource": {

                "enabled": false

            },

            "sensitive_word_avoidance": {

                "enabled": false,

                "type": "",

                "config": null

            },

            "agent_mode": {

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

22/43

2026/1/30 22:28

g

_

HiAgent 运⾏态部署 - HiAgent Document

                "enabled": true,

                "strategy": "react",

                "tools": [

                    {

                        "id": "jn8ohnnuhlcn1q76p4dg",

                        "tool_type": "remote_tool",

                        "name": "bar_chart",
                        "description": "根据输⼊数据⽣成柱状图",

                        "tool_params": {

                            "input_params": {

                                "type": [

                                    "object",

                                    "null"

                                ],

                                "properties": {

                                    "data": {

                                        "type": [

                                            "string"

                                        ],
                                        "description": "⽤于⽣成柱状图的数据，数据应为包含数字列表的字符串，例如 \"

                                    },

                                    "title": {

                                        "type": [

                                            "string"

                                        ],
                                        "description": "图表标题"

                                    },

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

23/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

                                    "x_axis": {

                                        "type": [

                                            "string"

                                        ],
                                        "description": "条形图的 x 轴，x 轴应为⼀个字符串，其中包含⼀系列⽂本，如

                                    }

                                },

                                "required": [

                                    "data",

                                    "title",

                                    "x_axis"

                                ]

                            },

                            "output_params": {

                                "type": [

                                    "object",

                                    "null"

                                ],

                                "properties": {

                                    "data": {

                                        "type": [

                                            "string",

                                            "null"

                                        ]

                                    },

                                    "error": {

                                        "type": [

                                            "object",

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

24/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document
j

,

                                            "null"

                                        ],

                                        "properties": {

                                            "code": {

                                                "type": [

                                                    "string"

                                                ]

                                            },

                                            "data": {

                                                "type": [

                                                    "object",

                                                    "null"

                                                ]

                                            },

                                            "http_code": {

                                                "type": [

                                                    "integer",

                                                    "null"

                                                ],

                                                "default": 500

                                            },

                                            "message": {

                                                "type": [

                                                    "string"

                                                ]

                                            }

                                        },

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

25/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

                                        "required": [

                                            "code",

                                            "message"

                                        ]

                                    }

                                }

                            },
                            "description": "根据输⼊数据⽣成柱状图",

                            "name": "bar_chart",

                            "input_placements": [

                                {

                                    "name": "data",

                                    "place": "Body"

                                },

                                {

                                    "name": "title",

                                    "place": "Body"

                                },

                                {

                                    "name": "x_axis",

                                    "place": "Body"

                                }

                            ],

                            "api_path": "http://plugin-runtime-server.vke-system:8000/v1/RunPluginToolAda

                            "request_method": "Post",

                            "headers": [

                                {

"key": "cfg",

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

26/43

2026/1/30 22:28

                                     key :  cfg ,

HiAgent 运⾏态部署 - HiAgent Document

                                    "value": ""

                                }

                            ],

                            "queries": [

                                {

                                    "key": "pkg",

                                    "value": "hiagent-plugin-echarts"

                                },

                                {

                                    "key": "version",

                                    "value": "0.0.1"

                                },

                                {

                                    "key": "plugin",
                                    "value": "ECharts图表⽣成"

                                },

                                {

                                    "key": "tool",

                                    "value": "bar_chart"

                                }

                            ],

                            "debug": true,

                            "timeout": 120

                        },

                        "skill_type": "tool",

                        "return_response_direct": false

                    }

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

27/43

2026/1/30 22:28

                ],

HiAgent 运⾏态部署 - HiAgent Document

                "max_iterations": 5

            },

            "model": {

                "provider": "volc3",

                "model_id": "cv41p13c7qogciscldd0",

                "name": "doubao-1-5-pro-32k",

                "mode": "chat",

                "completion_params": {

                    "frequency_penalty": 0,

                    "presence_penalty": 0,

                    "temperature": 0.5,

                    "top_p": 0.5,

                    "max_tokens": 512,

                    "stop": null

                },

                "version": "",

                "source": "system",

                "strategies": [

                    "react",

                    "plan_and_execute",

                    "function_call"

                ],

                "parameters": {

                    "context_tokens": 32768,

                    "features": [

                        "streaming",

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

"stream-tool-call"

28/43

2026/1/30 22:28

                         stream tool call

HiAgent 运⾏态部署 - HiAgent Document

                    ],

                    "max_tokens": {

                        "default": 4096,

                        "max": 12288,

                        "min": 1

                    },

                    "price": {

                        "completion": "0.0020",

                        "currency": "RMB",

                        "prompt": "0.0008",

                        "unit": "0.001"

                    },

                    "react_prompt": {

                        "enable_fewshots": true,

                        "enable_inline_chat_histories": true,

                        "name": "flatten_cn_doubao_160"

                    },

                    "reasoning": {},

                    "strategies": [

                        "react",

                        "plan_and_execute",

                        "function_call"

                    ],

                    "temperature": {

                        "default": 1,

                        "max": 1,

                        "min": 0

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

29/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

                    },

                    "top_p": {

                        "default": 0.7,

                        "max": 1,

                        "min": 0

                    }

                },

                "features": [

                    "streaming",

                    "stream-tool-call"

                ],

                "react_prompt": {

                    "enable_fewshots": true,

                    "enable_inline_chat_histories": true,

                    "name": "flatten_cn_doubao_160"

                },

                "tenantId": "cu48ak3elukjti1neqm0",

                "metadata": {

                    "currency": "RMB",

                    "custom_name": "doubao-1_5-pro-32k-i18n",

                    "input_price": 0.000800000,

                    "model_id": "cv41p13c7qogciscldd0",

                    "output_price": 0.002000000,

                    "price_unit": 0.001000000

                }

            },

            "summary_config": null,

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

"dataset configs": {

30/43

2026/1/30 22:28

             dataset_configs : {

HiAgent 运⾏态部署 - HiAgent Document

                "retrieve_mode": "force",

                "graph_retrieve_mode": "force",

                "terminology_retrieve_mode": "force",

                "qa_retrieve_mode": "force"

            },

            "rag_num": 3,

            "rag_history": false,

            "reasoning_config": {}

        },

        "response_mode": "streaming",

        "credentials": {

            "api_key": "76b20117-ac92-41a7-87b3-d38f94c17537",

            "endpoint_id": "ep-20250208120745-q6kbk"

        },

        "user_id": "0",

        "user_channel": "IAM",

        "stream_config": {

            "pub_agent_jump": true,

            "pub_agent_take_over": true,

            "pub_knowledge": true,

            "pub_agent_thought": true

        },

        "metadata": {

            "app_id": "d17v175enf3mh082gu2g",

            "tenant_id": "cu48ak3elukjti1neqm0",

            "user_id": "0",

            "workspace_id": "cuq7jp191ju1329l8up0"

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

31/43

2026/1/30 22:28

        },

HiAgent 运⾏态部署 - HiAgent Document

        "qa_configs": {},

        "message_limit": 3,

        "long_term_memory_config": {

            "enabled": false

        }

    },

    "WorkflowRunReq": null,

    "RuntimeCompletionReq": null,

    "LLMShieldAppID": "",

    "AppShortcutTools": null

}

部署运⾏态

运⾏态可以有多种不同的部署⽅式

👉  - 特选模式可选，根据部署配置选择

Docker

docker run privileged=true --platform=linux/amd64 --network=host -v <智能体配置路径>:/app/conf/hi-agent.zip

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

32/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

通过 -e xxx=yyy，指定上⾯部署配置的环境变量，⽐如 -e MYSQL_HOST=127.0.0.1

Docker compose

compse.yaml 配置参考：

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

33/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

34/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

x-envs: &env

  HI_AGENT_SERVER_ADDR: hiagent.com

  HI_AGENT_AK: xxx

  HI_AGENT_SK: yyy

  MYSQL_HOST: 127.0.0.1

  MYSQL_PORT: 3306

  MYSQL_USER: root

  MYSQL_DB: my_db

  MYSQL_PASSWORD: yyy

  REDIS_HOST: 127.0.0.1

  REDIS_PORT: 6379

  REDIS_PASSWORD: yyy

  REDIS_DB: 1

  REDIS_USERNAME: ""

  # S3_ENDPOINT:

  # S3_REGION:

  MCP_PY_IMAGE: hub.byted.org/epscprelease/mcp-runner-py:${VERSION}

  MCP_JS_IMAGE: hub.byted.org/epscprelease/mcp-runner-js:${VERSION}

  # PLUGIN_REGISTRY_CA:

services:

  agent:

    image: hub.byted.org/epscprelease/llmops-agent:${VERSION}

    privileged: true

    environment:

      <<: *env

    volumes:

      # Mount the storage directory to the container, for storing user files.

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

35/43

2026/1/30 22:28

g

HiAgent 运⾏态部署 - HiAgent Document

g

      - ./hi-agent.zip:/app/conf/hi-agent.zip

    ports:

      - 6789:6789

启动命令

$ docker compose -f ./compose.yaml up -d

结果验证

部署时，查看部署⽇志是否正常。部署后，调⽤运⾏态智能体 API 验证。

调⽤智能体 API

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

36/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

运⾏态智能体部署成功后，可以通过容器 IP 加上端⼝（6789）请求运⾏态智能体 API，⽐如： localhost:6789/api/v1/ 。详

细运⾏态 API 可查看⽂档：华泰 HiAgent 运⾏态 API ⽂档 ↗

请求示例

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

37/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

38/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

# 获取智能体配置

$ curl -XPOST http://localhost:6789/api/v1/get_app_config_preview \

-H 'Content-Type: application/json' \

-d '

{

  "UserID": "1"

}

'

# 创建会话

$ curl -XPOST http://localhost:6789/api/v1/create_conversation \

-H 'Content-Type: application/json' \

-d '

{

  "UserID": "1"

}

'

# 获取会话列表

$ curl -XPOST http://localhost:6789/api/v1/get_conversation_list \

-H 'Content-Type: application/json' \

-d '

{

  "UserID": "1"

}

'

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

39/43

2026/1/30 22:28

# 对话

HiAgent 运⾏态部署 - HiAgent Document

$ curl -XPOST http://localhost:6789/api/v1/chat_query \

-H 'Content-Type: application/json' \

-d '

{

  "AppConversationID": "cssotghikg86mfnsc97g",
  "Query":"你好",

  "UserID": "1"

}

'

FAQ

数据库⼯具执⾏问题

如果出现数据库⼯具执⾏问题，请检查配置⾥的 database ⼯具配置，并确保 meta_dsn、execution_dsn 是运⾏态能够访问的

数据库配置

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

40/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

41/43

2026/1/30 22:28

HiAgent 运⾏态部署 - HiAgent Document

meta_dsn：元数据数据库，保存数据库表信息

数据库在导⼊数据表的时候⽤来存储数据的库、或者是直连数据库也会在这个库构建⾃⼰的数据表记录

execution_dsn：执⾏数据库，实际执⾏ sql 的业务数据库

基础镜像 OS 版本是什么

Debian 12

部署资源建议

建议：CPU>=4C,内存 >=8G

👉  受智能体配置能⼒（如插件/⼯作流配置及复杂度）及调⽤量影响；

上⼀⻚

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

下⼀⻚

42/43

2026/1/30 22:28

知识库替换 OCR 服务

HiAgent 运⾏态部署 - HiAgent Document

触发器解耦&回调接⼊⽅案

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-runtime-deployment

43/43

