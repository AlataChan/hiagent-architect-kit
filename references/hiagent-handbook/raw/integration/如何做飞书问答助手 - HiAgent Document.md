---
title: "如何做飞书问答助手"
summary: "飞书问答助手搭建指南"
tags: ["HiAgent", "channel", "feishu"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

如何做飞书问答助⼿ - HiAgent Document
⽂档中⼼
如何做⻜书问答助⼿

发布⾄⻜书机器⼈

前提准备

创建⻜书机器⼈应⽤

创建企业⾃建应⽤（链接：https://open.feishu.cn ）

↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

1/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

配置⻜书机器⼈应⽤

发布⻜书机器⼈应⽤

创建版本-> 申请线上发布

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

2/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

在 HiAgent 平台配置⻜书机器⼈应⽤并发布

在 HiAgent 配置⻜书机器⼈应⽤

在 HiAgent 平台应⽤编排⾥，点击发布按钮，配置⻜书机器⼈

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

3/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

4/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

进⼊⻜书开放平台 -> 应⽤管理详情⻚-> 凭证与基础信息，将⻜书机器⼈应⽤的 App ID 和 App Secret 复制到上⾯输⼊框，点

↗

击确定即可。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

5/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

HiAgent 智能体发布到⻜书

智能体发布时，勾选⻜书，即可将当前应⽤编排配置发布到⻜书，发布成功后可在智能体编排⻚查看已发布渠道

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

6/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

7/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

应⽤场景

机器⼈私聊对话

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

8/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

将机器⼈加⼊⻜书群，at 机器⼈对话

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

9/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

发布⾄⻜书应⽤⼯作台

Hiagent 中发布智能体并打开 WEB

在 Hiagent 中点击“发布&集成”

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

10/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

打开 WEB 服务并调整访问控制

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

11/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

在发布与集成中打开 WEB 服务，并复制 http 地址

点击“访问控制”，选择“平台认证⽤户”以配合 SSO 进⾏⽤户 ID 统⼀

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

12/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

13/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

在⻜书⼯作台中添加并配置“⽹⻚应⽤”

https://open.larkoffice.com/app  创建⾃建应⽤

↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

14/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

添加“⽹⻚应⽤”

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

15/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

在“桌⾯端主⻚”和“移动端主⻚”中粘贴 Hiagent 中 WEB 地址

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

16/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

发布⻜书应⽤

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

17/21

2026/1/30 22:29

点击创建版本

如何做飞书问答助⼿ - HiAgent Document

填写版本号等信息后，点击确认发布

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

18/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

⻜书中试⽤应⽤效果

⻜书中找到应⽤并试⽤

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

19/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

20/21

2026/1/30 22:29

如何做飞书问答助⼿ - HiAgent Document

上⼀⻚

如何搭建 AI 图⽚⽣成应⽤

微信公众号 AI 群聊机器⼈搭建

下⼀⻚

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/create-a-feishu-q-a-assistant

21/21

