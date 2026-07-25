# HiAgent 智能体 API 调用指南

> 来源：HiAgent 官方文档 · 更新于 2026-04-06

---

## 一、API 分类概览

HiAgent 平台提供两类 API，分别对应不同场景：

| 类型 | 用途 | 认证方式 |
|------|------|----------|
| **智能体 API** | 与已发布的智能体进行对话交互 | `Apikey` Header |
| **平台 API** | 平台级功能（用户管理、知识库、应用管理等） | 火山引擎 V4 签名 |

---

## 二、智能体 API 详解

### 2.1 认证方式

**获取方式**：发布智能体后，在智能体概览页点击 `API密钥` 获取。

**使用方式**：在 HTTP 请求 Header 中添加：

```
Apikey: <your-api-key>
```

### 2.2 调用流程（对话类聊天）

```
第一步：在智能体预览页右侧获取 API 地址和 Apikey

第二步：Header 传入 Apikey，Body 中传入 UserID

第三步：
  1. 调用 CreateConversation 获取会话 ID（AppConversationID）
  2. 调用 ChatQuery / ChatQueryV2 传入会话 ID 开始聊天
  3. （可选）调用 StopMessage 停止响应
  4. （可选）调用 QueryAgain / QueryAgainV2 重新生成
  5. （可选）调用 Feedback 对回答进行赞/踩反馈
  6. （可选）调用 GetConversationMessages 查看聊天历史
```

### 2.3 通用请求与响应规范

**请求 Header**

| 字段 | 说明 |
|------|------|
| `Apikey` | 智能体 API Key（必填） |
| `Content-Type` | `application/json` |

**请求 Body（通用必填字段）**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `UserID` | string | ✅ | 用户标识，用于定义终端用户身份，长度 1-20，由开发者定义规则，需保证应用内唯一 |
| `AppConversationID` | string | 部分接口 | 会话 ID，由 CreateConversation 生成 |
| `Query` | string | 部分接口 | 用户输入/提问内容 |

**流式响应模式**

| 值 | 说明 |
|----|------|
| `streaming` | 流式模式（推荐），基于 SSE 实现打字机输出效果 |
| `blocking` | 阻塞模式，等待执行完毕后返回完整结果 |

---

## 三、核心接口详解

### 3.1 创建会话

**接口**：`POST /api/proxy/api/v1/create_conversation`

**说明**：对话类聊天接口，需要先生成会话。后续所有聊天接口都需要传入会话 ID。

**请求示例**

```bash
curl --location '{{apiurl}}/api/proxy/api/v1/create_conversation' \
  --header 'Apikey: co6d******a137g' \
  --header 'Content-Type: application/json' \
  --data '{
    "Inputs": {
      "var": "variable"
    },
    "UserID": "321"
  }'
```

**响应示例**

```json
{
  "Conversation": {
    "AppConversationID": "ct4m7gmoc93a9ns2sngg",
    "ConversationName": "新的会话",
    "CreateTime": "",
    "LastChatTime": "",
    "EmptyConversation": false
  },
  "BaseResp": null
}
```

---

### 3.2 对话类聊天 V2（推荐）

**接口**：`POST /api/proxy/api/v1/chat_query_v2`

**说明**：与 ChatQuery 的区别是，V2 返回结构更加规范：
- 流式返回：标准的 SSE 格式（每个消息体内没有嵌套 `data` 字段）
- 非流式返回：返回完整的 JSON 消息内容

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `Query` | string | ✅ | 用户询问内容 |
| `AppConversationID` | string | ✅ | 会话 ID |
| `ResponseMode` | string | ❌ | 返回格式：`streaming`（默认）或 `blocking` |
| `UserID` | string | ✅ | 用户标识 |
| `QueryExtends` | object | ❌ | 询问扩展信息（如附件文件） |

**请求示例（流式）**

```bash
curl --location '{{apiurl}}/api/proxy/api/v1/chat_query_v2' \
  --header 'Apikey: co6d******a137g' \
  --header 'Content-Type: application/json' \
  --data '{
    "Query": "给我讲个故事",
    "AppConversationID": "co6deaa1hp0kieia13bg",
    "ResponseMode": "streaming",
    "UserID": "321"
  }'
```

**请求示例（阻塞式）**

```bash
curl --location 'http://x.x.x.x:x/api/proxy/api/v1/chat_query_v2' \
  --header 'Apikey: xxxxxx' \
  --header 'Content-Type: application/json' \
  --header 'Cookie: I18nextLngHiagent=zh; _csrf=Bhp_gNz_eVyb-Yopmwc58HiN; i18next=zh; app-visitor-key=xxxxxx' \
  --data '{
    "Query": "还可以",
    "AppConversationID": "d1scohj1khg69k9u1jt0",
    "ResponseMode": "blocking",
    "UserID": "321"
  }'
```

**响应示例（流式）**

```
event: text
data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

event: text
data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 1732530...}
```

**响应示例（阻塞式）**

```json
{
  "total_tokens": 993,
  "event": "message",
  "task_id": "01K0P6NXPHD62CXY80J3HPJCZC",
  "id": "01K0P6NXPHD62CXY80J3HPJCZC",
  "conversation_id": "01K0BXVWX8CV3HX81V2SPCRP8K",
  "answer": "有点遗憾知识库没找到相关内容。不过我很想知道你说"还可以"是在评价什么呀...",
  "created_at": 1753091868,
  "latency": 4.05,
  "input_tokens": 937,
  "output_tokens": 56,
  "start_time_first_resp": 1753091868324,
  "latency_first_resp": 4050,
  "think_messages": ["推理过程消息内容"],
  "tool_messages": ["工具消息输出内容"]
}
```

**阻塞式响应新增字段**

| 字段 | 说明 |
|------|------|
| `total_tokens` | 对话总 token 消耗（input + output） |
| `input_tokens` | 输入过程总 token 消耗 |
| `output_tokens` | 输出过程总 token 消耗 |
| `latency` | 对话总耗时（秒） |
| `latency_first_resp` | 对话首字符耗时（毫秒） |
| `start_time_first_resp` | 对话首字符出现时间戳（毫秒） |

---

### 3.3 重新生成回复 V2

**接口**：`POST /api/proxy/api/v1/query_again_v2`

**说明**：重新生成聊天结果（所有流式接口都是 SSE）。V2 版本返回结构更规范。注意：最多支持 10 次重新生成。

**请求示例**

```bash
curl --location '{{apiurl}}/api/proxy/api/v1/query_again_v2' \
  --header 'Apikey: co6d******a137g' \
  --header 'Content-Type: application/json' \
  --data '{
    "AppConversationID": "co6deaa1hp0kieia13bg",
    "MessageID": "01HTH3FGMYMSYDH8JYY3V7AGE9",
    "UserID": "321"
  }'
```

**响应示例（流式）**

```
event: text
data: {"event": "message_start", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d"}

event: text
data: {"event": "message", "task_id": "6b2f4720-a14e-413d-9783-024442a58e7d", "id": "01JDHDFNH1XMJG89SEP2F49HDV", "answer": "你", "created_at": 1732530...}
```

---

### 3.4 停止响应

**接口**：`POST /api/proxy/api/v1/stop_message`

**说明**：在流式输出过程中调用此接口，可立即停止聊天。

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `AppConversationID` | string | ✅ | 会话 ID |
| `UserID` | string | ✅ | 用户标识 |
| `TaskID` | string | ✅ | 任务 ID |

---

### 3.5 获取聊天历史

**接口**：`POST /api/proxy/api/v1/get_conversation_messages`

**说明**：获取指定会话的完整聊天历史消息列表。

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `AppConversationID` | string | ✅ | 会话 ID |
| `UserID` | string | ✅ | 用户标识 |

**请求示例**

```bash
curl --location '{{apiurl}}/api/proxy/api/v1/get_conversation_messages' \
  --header 'Apikey: co6d******a137g' \
  --header 'Content-Type: application/json' \
  --data '{
    "AppConversationID": "co6deaa1hp0kieia13bg",
    "UserID": "321"
  }'
```

---

### 3.6 获取对话列表

**接口**：`POST /api/proxy/api/v1/get_conversation_list`

**说明**：获取由 CreateConversation 生成的会话列表。

**请求示例**

```bash
curl --location '{{apiurl}}/api/proxy/api/v1/get_conversation_list' \
  --header 'Apikey: co6d******a137g' \
  --header 'Content-Type: application/json' \
  --data '{
    "UserID": "321"
  }'
```

**响应示例**

```json
{
  "ConversationList": [
    {
      "AppConversationID": "ctbat448v1t2jaap2kag",
      "ConversationName": "新的会话",
      "CreateTime": "2024-12-09 16:47:12",
      "LastChatTime": "2024-12-09 18:47:05",
      "EmptyConversation": false
    }
  ],
  "BaseResp": null
}
```

---

## 四、Python 调用示例

### 4.1 创建会话

```python
import requests
import json

base_url = "http://<host>/api/proxy/api/v1"
api_key = "<your-api-key>"

def create_conversation(user_id: str) -> str:
    """
    创建会话
    :param user_id: 用户id
    :return: 对话id
    """
    url = base_url + "/create_conversation"
    headers = {'Apikey': api_key, 'Content-Type': 'application/json'}
    data = {"UserID": user_id, "Inputs": {"var": "variable"}}

    response = requests.post(url, headers=headers, data=json.dumps(data))
    response.raise_for_status()
    result = response.json()

    if "Conversation" not in result:
        raise ValueError("API 返回的结果缺少 'Conversation' 字段")
    if "AppConversationID" not in result["Conversation"]:
        raise ValueError("API 返回的结果缺少 'AppConversationID' 字段")

    return result["Conversation"]["AppConversationID"]
```

### 4.2 流式对话（ChatQuery V2）

```python
import requests
import json

def chat_query_v2(conversation_id: str, query: str, user_id: str):
    """
    对话类聊天 V2
    :param conversation_id: 会话ID
    :param query: 用户问题
    :param user_id: 用户标识
    """
    url = base_url + "/chat_query_v2"
    headers = {'Apikey': api_key, 'Content-Type': 'application/json'}
    data = {
        "Query": query,
        "AppConversationID": conversation_id,
        "ResponseMode": "streaming",
        "UserID": user_id
    }

    response = requests.post(url, headers=headers, json=data, stream=True)
    response.raise_for_status()

    for line in response.iter_lines():
        if line:
            # 解析 SSE 数据
            text = line.decode('utf-8')
            if text.startswith('data: '):
                json_str = text[6:]  # 去掉 "data: " 前缀
                try:
                    msg = json.loads(json_str)
                    print(f"[{msg.get('event')}] {msg.get('answer', '')}", end='', flush=True)
                except json.JSONDecodeError:
                    continue
```

---

## 五、平台 API 鉴权（V4 签名）

**适用场景**：用户管理、知识库、应用管理等平台级 API。

**获取密钥**：
1. 登录 HiAgent 平台
2. 点击头像 → 账号中心 → 密钥管理
3. 获取 `AccessKey` 和 `SecretAccessKey`

**通用请求参数**

| 字段 | 位置 | 说明 |
|------|------|------|
| `Action` | Query | 请求的 Action 名称，如 `ListAppCenter` |
| `Version` | Query | 请求版本，如 `2023-08-01` |
| `Region` | Header | 固定值：`cn-north-1` |
| `AccessKey` | Header | AccessKey |
| `SecretAccessKey` | Header | SecretAccessKey |

**返回结构**

正常返回：
```json
{
  "ResponseMetadata": {
    "RequestId": "2020102017223001022507",
    "Action": "{Action}",
    "Version": "{Version}"
  },
  "Result": "..."
}
```

异常返回：
```json
{
  "ResponseMetadata": {
    "RequestId": "2020102017223001022507",
    "Action": "{Action}",
    "Version": "{Version}",
    "Error": {
      "Code": "InvalidActionOrVersion",
      "Message": "Could not find operation..."
    }
  }
}
```

**常见错误处理**

| HTTP Code | 错误类型 | 建议操作 |
|-----------|---------|---------|
| 401 | Unauthorized | 检查 API Key 或火山鉴权签名是否正确 |
| 400 | Bad Request | 检查请求体参数格式、类型和完整性 |
| 404 | Not Found | 检查请求 URL 或资源 ID 是否正确 |
| 500 | Internal Server Error | 服务器内部错误，稍后重试 |

---

## 六、API 列表速查

| 接口 | 方法 | 路径 | 说明 |
|------|------|------|------|
| `CreateConversation` | POST | `/api/proxy/api/v1/create_conversation` | 创建会话 |
| `ChatQueryV2` | POST | `/api/proxy/api/v1/chat_query_v2` | 对话类聊天（推荐） |
| `ChatQuery` | POST | `/api/proxy/api/v1/chat_query` | 对话类聊天 |
| `QueryAgainV2` | POST | `/api/proxy/api/v1/query_again_v2` | 重新生成回复（推荐） |
| `QueryAgain` | POST | `/api/proxy/api/v1/query_again` | 重新生成回复 |
| `StopMessage` | POST | `/api/proxy/api/v1/stop_message` | 停止响应 |
| `GetConversationMessages` | POST | `/api/proxy/api/v1/get_conversation_messages` | 获取聊天历史 |
| `GetConversationList` | POST | `/api/proxy/api/v1/get_conversation_list` | 获取对话列表 |
| `UpdateConversation` | POST | `/api/proxy/api/v1/update_conversation` | 更新会话 |
| `DeleteConversation` | POST | `/api/proxy/api/v1/delete_conversation` | 删除会话 |
| `Feedback` | POST | `/api/proxy/api/v1/feedback` | 回答反馈（赞/踩） |
| `GetAppConfigPreview` | POST | `/api/proxy/api/v1/get_app_config_preview` | 获取应用配置 |
| `GetSuggestedQuestions` | POST | `/api/proxy/api/v1/get_suggested_questions` | 获取提问建议 |
| `RunAppWorkflow` | POST | `/api/proxy/api/v1/run_app_workflow` | 测试运行工作流（异步） |
| `ChatContinue` | POST | `/api/proxy/api/v1/chat_continue` | 继续对话 |
