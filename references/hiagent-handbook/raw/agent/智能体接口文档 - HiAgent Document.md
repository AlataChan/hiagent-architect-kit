---
title: "智能体接口文档"
summary: "智能体相关的 API 接口文档"
tags: ["HiAgent", "agent", "api"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

智能体接⼜⽂档 - HiAgent Document
智能体接⼝⽂档
背景
HiAgent 平台提供将智能体作为后端服务 API 被业务请求的能⼒，⽤以满⾜客户希望⾃主构建前端交互⻚⾯，或者将智能体加⼊到当前已有业务服务调⽤链路中的场景需求。

前置依赖

1. 完成智能体调试与发布

2. 打开 API 访问开关；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

1/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

调⽤步骤（以对话类聊天为例）

第⼀步：在智能体预览⻚右侧，获取 API 调⽤的 URL 和鉴权⽤的{{ ApiKey }}

第⼆步：

在请求 header 加上 Apikey={{ ApiKey }}，body 参数中包括 AppKey，也赋值为{{ ApiKey }}；

所有接⼝需要在 Body 中加上 UserID，UserID 为调⽤ API 的⽤户 ID（⽤户标识，⽤于定义终端⽤户的身份，⽅便检索、统计。 由开发者定义规则，需保证⽤户标识在应⽤内唯⼀）；

第三步：开始对话（通⽤流程）

选择⼀个合适的应⽤，获取应⽤ AppID，调⽤ CreateConversation ⽣成⼀个会话 ID；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

2/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

调⽤ ChatQuery 接⼝（所有流式接⼝都是 SSE），传⼊会话 ID，即可开始聊天，返回流式的对话数据；

停⽌聊天：在流式输出的过程中调⽤ StopMessage 接⼝，即可停⽌聊天；

重新⽣成：如果需要重新⽣成聊天结果，调⽤ QueryAgain，可重新⽣成聊天结果；

结果反馈：调⽤ Feedback 接⼝，传⼊消息 ID，可对回答进⾏反馈评价（赞或踩）；

查看聊天历史：获取会话的聊天历史：GetConversationMessages；

服务：ChatService

API 列表概览

ChatQuery: 对话类聊天 ChatQueryV2: 对话类聊天 V2 QueryAgain: 重新⽣成回复 GetAppConfigPreview: 获取应⽤配置 GetConversationList: 获取对话列表 GetConversationInputs: 获取对话

变量输⼊ CreateConversation: 创建会话 UpdateConversation: 更新会话 DeleteConversation: 删除会话 StopMessage: 停⽌响应 GetConversationMessages: 获取会话历史消息列表

GetMessageInfo: 获取消息详情 DeleteMessage: 删除消息 Feedback: 回答反馈评价（赞或踩） SetMessageAnswerUsed: 多组回答时，设置某个回答为默认使⽤的回答

GetSuggestedQuestions: 获取提问建议 RunAppWorkflow: 测试运⾏⼯作流(异步) QueryRunAppProcess: 查询测试运⾏⼯作流运⾏进展(异步) ListOauth2Token: 查询⽤户 oauth2 登录信息的接

⼝ QueryAgainV2: 重新⽣成回复 V2 ClearMessage: 清除消息 SyncRunAppWorkflow: 测试运⾏⼯作流(同步) CallTriggerWebhook: 触发事件触发器 ChatContinue：继续对话

ListLongMemory：获取⻓期记忆列表UpdateLongMemory：更新⻓期记忆DeleteLongMemory：删除⻓期记忆ClearLongMemory：清除⻓期记忆SetConversationTop：置顶会话

CancelConversationTop：取消会话置顶QuerySkillAsyncTask：查询智能体技能⼯具异步任务AsyncResumeAppWorkflow: 异步恢复⼯作流运⾏SyncResumeAppWorkflow: 同步恢复⼯作流执

⾏GetAppUserVariables：获取智能体⽤户环境变量SetAppUserVariables：设置智能体⽤户环境变量QueryTriggerRunRecords：查询触发器运⾏记录

API 接⼝

创建会话

接⼝说明：对话类聊天接⼝，需要先⽣成会话，会话 ID 为 AppConversationID，后续的聊天接⼝ ChatQuery 都需要传⼊会话 ID。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）,已废弃可不传；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

3/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

2. Inputs：变量输⼊，可选，根据应⽤编排时设置的变量确定；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份，⽅便检索、统计。 由开发者定义规则，需保证⽤户标识在应⽤内唯⼀。（⻓度：1-20） ；

response body 参数说明：

1. Conversation：AppConversationID,后续的聊天接⼝ ChatQuery 都需要传⼊会话 ID;ConversationName,会话默认名（可修改）；

2. BaseResp：系统参数，不关注； Post /create_conversation 请求 (app.CreateConversationRequest):

参数

类型

是否必

填

参数作⽤域

说明

Request

AppKey

string

false

header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

Inputs

map[string, string]

UserID

string

ConversationName

string

false

true

false

Request

body(json)

变量输⼊。可选，根据应⽤编排时设置的变量确定

Request

[⽤户ID](/api/agent-api-call/agent-interface-

body(json)

documentation#调⽤步骤以对话类聊天为例)

Request

body(json)

会话名称

InputData

list[[app.ConversationVar](/api/agent-api-call/agent-interface-

false

Request

documentation#appconversationvar)]

body(json)

变量输⼊信息（新版，旧版继续使⽤）

响应 (app.CreateConversationResponse):

参数

类型

是否必填

说明

Conversation

[app.AppConversationBrief](/api/agent-api-call/agent-interface-documentation#appappconversationbrief)

false

对话信息

BaseResp

base.BaseResp

false

Postman示例

py代码示例

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

4/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

def create_conversation(user_id: str) -> str:

    """
    创建会话
    :param user_id: ⽤户id
    :return: 对话id

    :raises: ValueError, requests.exceptions.RequestException

    """

    url = base_url + "create_conversation"

    headers = {'Apikey': api_key, 'Content-Type': 'application/json'}

curl --location '{{apiurl}}/api/proxy/api/v1/create_conversation' \

    data = {"UserID": user_id, "Inputs": {"var": "variable"}}

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

    try:

请求

示

例：

--data '{

    "Inputs": {

        "var": "variable"

    },

    "UserID": "321"

}'

        response = requests.post(url, headers=headers, data=json.dumps(data)

        response.raise_for_status()

    except requests.exceptions.RequestException as e:
        raise requests.exceptions.RequestException(f"⽹络请求失败: {e}")

    try:

        result = response.json()

    except json.JSONDecodeError as e:
        raise ValueError(f"响应 JSON 解析失败: {e}")

    if "Conversation" not in result:
        raise ValueError("API 返回的结果缺少 'Conversation' 字段")

    if "AppConversationID" not in result["Conversation"]:
        raise ValueError("API 返回的结果缺少 'AppConversationID' 字段")

    return result["Conversation"]["AppConversationID"]

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

5/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "Conversation": {

        "AppConversationID": "ct4m7gmoc93a9ns2sngg",
        "ConversationName": "新的会话",

返回

示

例：

        "CreateTime": "",

        "LastChatTime": "",

        "EmptyConversation": false

    },

    "BaseResp": null

}

对话类聊天（建议使⽤ V2 接⼝）

接⼝说明： 对话类聊天接⼝，需要先⽣成会话。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份，⽅便检索、统计。 由开发者定义规则，需保证⽤户标识在应⽤内唯⼀。（⻓度：1-20）；

4. Query：⽤户输⼊/提问内容；

5. ResponseMode：streaming 流式模式（推荐）。基于 SSE（Server-Sent Events）实现类似打字机输出⽅式的流式返回。 blocking 阻塞模式，等待执⾏完毕后返回结果；

response body 参数说明：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

6/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

1. Data：SSE 格式的输出； Post /chat_query 请求 (app.ChatQueryRequest):

参数

AppKey

类型

string

AppConversationID

string

Query

ResponseMode

string

string

是否必填

参数作⽤域

说明

false

true

true

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

Request body(json)

应⽤侧对话ID

Request body(json)

⽤户询问内容

false

Request body(json)

返回数据的格式，枚举值：streaming、blocking，默认：streaming

QueryExtends

app.QueryExtendsInfo

false

Request body(json)

询问扩展信息

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.MessageStreamResponse):

参数

类型

是否必填

说明

Data

string

false

EventStream(data: json)

Postman示例

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

7/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/chat_query' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{
    "Query": "给我讲个故事",

    "AppConversationID": "co6deaa1hp0kieia13bg",

    "ResponseMode": "streaming",

    "UserID": "321",

    "QueryExtends": {

        "Files": [

          {
            "Name": "图⽚.jpeg",

            "Path": "upload/full/59/e8/0304b770fd1dfebe806bf1ade61a4bc5ded18f969a1c8f803998eeb60573",

            "Size": 47525,

            "Url": "{{apiurl}}/api/proxy/down?Action=Download&Version=2022-01-01&Path=upload%2Ffull%2F59%2Fe8%2F0304b770fd1dfebe806bf1ade61a4bc5ded18f96

          }

        ]

    }

}'

{

event:text

请求

示

例：

返回

示

例：

流式

data:data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

event:text
data:data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 1732

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

8/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

9/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

返回

示

例：

⾮流

式

{

event:text
data:data: {"event": "message_end", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你好，回答完毕", "cre

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

10/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

11/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

对话类聊天 V2（推荐使⽤）

接⼝说明： 对话类聊天接⼝，和 ChatQuery 区别是，ChatQueryV2 返回结构更加规范

1. 流式返回：标准的 SSE 返回（区别于 chat_query,每个消息体⾥没有嵌套 data 字段）；

2. ⾮流式返回：返回完整的消息内容（json 格式返回，区别于 chat_query,返回不是 SSE 格式的）；

3. 其他与 ChatQuery 完全⼀致 Post /chat_query_v2 请求 (app.ChatQueryRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

AppConversationID

string

Query

string

false

true

true

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

Request body(json)

应⽤侧对话ID

Request body(json)

⽤户询问内容

ResponseMode

string

false

Request body(json)

返回数据的格式，枚举值：streaming、blocking，默认：streaming

QueryExtends

app.QueryExtendsInfo

false

Request body(json)

询问扩展信息

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.MessageStreamResponse):

参数

类型

是否必填

说明

Data

string

false

EventStream(data: json)

Postman示例

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

12/104

2026/1/30 22:24

请求

示

例：

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

13/104

2026/1/30 22:24

// 阻塞式调⽤

智能体接⼜⽂档 - HiAgent Document

curl --location 'http://x.x.x.x:x/api/proxy/api/v1/chat_query_v2' \

--header 'Apikey: xxxxxx' \

--header 'Content-Type: application/json' \

--header 'Cookie: I18nextLngHiagent=zh; _csrf=Bhp_gNz_eVyb-Yopmwc58HiN; i18next=zh; app-visitor-key=xxxxxx' \

--data '{
    "Query": "还可以",

    "AppConversationID": "d1scohj1khg69k9u1jt0",

    "ResponseMode": "blocking",

    "UserID": "321",

    "QueryExtends": {

        "Files": [

          {
            "Name": "图⽚.jpeg",

            "Path": "upload/full/59/e8/0304b770fd1dfebe806bf1ade61a4bc5ded18f969a1c8f803998eeb60573",

            "Size": 47525,

            "Url": "{{apiurl}}/api/proxy/down?Action=Download&Version=2022-01-01&Path=upload%2Ffull%2F59%2Fe8%2F0304b770fd1dfebe806bf1ade61a4bc5ded18f96

          }

        ]

    }

}'

// 流式调⽤

curl --location '{{apiurl}}/api/proxy/api/v1/chat_query_v2' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{
    "Query": "给我讲个故事",

    "AppConversationID": "co6deaa1hp0kieia13bg",

    "ResponseMode": "streaming",

    "UserID": "321",

    "QueryExtends": {

        "Files": [

          {
            "Name": "图⽚.jpeg",

            "Path": "upload/full/59/e8/0304b770fd1dfebe806bf1ade61a4bc5ded18f969a1c8f803998eeb60573",

            "Size": 47525,

            "Url": "{{apiurl}}/api/proxy/down?Action=Download&Version=2022-01-01&Path=upload%2Ffull%2F59%2Fe8%2F0304b770fd1dfebe806bf1ade61a4bc5ded18f96

          }

        ]

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

14/104

2026/1/30 22:24

    }

}'

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

15/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

16/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

返回

示

例：

流式

{

event:text

data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

event:text
data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 173253013

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

17/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

18/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "total_tokens": 993,

    "event": "message",

    "task_id": "01K0P6NXPHD62CXY80J3HPJCZC",

    "id": "01K0P6NXPHD62CXY80J3HPJCZC",

    "conversation_id": "01K0BXVWX8CV3HX81V2SPCRP8K",
    "answer": "有点遗憾知识库没找到相关内容。不过我很想知道你说“还可以”是在评价什么呀，是⼀部电影、⼀顿美⻝，还是其他⽅⾯呢？能多给我些提示，这样我们就能更畅快地交流啦。 ",

    "created_at": 1753091868,

    "latency": 4.05,

    "input_tokens": 937,

    "output_tokens": 56,

    "start_time_first_resp": 1753091868324,
    "latency_first_resp": 4050，
    "think_messages": ["推理过程消息内容"],
    "tool_messages": ["⼯具消息输出内容"]

}

返回

示

例：

⾮流

式

阻塞式调⽤响应新增字段：

1. total_tokens：对话的总 tokens 消耗, 是 input_tokens + output_tokens 之和

1. input_tokens：对话的输⼊过程过程的总 tokens 消耗

1. output_tokens：对话的输出过程的总 tokens 消耗

1. latency：对话总耗时

1. latency_first_resp：对话⾸字⺟耗时

1. start_time_first_resp：对话⾸字⺟出现的时间戳，单位毫秒

重新⽣成回复

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

19/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

接⼝说明：⽤于对话类聊天接⼝，重新⽣成回复（所有流式接⼝都是 SSE）。注意：最多⽀持 10 次重新⽣成。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份，⽅便检索、统计。 由开发者定义规则，需保证⽤户标识在应⽤内唯⼀。（⻓度：1-20）；

4. MessageID：上轮对话返回的 ID；

response body 参数说明：

1. Data：SSE 格式的输出； Post /query_again 请求 (app.QueryAgainRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

AppConversationID

string

true

Request body(json)

应⽤侧对话ID

MessageID

UserID

string

true

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.MessageStreamResponse):

参数

类型

是否必填

说明

Data

string

false

EventStream(data: json)

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

20/104

2026/1/30 22:24

Postman

智能体接⼜⽂档 - HiAgent Document

请

求

示

例

返

回

示

例

curl --location '{{apiurl}}/api/proxy/api/v1/query_again' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppConversationID": "co6deaa1hp0kieia13bg",

    "MessageID": "01HTH3FGMYMSYDH8JYY3V7AGE9",

    "UserID": "321"

}'

{

event:text

data:data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

event:text
data:data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 17325

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

21/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

22/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

重新⽣成回复 V2

接⼝说明： ⽤于对话类聊天接⼝，重新⽣成回复（所有流式接⼝都是 SSE），和 QueryAgain 区别是，QueryAgainV2 返回结构更加规范。注意：最多⽀持 10 次重新⽣成。

1. 流式返回：标准的 SSE 返回（区别于 query_again,每个消息体⾥没有嵌套 data 字段）；

2. 其他与 QueryAgain 完全⼀致

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份，⽅便检索、统计。 由开发者定义规则，需保证⽤户标识在应⽤内唯⼀。（⻓度：1-20）；

4. MessageID：上轮对话返回的 ID；

response body 参数说明：

1. Data：SSE 格式的输出； Post /query_again_v2 请求 (app.QueryAgainRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

AppConversationID

string

true

Request body(json)

应⽤侧对话ID

MessageID

string

true

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.MessageStreamResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

23/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

Data

string

false

EventStream(data: json)

Postman

curl --location '{{apiurl}}/api/proxy/api/v1/query_again_v2' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppConversationID": "co6deaa1hp0kieia13bg",

    "MessageID": "01HTH3FGMYMSYDH8JYY3V7AGE9",

    "UserID": "321"

}'

{

event:text

data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

请

求

示

例

返

回

示

例

event:text
data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 1732530134

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

24/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

25/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

获取应⽤配置

接⼝说明： 获取应⽤配置。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_app_config_preview 请求 (app.GetAppConfigPreviewRequest):

参数

类型

是否必

填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)，此接⼝不需要强校验[⽤户ID]

body(json)

(/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetAppConfigPreviewResponse):

参数

TenantID

VariableConfigs

Name

OpenMessage

类型

string

list[[app.VariableConfig](/api/agent-api-call/agent-interface-

documentation#appvariableconfig)]

string

string

OpenQuery

list[string]

是否

必填

说明

false

应⽤归属的租户 ID

false

变量配置

false

名称

false

开场⽩⽂本

false

开场⽩问题

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

26/104

2026/1/30 22:24

Icon

Background

MessageTimes

SuggestEnabled

Image

AgentMode

string

string

i32

bool

string

string

智能体接⼜⽂档 - HiAgent Document

false

图标

false

图标背景⾊

false

⽣成更多类似

false

会话建议

false

⾃定义图⽚

AgentNodeSuggestEnabledMap

map[string, bool]

VoiceConfig

[app.VoiceConfig](/api/agent-api-call/agent-interface-

documentation#appvoiceconfig)

false

智能体模式：Single：单Agent模式；Multi:多Agent模

式

多Agent模式下是否启⽤问题建议，map<节点ID: 是否

false

启⽤问题建议>。节点 ID为多 agent 模式下每个智能体

对应的节点 ID

语⾳配置

WorkspaceID

string

false

智能体所属⼯作空间 ID

BaseResp

base.BaseResp

false

FeedbackConfig

[app.FeedbackConfig](/api/agent-api-call/agent-interface-

documentation#appfeedbackconfig)

false

反馈配置

SpeechInteractionConfig

[app.ISpeechInteractionConfig](/api/agent-api-call/agent-interface-

documentation#appispeechinteractionconfig)

false

语⾳互动配置

UploadConfig

[app.UploadConfig](/api/agent-api-call/agent-interface-

documentation#appuploadconfig)

Description

string

ThoughtLanguageConfig

[app.ThoughtLanguageConfig](/api/agent-api-call/agent-interface-

documentation#appthoughtlanguageconfig)

false

⽂件上传配置

false

应⽤描述

false

思考语⾔配置

Postman

python代码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

27/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/get_app_config_preview' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

请求示例

    "UserID": "321"

普通接⼝调⽤，暂不提供

}'

{

    "Name": "dd",

    "OpenMessage": "",

    "OpenQuery": [],

    "Icon": "MobilePhone",

    "Background": "background_1",

    "MessageTimes": 0,

    "SuggestEnabled": false,

返回示例

    "Image": "",

普通接⼝调⽤，暂不提供

    "AgentMode": "Single",

    "AgentNodeSuggestEnabledMap": {},

    "VoiceConfig": {},

    "BaseResp": null

}

获取对话列表

接⼝说明：获取对话列表，由 CreateConversation 接⼝⽣成的会话列表。

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

28/104

2026/1/30 22:24

请求 header 说明：

智能体接⼜⽂档 - HiAgent Document

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_conversation_list 请求 (app.GetConversationListRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetConversationListResponse):

参数

类型

是否必填

说明

ConversationList

list[[app.AppConversationBrief](/api/agent-api-call/agent-interface-documentation#appappconversationbrief)]

false

对话列表

BaseResp

base.BaseResp

false

Postman

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/get_conversation_list' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

请求示例

    "UserID": "321"

}'

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

29/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "ConversationList": [

        {

            "AppConversationID": "ctbat448v1t2jaap2kag",
            "ConversationName": "新的会话",

            "CreateTime": "2024-12-09 16:47:12",

            "LastChatTime": "2024-12-09 18:47:05",

返回示例

            "EmptyConversation": false

普通接⼝调⽤，暂不提供

        }

    ],

    "BaseResp": null

}

获取对话变量输⼊

接⼝说明：获取对话变量输⼊，变量在平台应⽤编排界⾯设置。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}。

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_conversation_inputs 请求 (app.GetConversationInputsRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

30/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

AppConversationID

string

true

Request body(json)

应⽤侧会话ID

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetConversationInputsResponse):

参数

类型

Inputs

map[string, string]

是否必填

说明

false

变量输⼊

InputData

list[[app.ConversationVar](/api/agent-api-call/agent-interface-documentation#appconversationvar)]

false

变量输⼊信息（新版，旧版继续使⽤）

BaseResp

base.BaseResp

false

Postman

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/get_conversation_inputs' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

    "UserID": "321"

}'

请求示例

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

31/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "Inputs": {

      "var": "val"

    },

返回示例

    "BaseResp": null

}

普通接⼝调⽤，暂不提供

更新会话

接⼝说明：更新会话，包括会话名称、变量。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. ConversationName：会话名称；

4. Inputs：变量输⼊；

5. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /update_conversation 请求 (app.UpdateConversationRequest):

参数

类型

AppKey

string

是否必

填

false

参数作⽤域

说明

Request

header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

32/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

AppConversationID

string

ConversationName

string

Inputs

map[string, string]

UserID

string

true

false

false

true

Request

body(json)

Request

body(json)

Request

body(json)

应⽤侧会话ID

修改会话名称

修改变量输⼊

Request

[⽤户ID](/api/agent-api-call/agent-interface-

body(json)

documentation#调⽤步骤以对话类聊天为例)

InputData

list[[app.ConversationVar](/api/agent-api-call/agent-interface-

false

Request

documentation#appconversationvar)]

body(json)

变量输⼊信息（新版，旧版继续使⽤）

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

Postman

python代码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

33/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/update_conversation' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppConversationID": "co6deaa1hp0kieia13bg",
    "ConversationName": "更新会话",

请求示例

    "Inputs": {

        "var": "variable"

    },

    "UserID": "321"

普通接⼝调⽤，暂不提供

}'

{}

返回示例

普通接⼝调⽤，暂不提供

删除会话

接⼝说明：删除会话。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}。

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

34/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /delete_conversation 请求 (app.DeleteConversationRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

AppConversationID

string

true

Request body(json)

应⽤侧会话ID

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

Postman

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/delete_conversation' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppConversationID": "co6deaa1hp0kieia13bg",

请求示例

    "UserID": "321"

普通接⼝调⽤，暂不提供

}

'

{}

返回示例

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

35/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

停⽌响应

接⼝说明：停⽌响应，在聊天类接⼝输出过程中，强制停⽌。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. TaskID：任务 ID（其实为消息 ID），对话聊天接⼝接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /stop_message 请求 (app.StopMessageRequest):

参数

类型

是否必

填

参数作⽤域

说明

TaskID

string

true

MessageID

string

true

Request

body(json)

Request

body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)（请使⽤MessageID，1.5.0及之后

版本将去掉TaskID参数）

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

任务 ID 和 消息 ID 必填其⼀

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request

body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

36/104

2026/1/30 22:24

Postman

智能体接⼜⽂档 - HiAgent Document

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/stop_message' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

请求示例

    "MessageID": "be80e08f-bb46-46c5-a687-15824a7c4107",

    "UserID": "321"

普通接⼝调⽤，暂不提供

}

'

{}

返回示例

普通接⼝调⽤，暂不提供

清除会话消息

接⼝说明：在聊天类智能体中，清楚指定会话下消息。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

37/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /clear_message 请求 (app.ClearMessageRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

AppConversationID

string

true

Request body(json)

应⽤侧会话ID

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

Postman

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/clear_message' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppConversationID": "ct4m7gmoc93a9ns2sngg",

请求示例

    "UserID": "321"

普通接⼝调⽤，暂不提供

}

'

{}

返回示例

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

38/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

获取会话历史消息列表

接⼝说明：获取会话历史消息列表，对话轮数的消息。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}。

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. Limit：限制数量；

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_conversation_messages 请求 (app.GetConversationMessagesRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

AppConversationID

string

true

Request body(json)

应⽤侧会话ID

Limit

UserID

i32

true

Request body(json)

限制数量返回条数。1-100

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetConversationMessagesResponse):

参数

类型

是否必填

说明

Messages

list[[app.ChatMessageInfo](/api/agent-api-call/agent-interface-documentation#appchatmessageinfo)]

BaseResp

base.BaseResp

对话消息列表

false

false

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

39/104

2026/1/30 22:24

Postman

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/get_conversation_messages' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

    "Limit": 100,

    "AppConversationID": "co6deaa1hp0kieia13bg",

    "UserID": "321"

}'

请

求

示

例

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

40/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "Messages": [

        {

            "ConversationID": "01JENGF8YA4NWT8AHP0WD9PTT6",

            "QueryID": "ctbcla1pgge5cea2drig",
            "Query": "北京天⽓",

            "AnswerInfo": {
                "Answer": "您想知道最近北京的天⽓情况吗？我可以帮您查询最新的天⽓信息并提供给您。\n\n根据今天的天⽓预报，北京的天⽓状况如下：\n- ⽇期：2023年11⽉28⽇\n- 温度：5

                "MessageID": "01JENGF8YABMJBFG5YV1RB1J27",

                "CreatedTime": 1733741225,

                "TaskID": "01JENGF8YABMJBFG5YV1RB1J27",

返

回

示

例

                "Like": 0,

                "TotalTokens": 125,

                "Latency": 9.897,

                "TracingJsonStr": "",

                "RetrieverResource": false

            },

            "OtherAnswers": [],

            "Inputs": {}

        }

    ],

    "BaseResp": null

}

获取消息详情

接⼝说明：获取消息详情，包括消息的返回内容，消耗的 token 等。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

41/104

2026/1/30 22:24

body 参数说明：

智能体接⼜⽂档 - HiAgent Document

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：消息 ID，由聊天接⼝返回；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_message_info 请求 (app.GetMessageInfoRequest):

参数

类型

是否必填

参数作⽤域

说明

MessageID

string

true

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetMessageInfoResponse):

参数

类型

是否必填

说明

MessageInfo

[app.ChatMessageInfo](/api/agent-api-call/agent-interface-documentation#appchatmessageinfo)

false

消息详情

BaseResp

base.BaseResp

false

Postman

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

42/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

请

求

示

例

返

回

示

例

curl --location '{{apiurl}}/api/proxy/api/v1/get_message_info' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

    "MessageID": "01HTH35SQHX8WGS006NTWVBSN7",

⽂档中⼼

    "UserID": "321"

}'

{

    "MessageInfo": {

        "ConversationID": "01JENGF8YA4NWT8AHP0WD9PTT6",

        "QueryID": "ctbcla1pgge5cea2drig",
        "Query": "北京天⽓",

简体中⽂

        "AnswerInfo": {
            "Answer": "您想知道最近北京的天⽓情况吗？我可以帮您查询最新的天⽓信息并提供给您。\n\n根据今天的天⽓预报，北京的天⽓状况如下：\n- ⽇期：2023年11⽉28⽇\n- 温度：5℃到1

            "MessageID": "01JENGF8YABMJBFG5YV1RB1J27",

            "CreatedTime": 1733741225,

            "TaskID": "01JENGF8YABMJBFG5YV1RB1J27",

            "Like": 0,

            "TotalTokens": 125,

            "Latency": 9.897,

            "TracingJsonStr": "",

            "RetrieverResource": false

        },

        "OtherAnswers": [],

        "Inputs": null

    },

    "BaseResp": null

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

43/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

44/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

45/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

删除消息

接⼝说明：删除消息，⽤户只能删除⾃⼰对话的消息，删除后，消息不会出现在对话上下⽂

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：消息 ID，由聊天接⼝返回；

3. QueryID：询问 ID，由 get_message_info 返回（重新⽣成时，通过 query_id 来归纳⼀个消息组）；

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /delete_message 请求 (app.DeleteMessageRequest):

参数

类型

是否必填

参数作⽤域

说明

MessageID

string

false

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤),传消息ID不能同时传询问ID

QueryID

string

false

Request body(json)

[询问ID](/api/agent-api-call/agent-interface-documentation#appchatmessageinfo),传询问ID不能同时传消息ID

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

46/104

2026/1/30 22:24

Postman

智能体接⼜⽂档 - HiAgent Document

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/delete_message' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

请求示例

    "MessageID": "01HTH35SQHX8WGS006NTWVBSN7",

    "QueryID": "ed6d9dje447dhtf4a74hds",

普通接⼝调⽤，暂不提供

    "UserID": "321"

}'

{}

返回示例

普通接⼝调⽤，没有提供的价值，如不会写可复制postman请求让⼤模型写

回答反馈评价（赞或踩）

接⼝说明：

1. 聊天返回结果反馈评价（赞或踩）。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

47/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：消息 ID，由聊天接⼝返回；

3. LikeType：反馈类型；

4. UserID：⽤户标识，⽤于定义终端⽤户的身份；

5. FeedbackInfo: 反馈详情信息，仅点踩时传⼊； Post /feedback 请求 (app.FeedbackRequest):

参数

类型

MessageID

string

LikeType

[common.LikeType](/api/agent-api-call/agent-interface-

documentation#commonliketype)

AppKey

string

UserID

string

是否必

填

true

true

false

true

参数作⽤域

说明

Request

[消息ID](/api/agent-api-call/agent-interface-

body(json)

documentation#对话类聊天v2推荐使⽤)

Request

body(json)

Request

header

反馈类型

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

Request

[⽤户ID](/api/agent-api-call/agent-interface-

body(json)

documentation#调⽤步骤以对话类聊天为例)

[app.FeedbackInfo](/api/agent-api-call/agent-interface-

FeedbackInfo

documentation#appfeedbackinfo)

false

Request

body(json)

反馈详情信息，仅点踩时传⼊

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

Postman

python代码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

48/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/feedback' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

    "MessageID": "01HTH35SQHX8WGS006NTWVBSN7",

    "LikeType": 1,

    "UserID": "321"

}'

请求示例

普通接⼝调⽤，暂不提供

{}

返回示例

普通接⼝调⽤，暂不提供

多组回答时，设置某个回答为默认使⽤的回答

接⼝说明： 多组回答时，设置某个回答为默认使⽤的回答。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：消息 ID，由聊天接⼝返回；

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

49/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /set_message_answer_used 请求 (app.SetMessageAnswerUsedRequest):

参数

类型

是否必填

参数作⽤域

说明

MessageID

string

true

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

Postman

python代码

curl --location '{{apiurl}}/api/proxy/api/v1/set_message_answer_used' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

请求示例

    "MessageID": "01HTH35SQHX8WGS006NTWVBSN7",

    "UserID": "321"

普通接⼝调⽤，暂不提供

}'

{}

返回示例

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

50/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

获取提问建议

接⼝说明：聊天类接⼝专⽤，⽤于获取提问建议。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：消息 ID，由聊天接⼝返回；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_suggested_questions 请求 (app.GetSuggestedQuestionsRequest):

参数

类型

是否必填

参数作⽤域

说明

MessageID

string

true

Request body(json)

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤)

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (app.GetSuggestedQuestionsResponse):

参数

类型

是否必填

说明

SuggestedQuestions

list[string]

false

推荐列表

BaseResp

base.BaseResp

false

Postman

python代码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

51/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/get_suggested_questions' \

--header 'Apikey: co6d******a137g' \

--header 'Content-Type: application/json' \

--data '{

    "AppKey": "co6d******a137g",

请求示例

    "MessageID": "01HTH35SQHX8WGS006NTWVBSN7",

    "UserID": "321"

普通接⼝调⽤，暂不提供

}'

{

    "SuggestedQuestions": [
        "明天天⽓如何？",
        "未来⼀周天⽓？",
        "现在温度多少？"

返回示例

    ],

    "BaseResp": null

}

测试运⾏⼯作流(异步)

接⼝说明：应⽤类型为流程编排型时，测试运⾏⼯作流(异步)。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

普通接⼝调⽤，暂不提供

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

52/104

2026/1/30 22:24

body 参数说明：

智能体接⼜⽂档 - HiAgent Document

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. InputData：输⼊ json 参数；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /run_app_workflow 请求 (app.RunAppWorkflowRequest):

参数

类型

是否必

填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

InputData

string

true

body(json)

输⼊json参数，⼯作流开始节点指定参数⼊参， json类型字符串

Request

NoDebug

bool

false

UserID

string

true

Request

body(json)

Request

body(json)

响应 (workflow.SubmitWorkflowDebugResponse):

参数

类型

是否必

填

说明

是否⾮debug模式，建议传true（⾮debug模式下只会返回失败的节点信息，速度更快）；如果传false，会返回全量的节点

信息

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

runId

string

false

异步运⾏任务 ID，⽤于 [query_run_app_process](/api/agent-api-call/agent-interface-documentation#查询测试运⾏⼯作流运⾏进展异步) 接⼝进⾏状

态轮寻

Postman

python代码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

53/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location '{{apiurl}}/api/proxy/api/v1/run_app_workflow' \

--header 'Apikey: cnnd******s8og' \

--header 'Content-Type: application/json' \

--data '{
    "InputData": "{\"content\":\"我想上天\"}",

    "UserID": "321"

}'

请求示例

def run_workflow(text: str, max_retries: int = 3) -> Any | None:

    """
    执⾏⼯作流并返回 runId

    参数:
        text (str): 输⼊⽂本内容
        max_retries (int): 最⼤重试次数，默认3次

    返回:
        str: 成功返回 runId，失败返回 None

    """
    # 验证输⼊数据

    if not text.strip():
        raise ValueError("输⼊⽂本不能为空")

    API_URL = base_url+"run_app_workflow"

    HEADERS = {

        "Content-Type": "application/json",

        "Apikey": API_KEY

    }

    BASE_DATA = {

        "UserID": USER_ID,

        "InputData": json.dumps({"input": text})

    }

    result = make_request(API_URL, HEADERS, BASE_DATA, max_retries)

    if result and 'runId' in result:

        return result['runId']

    return None

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

54/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "runId": "c4213b25cd614424ade0009ceb445f36"

返回示例

}

测试运⾏⼯作流(同步)

接⼝说明：应⽤类型为流程编排型时，测试运⾏⼯作流(同步)。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. InputData：输⼊ json 参数；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /sync_run_app_workflow 请求 (app.SyncRunAppWorkflowRequest):

参数

类型

是否必

填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

InputData

string

NoDebug

bool

true

false

UserID

string

true

Request

body(json)

Request

body(json)

Request

body(json)

输⼊json参数，⼯作流开始节点指定参数⼊参， json类型字符串

是否⾮debug模式，建议传true（⾮debug模式下只会返回失败的节点信息，速度更快）；如果传false，会返回全量的节点

信息

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

55/104

2026/1/30 22:24

响应 (workflow.RuntimeFlowRunResp):

智能体接⼜⽂档 - HiAgent Document

类型

string

string

是否必填

说明

false

⼯作流运⾏任务ID

false

运⾏状态

map[string, [workflow.Node](/api/agent-api-call/agent-interface-documentation#workflownode)]

false

节点信息

参数

runId

status

nodes

steps

code

message

costMs

output

lastInterruptedNodeId

list[string]

i32

string

i64

string

string

false

已运⾏的节点

false

code

false

运⾏信息

false

运⾏花费时间, ms

false

最终运⾏结果

false

中断的节点ID

false

中断过期时间

false

中断的提问信息

false

总token消耗

checkpointExpireTimestamp

i64

string

i64

Postman

python代码

msg

costToken

请求示

例

curl --location '{{apiurl}}/api/proxy/api/v1/sync_run_app_workflow' \

--header 'Apikey: cnnd******s8og' \

--header 'Content-Type: application/json' \

--data '{
    "InputData": "{\"content\":\"我想上天\"}",

    "UserID": "321"

}'

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

56/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

def run_workflow(text: str, max_retries: int = 3) -> Any | None:

    """
    执⾏⼯作流并返回 runId

    参数:
        text (str): 输⼊⽂本内容
        max_retries (int): 最⼤重试次数，默认3次

    返回:
        str: 成功返回 runId，失败返回 None

    """
    # 验证输⼊数据

    if not text.strip():
        raise ValueError("输⼊⽂本不能为空")

    API_URL = base_url+"sync_run_app_workflow"

    HEADERS = {

        "Content-Type": "application/json",

        "Apikey": API_KEY

    }

    BASE_DATA = {

        "UserID": USER_ID,

        "InputData": json.dumps({"input": text})

    }

    result = make_request(API_URL, HEADERS, BASE_DATA, max_retries)

    if result and 'runId' in result:

        return result['runId']

    return None

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

57/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "status": "success",

    "nodes": {

        "ctbe233ml3fgfs3u2skg": {
            "input": "{\"dd\":\"你好\"}",
            "output": "{\"dd\":\"你好\"}",

            "status": "success",

            "message": "",

            "costMs": 3,

            "costToken": 0,

            "nodeType": "start"

        },

        "ctbe233ml3fgfs3u2sl0": {
            "input": "{\"output\":\"你好\"}",
            "output": "{\"output\":\"你好\"}",

            "status": "success",

            "message": "",

            "costMs": 8,

            "costToken": 0,

            "nodeType": "end"

        }

    },

    "output": "this is output content",

    "steps": null,

    "costMs": 16

}

返回示

例

查询测试运⾏⼯作流运⾏进展(异步)

接⼝说明：应⽤类型为流程编排型时，查询测试运⾏⼯作流运⾏进展(异步)。

请求 header 说明：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

58/104

2026/1/30 22:24

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

智能体接⼜⽂档 - HiAgent Document

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. RunID：运⾏ ID； Post /query_run_app_process 请求 (app.QueryRunAppProcessRequest):

参数

类型

是否必填

参数作⽤域

说明

RunID

string

true

Request body(json)

⼯作流运⾏任务ID

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (workflow.RuntimeFlowRunResp):

类型

string

string

是否必填

说明

false

⼯作流运⾏任务ID

false

运⾏状态

map[string, [workflow.Node](/api/agent-api-call/agent-interface-documentation#workflownode)]

false

节点信息

参数

runId

status

nodes

steps

code

message

costMs

output

lastInterruptedNodeId

list[string]

i32

string

i64

string

string

checkpointExpireTimestamp

i64

msg

string

false

已运⾏的节点

false

code

false

运⾏信息

false

运⾏花费时间, ms

false

最终运⾏结果

false

中断的节点ID

false

中断过期时间

false

中断的提问信息

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

59/104

2026/1/30 22:24

costToken

i64

Postman

智能体接⼜⽂档 - HiAgent Document

false

总token消耗

python代码

轮询结果，特别鸣谢

def get_process(run_id, max_retries=10):

    query_y_run_app_process_url = base_url+"query_run_app_process"

    data = {

        "UserID": USER_ID,

        "RunID": run_id

    }

    headers = {"Content-Type": "application/json", "Apikey": API_KEY}

curl --location '{{apiurl}}/api/proxy/api/v1/query_run_app_process' \

--header 'Apikey: cnnd******s8og' \

--header 'Content-Type: application/json' \

--data '{

    retry_count = 0

    while True:

        result = make_request(query_y_run_app_process_url, headers, data, 1)

        if result:

    "RunID": "4deecd7c453a46febfe6d84b179e2ed9",

            if result.get('status') == "success":

    "UserID": "321",

    "AppKey": "cnnd******s8og"

}'

                print(result)

                return result

            print(result)

        # 重试逻辑

        retry_count += 1

        if retry_count >= max_retries:

            print("Max retries exceeded")

            return None

        # 指数退避等待（2, 4, 8, 16...秒）
        time.sleep(min(2 ** retry_count, 30))  # 最⼤间隔30秒

请

求

示

例

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

60/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

{

    "status": "success",

    "nodes": {

        "ctbe233ml3fgfs3u2skg": {
            "input": "{\"dd\":\"你好\"}",
            "output": "{\"dd\":\"你好\"}",

            "status": "success",

            "message": "",

            "costMs": 3,

            "costToken": 0,

            "nodeType": "start"

        },

        "ctbe233ml3fgfs3u2sl0": {
            "input": "{\"output\":\"你好\"}",
            "output": "{\"output\":\"你好\"}",

            "status": "success",

            "message": "",

            "costMs": 8,

            "costToken": 0,

            "nodeType": "end"

        }

    },

    "output": "this is output content",

    "steps": null,

    "costMs": 16

}

返

回

示

例

查询⽤户 oauth2 登录信息的接⼝

接⼝说明：查询⽤户 oauth2 登录信息的接⼝。

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

61/104

2026/1/30 22:24

请求 header 说明：

智能体接⼜⽂档 - HiAgent Document

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明： Post /list_oauth2_token 请求 (common.EmptyRequest):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

响应 (plugin.ListOauth2TokenResp):

参数

类型

Total

i64

是否必填

说明

true

列表总数

Items

list[[plugin.Oauth2TokenItem](/api/agent-api-call/agent-interface-documentation#pluginoauth2tokenitem)]

true

Oauth2登录信息列表

请求示例：

curl --location '{{apiurl}}/api/proxy/api/v1/list_oauth2_token' \

--header 'Apikey: cnnd******s8og' \

--header 'Content-Type: application/json' \

--data '{

    "UserID": "321"

}'

触发事件触发器

接⼝说明：触发发布后的智能体中事件触发器执⾏⼯作。

请求 header 说明：

1. 请求 header 需要加上 Authorization=Bearer {{ WebHookBearerToken }}；WebHookBearToken 为事件触发器中配置的 bearer token.

body 参数说明：⽆固定（json）。根据具体的事件触发器中设定的请求参数。 Post /trigger/webhook?key={{WebHookKey}}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

62/104

2026/1/30 22:24

query 参数说明:

智能体接⼜⽂档 - HiAgent Document

WebHookKey: 智能体中配置的事件触发器分配的唯⼀标识。 请求 :

参数

类型

是否必填

参数作⽤域

说明

Authorization

string

是

Request header

事件触发器 webhook web token, 创建智能体事件触发器时获取。

Authorization=Bearer {{ WebHookBearerToken }}

⽆固定

object

否

Request body(json)

**根据具体的事件触发器中设定的请求参数

响应:

参数

类型

是否必填

说明

runID

string

false

触发器运⾏记录ID，调⽤ 「查询触发器运⾏记录」接⼝时使⽤。

请求示例：

curl --location '{{apiurl}}/api/proxy/api/v1/trigger/webhook?key={{WebHookKey}}' \

--header 'Authorization: Bearer {{WebHookBearerToken}}' \

--header 'Content-Type: application/json' \

--data '{

    "a": "hnf"

}'

响应：

{

    "runID": "xxxxxxxxxxxxxxxx"

}

继续对话

接⼝说明：对话过程⽤，⻚⾯关了，再次打开⻚⾯，如该对话还没结束，可以继续⽤这个接⼝获取流式对话数据。

请求 header 说明：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

63/104

2026/1/30 22:24

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MessageID：需要继续对话的消息 ID；

3. RespDataStandard： 是否标准输出;

智能体接⼜⽂档 - HiAgent Document

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /chat_continue 请求 (app.ChatContinueRequest):

参数

类型

是否必

填

参数作⽤域

说明

MessageID

string

false

RespDataStandard

bool

false

Request

body(json)

Request

body(json)

请求示例：

[消息ID](/api/agent-api-call/agent-interface-documentation#对话类聊天v2推荐使⽤),传消息ID不能同时传询

问ID

是否标准输出, 兼容⾮标准 sse 输出，建议打开

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/chat_continue' \

--header 'Apikey: d1dn******t020' \

--header 'Content-Type: application/json' \

--data-raw '{

    "MessageID": "01JYJKP7JHK25F2VT88480J8BF",

    "RespDataStandard": true,

    "UserID": "321"

}'

响应 (app.MessageStreamResponse):

参数

类型

是否必填

说明

Data

string

false

EventStream(data: json)

响应示例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

64/104

2026/1/30 22:24

event:text

智能体接⼜⽂档 - HiAgent Document

data:{"event":"message_start","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answer":"",

event:text

data:{"event":"message_output_start","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answ

event:text
data:{"event":"message","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answer":"你好呀！请

event:text

data:{"event":"message_output_end","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answer

event:text

data:{"event":"message_cost","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answer":"","

event:text

data:{"event":"message_end","task_id":"01JYJKP7JHK25F2VT88480J8BF","id":"01JYJKP7JHK25F2VT88480J8BF","conversation_id":"01JYJKP7DQE0VJAQE3XBGAAS8B","answer":"","c

获取⻓期记忆列表

接⼝说明：获取⻓期记忆列表

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. ListOpt：分⻚信息；

3. Filter： 列表过滤条件;

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /list_long_memory 请求 (app.ListLongMemoryOpenRequest):

参数

类型

是否必填

参数作⽤域

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

65/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

ListOpt

common.ListOption

false

Request body(json)

分⻚配置

Filter

app.ListLongMemoryFilter

false

Request body(json)

筛选条件

请求示例：

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/list_long_memory' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

    "ListOpt": {

        "Sort": [

            {

                "SortField": "created_at",

                "SortOrder": "desc"

            }

        ],

        "PageNumber": 1,

        "PageSize": 10

    },

    "Filter": {

        "StartTime": "2024-06-25T00:00:00Z",

        "EndTime": "2025-06-26T00:00:00Z",
        "Keyword": "喜欢"

    },

    "UserID": "321"

}'

响应 (app.ListLongMemoryResponse):

参数

类型

是否必填

说明

Items

list

false

记忆列表

⻓期记忆在 item 中获取

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

66/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

Total

int

false

总数

BaseResp

base.BaseResp

false

基础相应信息

更新⻓期记忆

接⼝说明：更新⻓期记忆。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MemoryID：⻓期记忆 ID；

3. Memory： ⻓期记忆内容;

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /update_long_memory 请求 (app.UpdateLongMemoryOpenRequest):

参数

类型

是否必填

参数作⽤域

说明

MemoryID

string

true

Request body(json) 记忆ID

Memory

string

true

Request body(json)

记忆内容

请求示例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

67/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/update_long_memory' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

   "AppKey": "d1dr******u7o0",

   "MemoryID": "d1dsihvclq3pv8acs5sg",
   "Memory": "我家在北京、我喜欢运动、我会打⽹球、我毕业于清华⼤学",

   "UserID": "321"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

删除⻓期记忆

接⼝说明：删除⻓期记忆。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. MemoryIDs：⻓期记忆 ID 列表；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /delete_long_memory 请求 (app.DeleteLongMemoryOpenRequest):

参数

类型

是否必填

参数作⽤域

说明

MemoryIDs

list

true

Request body(json) 记忆ID列表

请求示例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

68/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/delete_long_memory' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey": "d1dr******u7o0",

    "MemoryIDs": [

        "d1dsihvclq3pv8acs5sg",

        "d1dsi9nclq3pv8acs5r0"

    ],

    "UserID": "321"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

清除⻓期记忆

接⼝说明：删除⻓期记忆。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /clear_long_memory 请求 (app.ClearLongMemoryOpenRequest):

参数

类型

是否必填

参数作⽤域

说明

请求示例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

69/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/clear_long_memory' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey": "d1dr******u7o0",

    "UserID": "321"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

异步恢复⼯作流运⾏

接⼝说明：异步恢复⼯作流执⾏, ⽤于信息收集节点的回调接⼝。恢复启动后⽴⻢返回当前节点状态，异步更新执⾏流程到⼯作流执⾏记录中去。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. RunId: ⼯作流执⾏ ID, 标识⼯作流⼀次执⾏操作；

2. UserType：⽤户类型，⽤户类型（只有租户管理员鉴权模式下，该字段有效，⽀持 App 和 IAM，不传则默认应⽤⾃定义⽤户 App）

3. Input：输⼊信息 json encode 信息收集回调使⽤ {"query": "恢复内容"}

4. Debug：是否⾮ debug 模式，建议传 true（⾮ debug 模式下只会返回失败的节点信息，速度更快）；如果传 false，会返回全量的节点信息

5. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /async_resume_app_workflow 请求 (openapi.ResumeAppWorkflowRequest):

参数

类型

RunId

string

是否必

填

true

参数作⽤域

说明

Request

body(json)

⼯作流执⾏ ID, 标识⼯作流⼀次执⾏操作

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

70/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

[common.UserType](/api/agent-api-call/agent-interface-

UserType

documentation#commonusertype)

Input

string

Debug

bool

false

true

Request

⽤户类型，⽤户类型（只有租户管理员鉴权模式下，该字段有效，⽀

body(json)

持App和IAM，不传则默认应⽤⾃定义⽤户App）

Request

body(json)

输⼊信息 json encode 信息收集回调使⽤ {"query": "恢复内容"}

false

Request

是否⾮debug模式，建议传true（⾮debug模式下只会返回失败的节

body(json)

点信息，速度更快）；如果传false，会返回全量的节点信息

UserID

string

true

Request

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤

body(json)

步骤以对话类聊天为例)

请求示例：

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/async_resume_app_workflow' \

--header 'Apikey: d1h1******mnqg' \

--header 'Accept-Charset: application/json' \

--header 'Content-Type: application/json' \

--data-raw '{

    "RunId": "031b75bf8c804254b312e5358a5ed080",

    "UserType": "App",
    "Input": "{\"query\": \"我叫⼩明\"}",

    "Debug": true,

    "UserID": "321"

}'

响应 (workflow.RuntimeFlowRunResp):

参数

runId

status

nodes

类型

string

string

是否必填

说明

false

⼯作流运⾏任务ID

false

运⾏状态

map[string, [workflow.Node](/api/agent-api-call/agent-interface-documentation#workflownode)]

false

节点信息

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

71/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

steps

code

message

costMs

output

lastInterruptedNodeId

list[string]

i32

string

i64

string

string

checkpointExpireTimestamp

i64

string

i64

msg

costToken

置顶会话

接⼝说明：置顶会话。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

false

已运⾏的节点

false

code

false

运⾏信息

false

运⾏花费时间, ms

false

最终运⾏结果

false

中断的节点ID

false

中断过期时间

false

中断的提问信息

false

总token消耗

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /set_conversation_top 请求 (app.SetConversationTopRequest):

参数

AppKey

UserID

类型

是否必填

参数作⽤域

说明

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

AppConversationID

string

true

Request body(json)

App 侧会话 ID

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

72/104

2026/1/30 22:24

请求示例：

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/set_conversation_top' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey": "d1dr******u7o0",

    "UserID": "321",

    "AppConversationID": "d1h3fn8lara1ne0b3h60"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

取消会话置顶

接⼝说明：取消置顶会话。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /cancel_conversation_top 请求 (app.CancelConversationTopRequest):

参数

AppKey

UserID

类型

是否必填

参数作⽤域

说明

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

AppConversationID

string

true

Request body(json)

App 侧会话 ID

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

73/104

2026/1/30 22:24

请求示例：

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/cancel_conversation_top' \

--header 'Apikey: d1dr******u7o0' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey": "d1dr******u7o0",

    "UserID": "321",

    "AppConversationID": "d1h3fn8lara1ne0b3h60"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

查询智能体技能⼯具异步任务

接⼝说明：查询智能体中技能⼯具（⼯作流，插件等。⽬前仅⽀持⼯作流）在对话⼯程中发起的异步任务。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. AppConversationID：会话 ID，由 CreateConversation 接⼝⽣成；

3. TaskIDs：任务 ID 列表。任务 ID ：对话接⼝返回的 data（sse） 数据中，event=Interrupted && interrupted_type=async_task 的 task_id。

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /query_skill_async_task 请求 (app.QueryAppSkillAsyncTaskOpenRequest):

参数

类型

是否必

填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

74/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

UserID

string

true

AppConversationID

string

true

Request

body(json)

Request

body(json)

TaskIDs

list

true

Request

body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

App 侧会话 ID

任务 ID 列表。任务 ID ：对话接⼝返回的 data（sse） 事件数据中，event=Interrupted &&

interrupted_type=async_task 的事件的 task_id。

当产⽣该事件和该类型的事件任务时，通过 task_id 查询异步任务状态。

请求示例：

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/query_skill_async_task' \

--header 'Apikey: d1h4******n160' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey":"d1h4******n160",

    "AppConversationID": "d1h4s8glara1ne0b3hf0",

    "TaskIDs":["01JZ002Q40JHZ698JBGYEPHNEW"],

    "UserID":"321"

}'

响应 (app.QueryAppSkillAsyncTaskResponse):

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

75/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

参数

类型

是否必填

说明

Infos

list

false

⼯具异步任务信息

同步恢复⼯作流执⾏

接⼝说明：同步恢复⼯作流执⾏, ⽤于信息收集节点的回调接⼝。同步等待⼯作流执⾏完成。分两种⽅式返回，流式和⾮流式。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. RunId: ⼯作流执⾏ ID, 标识⼯作流⼀次执⾏操作；

2. UserType：⽤户类型，⽤户类型（只有租户管理员鉴权模式下，该字段有效，⽀持 App 和 IAM，不传则默认应⽤⾃定义⽤户 App）

3. Input：输⼊信息 json encode 信息收集回调使⽤ {"query": "恢复内容"}

4. Debug：是否⾮ debug 模式，建议传 true（⾮ debug 模式下只会返回失败的节点信息，速度更快）；如果传 false，会返回全量的节点信息

5. IsStream：是否流式输出，默认不⽀持。需要流式输出需⼿动设置参数。

6. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /sync_resume_app_workflow 请求 (openapi.ResumeAppWorkflowRequest):

参数

类型

RunId

string

[common.UserType](/api/agent-api-call/agent-interface-

UserType

documentation#commonusertype)

Input

string

Debug

bool

是否必

填

true

false

true

false

参数作⽤域

说明

Request

body(json)

⼯作流执⾏ ID, 标识⼯作流⼀次执⾏操作

Request

⽤户类型，⽤户类型（只有租户管理员鉴权模式下，该字段有效，⽀

body(json)

持App和IAM，不传则默认应⽤⾃定义⽤户App）

Request

body(json)

输⼊信息 json encode 信息收集回调使⽤ {"query": "恢复内容"}

Request

是否⾮debug模式，建议传true（⾮debug模式下只会返回失败的节

body(json)

点信息，速度更快）；如果传false，会返回全量的节点信息

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

76/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

IsStream

bool

UserID

string

请求示例：

false

true

Request

body(json)

是否流式输出，默认不⽀持。需要流式输出需⼿动设置参数。

Request

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调

body(json)

⽤步骤以对话类聊天为例)

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

77/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

78/104

2026/1/30 22:24

// ⾮流式请求：

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/sync_resume_app_workflow' \

--header 'Apikey: d1h1******mnqg' \

--header 'Accept-Charset: application/json' \

--header 'Content-Type: application/json' \

--data-raw '{

    "RunId": "01K2BRPVVPN37T04Y2H1HE5M7M",

    "UserType": "App",
    "Input": "{\"query\":\"歌⼿\"}",

    "Debug": true,

    "UserID": "321"

}'

// ⾮流式响应:

{

    "runId": "01K2BRPVVPN37T04Y2H1HE5M7M",

    "status": "success",

    "nodes": {

        "d2cmvhq1212evmc5srk0": {
            "input": "{\"input\":\"周杰伦\"}",
            "output": "{\"input\":\"周杰伦\"}",

            "status": "success",

            "message": "",

            "costMs": 2,

            "costToken": 0,

            "nodeType": "start"

        },

        "d2cmvhq1212evmc5srkg": {
            "input": "{\"output\":\"歌⼿\"}",
            "output": "{\"output\":\"歌⼿\"}",

            "status": "success",

            "message": "",

            "costMs": 2,

            "costToken": 0,

            "nodeType": "end"

        },

        "d2cmviq1212evmc5srlg": {
            "input": "{\"query\":\"周杰伦\"}",
            "output": "{\"USER_RESPONSE\":\"歌⼿\",\"role\":\"歌⼿\"}",

            "status": "success",

"message": ""

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

79/104

智能体接⼜⽂档 - HiAgent Document

2026/1/30 22:24

             message :

,

            "costMs": 1621,

            "costToken": 240,

            "nodeType": "information_gathering"

        }

    },

    "steps": [

        "d2cmvhq1212evmc5srk0",

        "d2cmviq1212evmc5srlg",

        "d2cmvhq1212evmc5srkg"

    ],

    "costMs": 1634,
    "output": "{\"output\":\"歌⼿\"}",

    "checkpointExpireTimestamp": 1754975554938,

    "costToken": 240

}

// 流式请求

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/sync_resume_app_workflow' \

--header 'Apikey: d1h1******mnqg' \

--header 'Accept-Charset: application/json' \

--header 'Content-Type: application/json' \

--data-raw '{

    "RunId": "01K2BRSD8BAF92582PDD7M7W6D",

    "UserType": "App",
    "Input": "{\"query\":\"歌⼿\"}",

    "Debug": true,

    "UserID": "321",

    "IsStream": true

}'

// 流式响应:

event:text

data:{"event": "flow_start", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "run_id": "01K2BRSD8BAF92582PDD7M7W6D"}

event:text

data:{"event": "message_output_start", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "id": "01K2BRSD8BAF92582PDD7M7W6D", "think_message_id": null, "run_id": "01K2BRS

event:text
data:{"event": "message", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "id": "01K2BRSD8BAF92582PDD7M7W6D", "answer": "{\"output\": \"歌⼿\"}", "created_at": 1754889

event:text

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

80/104

2026/1/30 22:24

event:text

智能体接⼜⽂档 - HiAgent Document

data:{"event": "message_output_end", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "id": "01K2BRSD8BAF92582PDD7M7W6D", "think_message_id": null, "run_id": "01K2BRSD8

event:text

data:{"event": "flow_cost", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "run_id": "01K2BRSD8BAF92582PDD7M7W6D", "cost_tokens": 240, "latency": 1194}

event:text

data:{"event": "flow_end", "task_id": "01K2BRSD8BAF92582PDD7M7W6D", "run_id": "01K2BRSD8BAF92582PDD7M7W6D"}

响应 (workflow.RuntimeFlowRunResp):

类型

string

string

是否必填

说明

false

⼯作流运⾏任务ID

false

运⾏状态

map[string, [workflow.Node](/api/agent-api-call/agent-interface-documentation#workflownode)]

false

节点信息

参数

runId

status

nodes

steps

code

message

costMs

output

lastInterruptedNodeId

list[string]

i32

string

i64

string

string

checkpointExpireTimestamp

i64

msg

costToken

string

i64

获取智能体⽤户环境变量

接⼝说明：查看 chatflow ⽤户变量的, ⽬前仅针对对话流型智能体⽣效。

false

已运⾏的节点

false

code

false

运⾏信息

false

运⾏花费时间, ms

false

最终运⾏结果

false

中断的节点ID

false

中断过期时间

false

中断的提问信息

false

总token消耗

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

81/104

2026/1/30 22:24

请求 header 说明：

智能体接⼜⽂档 - HiAgent Document

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. ConversationID：会话 ID，runtime 会话 ID；

3. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /get_app_user_variables 请求 (openapi.GetUserVariablesReq):

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

ConversationID

string

true

Request body(json)

runtime 侧会话 ID

请求示例：

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/get_app_user_variables' \

--header 'Apikey: d1h4******n160' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey":"d1h4******n160",

    "ConversationID": "01K0BXVWX8CV3HX81V2SPCRP8K",

    "UserID":"321"

}'

响应 (app.GetUserVariablesResp):

参数

类型

是否必填

说明

UserVariables

list<[app.UserVariable](/api/agent-api-call/agent-interface-documentation#appuservariable)>

false

⽤户变量

设置智能体⽤户环境变量

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

82/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

接⼝说明：设置 chatflow ⽤户变量的, ⽬前仅针对对话流型智能体⽣效。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. ConversationID：会话 ID，runtime 会话 ID；

3. UserVariables：⽤户变量列表。

4. UserID：⽤户标识，⽤于定义终端⽤户的身份； Post /set_app_user_variables 请求 (app.SetUserVariablesReq):

参数

类型

AppKey

string

UserID

string

ConversationID

string

是否必

填

false

true

true

参数作⽤域

说明

Request

header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

Request

[⽤户ID](/api/agent-api-call/agent-interface-

body(json)

documentation#调⽤步骤以对话类聊天为例)

Request

body(json)

runtime 侧会话 ID

UserVariables

list<[app.UserVariableAction](/api/agent-api-call/agent-interface-

true

Request

⽤户变量列表

documentation#appuservariableaction)>

body(json)

请求示例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

83/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

curl --location --request POST 'http://x.x.x.x:x/api/proxy/api/v1/set_app_user_variables' \

--header 'Apikey: d1h4******n160' \

--header 'Content-Type: application/json' \

--data-raw '{

    "AppKey":"d1h4******n160",

    "ConversationID": "01K0BXVWX8CV3HX81V2SPCRP8K",

    "UserVariables":[{

        "Name": "title",

        "Value": "hiagent-v2",
        "Description": "标题",

        "Default": "hiagent",

        "Scope": "Agent"

    }],

    "UserID":"321"

}'

响应 (common.EmptyResponse):

参数

类型

是否必填

说明

查询触发器运⾏记录

接⼝说明：查询智能体中技能⼯具（⼯作流，插件等。⽬前仅⽀持⼯作流）在对话⼯程中发起的异步任务。

请求 header 说明：

1. 请求 header 需要加上 Apikey={{ ApiKey }}；

body 参数说明：

1. AppKey：赋值为{{ ApiKey }}（值同 header 的 Apikey）；

2. RunIDs：执⾏记录 ID 列表。

3. UserID：⽤户标识，⽤于定义终端⽤户的身份；

4. Page: 分⻚⻚码，从 1 开始：默认 1

5. Size：每⻚ item 梳理：默认 10 Post /query_trigger_run_records 请求 (app.QueryTriggerRunRecordsAppRequest):

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

84/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

参数

类型

是否必填

参数作⽤域

说明

AppKey

string

false

Request header

应⽤key。http 请求头中设置 Apikey={{ ApiKey }}

UserID

string

true

Request body(json)

[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

RunIDs

list

false

Request body(json)

触发器执⾏记录 ID，通过「触发事件触发器」接⼝调⽤，产⽣。不传则返回整个智能体下的触发器执⾏记录。

Page

Size

i64

i64

请求示例：

false

Request body(json)

分⻚⻚码：默认 1

false

Request body(json)

每⻚item⼤⼩：默认 10

curl --location 'http://127.0.0.1:6789/api/v1/query_trigger_run_records' \

--header 'Apikey: d247******eka0' \

--header 'Content-Type: application/json' \

--header 'Cookie: app-visitor-key=xxxxxx' \

--data '{

    "UserID":"123",

    "RunIDs": ["d248vuj8mmv6gfom7q50", "d248cmrf08ss5u22rl6g", "d248acj8mmv6gfom7q30"],

    "Page": 1,

    "Size": 10

}'

响应 :

参数

类型

total

i64

是否必填

说明

true

智能体下触发器执⾏次数总量

records

list<[app.TriggerRunRecord](/api/agent-api-call/agent-interface-documentation#apptriggerrunrecord)>

结构体定义

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

85/104

2026/1/30 22:24

app.TriggerRunRecord

说明：

参数

类型

是否必填

说明

RunID

string

false

触发记录ID

Name

string

false

触发器名称

智能体接⼜⽂档 - HiAgent Document

Scene

string

false

执⾏场景：debug：调试场景，production：⽣产场景

Query

string

false

与模型对话的 query

Answer

string

false

与模型对话的 Answer

UserID

string

false

执⾏⼈ ID

Status

string

false

执⾏结果: running: 运⾏中，succeed: 成功，failed: 失败

Reason

string

false

执⾏结果原因说明

app.UserVariableAction

说明：

参数

类型

是否必填

说明

Name

string

true

变量名

Reset

bool

false

是否重置, 若为true, 则Value为默认值

Value

string

false

变量值

app.UserVariable

说明：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

86/104

是否必填

说明

false

false

false

名称

描述

⽣效范围:

枚举值：

Agent： 智能体

Conversation：会话

false

值

false

默认值

false

更新时间

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

参数

类型

Name

string

Description

string

Scope

[app.UserVariableScope](/api/agent-api-call/agent-interface-documentation#appuservariablescope)

Value

string

Default

string

UpdateTime

string

app.UserVariableScope

说明：⽤户变量⽣效范围

参数

类型

是否必填

说明

UserVariableScopeAgent

string

false

枚举值：Agent，智能体

UserVariableScopeConversation

string

false

枚举值：Conversation，会话

app.AppConversationBrief

说明:

参数

类型

是否必填

说明

AppConversationID

string

false

应⽤侧会话ID

ConversationID

string

false

runtime 会话 ID

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

87/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

ConversationName

string

false

会话名称

app.ChatMessageInfo

说明:

参数

ConversationID

QueryID

Query

类型

string

string

string

AnswerInfo

app.MessageAnswerInfo

OtherAnswers

list[app.MessageAnswerInfo]

QueryExtends

app.QueryExtendsInfo

Inputs

map[string,string]

SendByTrigger

bool

SendByAsyncWorkflow

bool

UserMessage

app.UserMessage

是否必

填

说明

false

会话ID

false

询问ID

false

询问内容

false

回答信息

false

其他回答

false

询问扩展信息

false

输⼊变量

false

是否触发器发送

false

是否是异步⼯作流发送

false

⽤户消息

InputData

list[[app.ConversationVar](/api/agent-api-call/agent-interface-

documentation#appconversationvar)]

false

变量输⼊信息（新版，旧版继续使

⽤）

app.ConversationVar

说明：会话变量

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

88/104

2026/1/30 22:24

Name

string

智能体接⼜⽂档 - HiAgent Document

false

变量名

ValueType

[node.ParameterType](/api/agent-api-call/agent-interface-documentation#nodeparametertype)

false

参数类型

FileCategory

[common.APPFileCategory](/api/agent-api-call/agent-interface-documentation#commonappfilecategory)

false

⽂件类别

JsonValue

string

false

值类型 (json encode)

common.APPFileCategory

说明：⽂件类别

参数

类型

是否必填

说明

FileCategoryDoc

string

false

枚举值：Doc，⽂档类型

FileCategoryImage

string

false

枚举值：Image，图⽚类型

FileCategoryAudio

string

false

枚举值：Audio，⾳频类型

FileCategoryVideo

string

false

枚举值：Video，视频类型

FileCategoryCompressed

string

false

枚举值：Compressed，压缩包类型

node.ParameterType

说明：参数类型

参数

类型

是否必填

说明

ParameterType_Unknown

int64

false

枚举值：-1，不确定的类型

ParameterType_String

int64

false

枚举值：0，字符串

ParameterType_Integer

int64

false

枚举值：1，整型

ParameterType_Boolean

int64

false

枚举值：2，布尔型

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

89/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

ParameterType_Number

int64

false

枚举值：3，浮点型

ParameterType_Object

int64

false

枚举值：4，对象

ParameterType_ArrayOfString

int64

false

枚举值：5，字符串数组

ParameterType_ArrayOfInteger

int64

false

枚举值：6，整型数组

ParameterType_ArrayOfBoolean

int64

false

枚举值：7，布尔型数组

ParameterType_ArrayOfNumber

int64

false

枚举值：8，浮点型数组

ParameterType_ArrayOfObject

int64

false

枚举值：9，对象数组

ParameterType_File

int64

false

枚举值：10，单⽂件类型

ParameterType_ArrayOfFile

int64

false

枚举值：11，多⽂件类型

app.UserMessage

说明：⽤户消息

参数

类型

Messages

list[[app.UserMessageItem](/api/agent-api-call/agent-interface-documentation#appusermessageitem)]

是否必填

说明

false

⽤户消息

QAInfo

[app.QAInfo](/api/agent-api-call/agent-interface-documentation#appqainfo)

false

问答对消息

app.UserMessageItem

说明：⽤户消息项

参数

类型

Type

[common.UserMessageItemType](/api/agent-api-call/agent-interface-documentation#commonusermessageitemtype)

是否必填

说明

false

⽤户消息类型

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

90/104

2026/1/30 22:24

Text

string

智能体接⼜⽂档 - HiAgent Document

false

⽂本消息

Image

[app.UserMessageFile](/api/agent-api-call/agent-interface-documentation#appusermessagefile)

false

图⽚消息

Video

[app.UserMessageFile](/api/agent-api-call/agent-interface-documentation#appusermessagefile)

false

视频消息

File

[app.UserMessageFile](/api/agent-api-call/agent-interface-documentation#appusermessagefile)

false

⽂件消息

common.UserMessageItemType

说明：⽤户消息类型

参数

类型

是否必填

说明

UserMessageItemTypeText

string

false

枚举值：text，⽂本消息

UserMessageItemTypeImage

string

false

枚举值：image，图⽚消息

UserMessageItemTypeVideo

string

false

枚举值：video，视频消息

UserMessageItemTypeFile

string

false

枚举值：file，⽂件消息

app.UserMessageFile

说明：⽤户消息⽂件

参数

类型

是否必填

说明

Name

string

false

⽂件名称

Url

string

false

⽂件链接

app.QAInfo

说明：问答对消息

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

91/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

参数

类型

是否必填

说明

DatasetID

false

string

问答库 id 信息

DocumentID

string

false

问答对 id 信息

app.MessageAnswerInfo

说明:

参数

类型

Answer

string

MessageID

string

CreatedTime

i32

TaskID

string

Like

[common.LikeType](/api/agent-api-call/agent-interface-

documentation#commonliketype)

TotalTokens

i32

Latency

double

TracingJsonStr

string

app.FileInfo

说明:

参数

类型

是否必填

说明

是否必

填

说明

false

答复内容

false

[消息ID](/api/agent-api-call/agent-interface-documentation#对话

类聊天v2推荐使⽤)

false

时间戳

false

任务ID

false

点赞

false

token消耗

false

耗时, 单位秒

false

tracing, debug相关接⼝才返回

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

92/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

Path

string

false

Name

string

false

Size

i64

false

Url

string

false

路径

名称

⼤⼩

链接

app.QueryExtendsInfo

说明:

参数

类型

是否必填

说明

Files

list[[app.FileInfo](/api/agent-api-call/agent-interface-documentation#appfileinfo)]

false

⽂件列表

app.VariableConfig

说明:

参数

Key

Name

类型

string

string

Description

string

Required

bool

是否必

填

true

true

说明

变量KEY

字段名称

false

描述

true

是否必填

VariableType

[common.VariableType](/api/agent-api-call/agent-interface-

documentation#commonvariabletype)

EnumValues

list[string]

TextMaxLength

i32

true

false

变量类型：⽂本Text 枚举Enum 段落

Paragraph

枚举值, 变量类型是Enum时必填

false

⽂本最⼤⻓度限制, 变量类型是Text时必填

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

93/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

FileValue

[common.FilesValue](/api/agent-api-call/agent-interface-documentation#commonfilesvalue)

false

⽂件类型描述

app.VoiceConfig

说明：

参数

类型

是否必填

说明

Enable

bool

false

智能体内是否启⽤⾳频播放功能

AutoPlay

bool

false

⾃动播放开关

Speaker

string

false

发⾳⼈.智能体⽂字转语⾳配置中对应的⾳⾊：

zh_female_shuangkuaisisi_moon_bigtts：爽快思思

zh_male_wennuanahu_moon_bigtts：温暖阿⻁

zh_female_linjianvhai_moon_bigtts：邻家⼥孩

zh_female_kailangjiejie_moon_bigtts：开朗姐姐

zh_male_linjiananhai_moon_bigtts：邻家男孩

zh_female_xinlingjitang_moon_bigtts：⼼灵鸡汤

zh_male_jingqiangkanye_moon_bigtts：京腔侃爷

zh_female_wanwanxiaohe_moon_bigtts：湾湾⼩何

zh_female_daimengchuanmei_moon_bigtts：呆萌川妹

zh_male_guozhoudege_moon_bigtts：⼴州德哥

zh_male_guangxiyuanzhou_moon_bigtts：⼴⻄远⾈

zh_male_yuzhouzixuan_moon_bigtts：豫州⼦轩

zh_male_aojiaobazong_moon_bigtts：傲娇霸总

zh_male_shenyeboke_moon_bigtts：深夜播客

ICL_zh_female_heainainai_tob：和蔼奶奶

base.BaseResp

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

94/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

StatusMessage

string

StatusCode

i32

false

false

Extra

map[string, string]

false

common.LikeType

说明: 枚举类型

参数

类型

是否必填

说明

Dislike

i32

false

枚举值:-1，点踩

Default

i32

false

枚举值:0，未操作

Like

i32

false

枚举值:1，点赞

common.ListOption

说明: ListOption

参数

Sort

类型

是否必填

说明

list[[common.Sorter](/api/agent-api-call/agent-interface-documentation#commonsorter)]

false

PageNumber

i32

PageSize

i32

common.Sorter

说明: Sorter

参数

类型

是否必填

说明

false

排序字段

false

⻚码

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

95/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

SortField

string

true

排序字段，填snake_case，例如操作时间就填created_at，更新时间填updated_at

SortOrder

string

false

排序顺序，默认desc，可填desc, asc

common.VariableType

说明: 变量类型

参数

类型

是否必填

说明

VariableTypeText

string

false

枚举值：Text，⽂本类型

VariableTypeParagraph

string

false

枚举值：Paragraph，段落类型

VariableTypeEnum

string

false

枚举值：Enum，枚举类型

VariableTypeFile

string

false

枚举值：File，单⽂件类型

VariableTypeFiles

string

false

枚举值：Files，多⽂件类型

workflow.DebugInputVariable

说明:

参数

类型

是否必填

说明

Name

string

true

变量名称

StringValue

string

false

string 类型的变量值，StringValue, IntValue, DoubleValue, BoolValue 四个字段只能选⼀个

IntValue

i64

false

int 类型的变量值，StringValue, IntValue, DoubleValue, BoolValue 四个字段只能选⼀个

DoubleValue

double

false

double 类型的变量值，StringValue, IntValue, DoubleValue, BoolValue 四个字段只能选⼀个

BoolValue

bool

false

bool 类型的变量值，StringValue, IntValue, DoubleValue, BoolValue 四个字段只能选⼀个

workflow.Node

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

96/104

2026/1/30 22:24

说明:

智能体接⼜⽂档 - HiAgent Document

参数

类型

input

string

output

string

status

string

message

string

costMs

i32

costToken

i32

是否必

填

说明

false

节点输⼊

false

节点输出

false

节点状态

false

节点信息

false

节点运⾏花费时间，ms

false

节点运⾏花费 token

BizCode

[common.BizCode](/api/agent-api-call/agent-interface-

documentation#commonbizcode)

false

业务码

nodeType

string

false

节点类型，⽀持 Start, End, LLM, Code, Knowledge, Condition, Tool,

Workflow 的节点类型

LoopBlock

LoopBlock

false

循环体运⾏结果

common.BizCode

说明：

参数

类型

是否必填

说明

Code

string

false

业务码

Message

string

false

描述

Data

map[string, string]

false

额外信息

workflow.LoopBlock

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

97/104

2026/1/30 22:24

说明：

参数

类型

智能体接⼜⽂档 - HiAgent Document

是否必填

说明

nodes

map[string, [workflow.Node](/api/agent-api-call/agent-interface-documentation#workflownode)]

false

节点信息

steps

list[string]

status

string

plugin.Oauth2TokenItem

说明:

参数

类型

是否必填

说明

PluginID

string

true

插件ID

APPID

string

true

应⽤ID

false

已运⾏的节点

false

循环状态

APPUserID

string

true

应⽤[⽤户ID](/api/agent-api-call/agent-interface-documentation#调⽤步骤以对话类聊天为例)

TokenExpiresAt

string

false

token 过期时间

IsTokenValid

bool

true

token 是否有效, 如果 插件认证配置更新, 未登录, token 过期 会标记失效

IsRefreshTokenValid

bool

true

refreshToken 是否有效, 如果 插件认证配置更新, 未登录, ⽆refrshToken 会标记失效

app.ListLongMemoryFilter

说明：⻓期记忆过滤条件

参数

类型

是否必填

说明

StartTime

string

false

检索⽇志开始时间，时间格式遵守timeRFC3339

EndTime

string

false

检索⽇志结束时间，时间格式遵守timeRFC3339

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

98/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

Keyword

string

false

关键词

app.LongMemoryItem

说明：⻓期记忆列表项

参数

类型

是否必填

说明

MemoryID

string

false

记忆ID

Memory

string

false

记忆内容

MemoryVectorRawDim

int

false

记忆向量原始维度

CreateTimestamp

UpdateTimestamp

int

int

false

记忆创建时间戳，单位秒

false

记忆更新时间戳，单位秒

common.UserType

说明: ⽤户类别

参数

类型

是否必填

说明

UserTypeApp

string

false

枚举值：App，应⽤⾃定义⽤户（⽬前主要是openapi访问⽤户，userID应⽤开发者⾃定义）

UserTypeIAM

string

false

枚举值：IAM，HiAgent平台⽤户（即iam⽤户，userID使⽤iam的⽤户ID）

UserTypeVisitor

string

false

枚举值：Visitor，web匿名访问⽤户（userID服务端⾃动⽣成写到浏览器cookie）

UserTypeLark

string

false

枚举值：Lark，lark⽤户（userID使⽤lark的⽤户openID）

UserTypeWechat

string

false

枚举值：Wechat，wechat⽤户（userID使⽤wechat的⽤户openID）

app.AppSkillAsyncTaskInfo

说明：智能体技能⼯具异步任务信息

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

99/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

参数

TaskID

Status

类型

string

是否必填

说明

false

应⽤技能异步任务 ID

common.AppSkillAsyncTaskStatus

false

应⽤技能异步任务状态，PROCESSING: 运⾏中，SUCCEED: 成功，FAILED: 失败, INVALID: ⽆效

OriginMessageID

string

false

源消息ID，应⽤技能开始异步技能时，会将消息ID作为源消息ID

Reason

string

false

报错信息

MessageID

string

false

当前消息 ID。进⾏中情况下不⼀定有值。异步任务往往会单独进⾏对话，会产⽣另外⼀个对话记录。

common.AppSkillAsyncTaskStatus

说明: ⽤户类别

参数

类型

是否必填

说明

AppSkillAsyncTaskStatusProcessing

string

false

枚举值：PROCESSING，应⽤技能异步任务状态: 处理中

AppSkillAsyncTaskStatusSucceed

string

false

枚举值：SUCCEED，应⽤技能异步任务状态: 成功

AppSkillAsyncTaskStatusFailed

string

false

枚举值：FAILED，应⽤技能异步任务状态: 失败

AppSkillAsyncTaskStatusInvalid

string

false

枚举值：INVALID，应⽤技能异步任务状态: ⽆效。⽆效的 taskID.

app.FeedbackInfo

说明：反馈详情

参数

类型

是否必填

说明

ProblemCategories

list[string]

false

问题类型(系统提供)：

1.没有帮助

2.知识过时

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

100/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

3.问题理解错误

4.事实错误

5.回答不准确

6.内容有害/不健康

7.前后回复不⼀致

ProblemDetail

string

false

问题详情

app.FeedbackConfig

说明：反馈配置

参数

类型

是否必填

说明

问题类型(系统提供)：

1.没有帮助

2.知识过时

3.问题理解错误

4.事实错误

5.回答不准确

6.内容有害/不健康

7.前后回复不⼀致

ProblemCategoryList

list[string]

false

app.ISpeechInteractionConfig

说明：语⾳互动配置

参数

类型

是否必填

说明

VoiceConfig

[app.SpeechVoiceConfig](/api/agent-api-call/agent-interface-documentation#appspeechvoiceconfig)

false

⾳⾊配置

AsrConfig

[app.SpeechAsrConfig](/api/agent-api-call/agent-interface-documentation#appspeechasrconfig)

false

语⾳转⽂字配置

DialogConfig

[app.SpeechDialogConfig](/api/agent-api-call/agent-interface-documentation#appspeechdialogconfig)

false

语⾳通话配置

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

101/104

2026/1/30 22:24

app.SpeechVoiceConfig

说明：⾳⾊配置

智能体接⼜⽂档 - HiAgent Document

参数

类型

是否必填

说明

Enable

bool

false

智能体内是否启⽤⾳频播放功能

AutoPlay

bool

false

⾃动播放开关

Speaker

string

false

发⾳⼈

app.SpeechAsrConfig

说明：语⾳转⽂字配置

参数

类型

是否必填

说明

Enable

bool

false

语⾳转⽂字开关

IsTransTextSend

bool

false

设为语⾳转⽂字发送

app.SpeechDialogConfig

说明：语⾳通话配置

参数

Enable

类型

是否必填

说明

bool

false

语⾳通话开关

IsDefaultInteraction

bool

false

是否开启默认语⾳通话交互⽅式

app.UploadConfig

说明：上传配置

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

102/104

2026/1/30 22:24

参数

Enable

类型

是否必填

说明

bool

false

上传⽂件开关

智能体接⼜⽂档 - HiAgent Document

UploadDocumentAllowed

bool

false

⽂件格式（⽂档）是否允许上传

UploadImageAllowed

bool

false

⽂件格式（图⽚）是否允许上传

UploadAudioAllowed

bool

false

⽂件格式（⾳频）是否允许上传

UploadVideoAllowed

bool

false

⽂件格式（视频）是否允许上传

UploadCompressedAllowed

bool

false

⽂件格式（压缩包）是否允许上传

app.ThoughtLanguageConfig

说明：思考语⾔配置

参数

类型

是否必填

说明

Language

[common.ThoughtLanguageCode](/api/agent-api-call/agent-interface-documentation#commonthoughtlanguagecode)

false

语⾔

common.ThoughtLanguageCode

说明：思考语⾔选项类型

参数

类型

是否必填

说明

ThoughtLanguageCodeEmpty

string

false

枚举值：, 空字符串，不配置

ThoughtLanguageCodeAuto

string

false

枚举值：auto, ⾃动模式，根据⽤户聊天环境的语⾔来判定

ThoughtLanguageCodeEn

string

false

枚举值：en，英语

ThoughtLanguageCodeZhHans

string

false

枚举值：zh，简体中⽂

ThoughtLanguageCodeZhHant

string

false

枚举值：zh-Hant, 繁体中⽂

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

103/104

2026/1/30 22:24

智能体接⼜⽂档 - HiAgent Document

ThoughtLanguageCodeJa

string

false

枚举值：ja，⽇语

common.FilesValue

参数

类型

是否必填

说明

FileCategories

list[[common.APPFileCategory](/api/agent-api-call/agent-interface-documentation#commonappfilecategory)]

false

⽂件类型描述

FileSchema

[common.File](/api/agent-api-call/agent-interface-documentation#commonfile)

false

⽂件结构scheam

common.File

参数

类型

是否必填

说明

Name

string

false

⽂件名称

Url

string

false

⽂件链接

下⼀⻚

上传⽂件服务

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/agent-interface-documentation

104/104

