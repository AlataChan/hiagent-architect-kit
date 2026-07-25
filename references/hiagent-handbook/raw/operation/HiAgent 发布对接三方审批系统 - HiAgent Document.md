---
title: "HiAgent 发布对接三方审批系统"
summary: "与第三方审批系统集成"
tags: ["HiAgent", "approval", "integration"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

HiAgent 发布对接三⽅审批系统 - HiAgent Document
⽂档中⼼
HiAgent 发布对接三⽅审批系统

功能概述

当智能体发布和插件发布时，HiAgent ⽀持设置为⽆需审核、平台内置审核流程、对接三⽅审核流程：

⽆需审核：发布不需要审核，发布后⽴即⽣效

平台内置审核：发布需由租户管理员审核，审核通过后⽣效

对接三⽅审核：发布对接三⽅审核流程，由三⽅审核系统负责审核，审核结果回调 HiAgent。 本⽂只说明「对接三⽅审核流

程」的操作⼿册。

适⽤场景

对于发布流程强管控的企业，需要⾃⾏审批发布流程

IMPORTANT 适⽤于 V2.0.0 及以上版本

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

1/13

2026/1/30 22:28

操作步骤

HiAgent 发布对接三⽅审批系统 - HiAgent Document

1. 以租户管理员的身份登录平台，在右上⻆的头像区域点击「审核中⼼」

2. 在审批中⼼⻚⾯点击左侧菜单的“审批设置”

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

2/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

3. 智能体发布审核设置和插件上架审核设置默认都是⽆需审核，可点击“修改配置”按钮进⼊编辑态，在审批配置选项⾥选中“对接

三⽅审核流程”

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

3/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

4. 字段及配置说明

接收审批事件地址：表示三⽅审批系统⽤于接收发起审核流程的 webhook 地址，具体协议⻅接收 HiAgent 审批事件协议

审批结果回调地址：只读，表示 HiAgent 平台⽤于接收三⽅审核系统的审批结果，具体协议⻅ HiAgent 接收审批结果协议

1. 配置完后点击“提交”按钮保存即可。

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

4/13

2026/1/30 22:28

审核协议

HiAgent 发布对接三⽅审批系统 - HiAgent Document

三⽅审批系统接收 HiAgent 审批事件协议

基本信息

HTTP URL

{{接收审批事件地址}}

HTTP METHOD

POST

HTTP Header

Content-Type:application/json; charset=utf-8

请求体

字段

类型

必填

说明

ApprovalID

TargetID

string

string

是

是

审批单ID

审批对象ID

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

5/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

TargetName

string

TargetWorkspaceID

string

是

是

审批对象名称

审批对象所属空间ID

Kind

string

是

AppPublish：智能体发布

PluginRelease：插件上架

审批类型，可选值：

CreateUser

UpdateUser

CreatedAt

UpdatedAt

ApprovedAt

Status

string

string

string

string

string

string

是

否

是

是

否

是

审批发起⼈

审批更新⼈

创建时间

审批更新时间

审批完成时间

当前审批状态，可选值：

Approved：已通过

Failed：失败

InProgress：审核中

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

6/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

Rejected：已拒绝

Revoked：已撤回

StatusMessage

string

否

状态描述

响应

字段

类型

必填

说明

DetailURL

string

否

三⽅审批系统的审批单详情⻚⾯，⽤于查看详细审批信息

测试示例

请求示例（curl 格式）

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

7/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

curl --location 'http://example.com/external_approval' \

--header 'Content-Type: application/json' \

--data '{

    "ApprovalID": "d1cgl36ihvks72sqoeog",

    "TargetID": "d1cfldocbb8c72vkialg",
    "TargetName": "示例智能体",

    "TargetWorkspaceID": "d1cflb47j5bs72tiu4a0",

    "Kind": "AppPublish",

    "CreateUser": "d160feeh98oc72raihf0",

    "UpdateUser": "d160feeh98oc72raihf0",

    "CreatedAt": "2025-07-14T14:42:21Z",

    "UpdatedAt": "2025-07-14T14:42:21Z",

    "ApprovedAt": "2025-07-14T14:42:21Z",

    "Status": "InProgress",
    "StatusMessage": "同意"

}'

成功示例

{

    "DetailURL": "http://example.com/approval_detail?approvalID=d1cgl36ihvks72sqoeog"

}

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

8/13

2026/1/30 22:28

失败示例

{

}

HiAgent 发布对接三⽅审批系统 - HiAgent Document

HiAgent 接收三⽅审批系统的审批结果回调协议

基本信息

接⼝

ApprovalExternalCallback

HTTP URL

{{审批结果回调地址}}

HTTP METHOD

POST

HTTP Header

Content-Type:application/json; charset=utf-8

请求体

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

9/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

字段

类型

必填

说明

ApprovalID

string

是

审批单ID

Status

string

是

审批单流转状态，可选值：

Approved：已通过

Failed：失败

InProgress：审核中

Rejected：已拒绝

Revoked：已撤回

StatusMessage

string

Reason

string

否

否

状态描述

审批说明

响应

字段

类型

必填

说明

ResponseMetadata

object

是

响应结构体

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

10/13

2026/1/30 22:28

HiAgent 发布对接三⽅审批系统 - HiAgent Document

object

string

string

否

否

否

错误信息，如果为空表示业务服务正常

错误码

错误描述

|_Error

|_Code

|_Message

测试示例

请求示例（curl 格式）

curl --location 'http://top-server.vke-system:8000?Action=ApprovalExternalCallback&Version=2024-12-25' \

--header 'Region: cn-north-1' \

--header 'ServiceName: iam' \

--header 'AccessKey: xxxxxx' \

--header 'SecretKey: xxxxxx' \

--header 'Content-Type: application/json' \

--data '{

    "ApprovalID": "d1ckbolfoeus72q3thj0",

    "Status": "Approved",

    "StatusMessage": "",
    "Reason": "同意"

}'

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

11/13

2026/1/30 22:28

成功示例

HiAgent 发布对接三⽅审批系统 - HiAgent Document

{

    "ResponseMetadata": {

        "RequestId": "02175247425014000000000000000000000ffff0ae9429e4ae392",

        "Action": "ApprovalExternalCallback",

        "Version": "2024-12-25",

        "Service": "iam",

        "Region": "cn-north-1",

        "Error": {}

    }

}

失败示例

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

12/13

2026/1/30 22:28

{

HiAgent 发布对接三⽅审批系统 - HiAgent Document

    "ResponseMetadata": {

        "RequestId": "02175247425014000000000000000000000ffff0ae9429e4ae392",

        "Action": "ApprovalExternalCallback",

        "Version": "2024-12-25",

        "Service": "iam",

        "Region": "cn-north-1",

        "Error": {

            "Code": "InvalidParameter.approval flow is not in progress",

            "Message": "The specified parameter approval flow is not in progress is invalid.",

            "Data": null

        }

    }

}

上⼀⻚

组织信息同步

下⼀⻚

如何搭建 AI 图⽚⽣成应⽤

hiagent.deyunai.com:32300/platform/doc/development-guide/hiagent-releases-docking-with-third-party-approval-system

13/13

