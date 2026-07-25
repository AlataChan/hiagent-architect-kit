---
title: "企业微信 AI 群聊机器人搭建"
summary: "企业微信机器人搭建指南"
tags: ["HiAgent", "channel", "wechat"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

企业微信 AI 群聊机器⼈搭建 - HiAgent Document
⽂档中⼼
企业微信 AI 群聊机器⼈搭建

提前准备

注册企业微信

进⼊ 企业微信官⽹  ，注册企业微信账号
↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

1/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

填写注册信息

注意，注册前完成管理员微信绑定。详细注册流程，请参考：如何注册企业微信？ ↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

2/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

3/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

创建企微应⽤

企业微信 app 扫码进⾏授权登录企微管理后台

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

4/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

登录后，⾸先我们需要创建应⽤，点击「应⽤管理」->「应⽤管理」->「创建应⽤」，创建⼀个企微应⽤

Tips: ⼀个应⽤绑定⼀个 hiagent 智能体

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

5/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

填写应⽤名称等信息完成应⽤创建 注意根据业务场景需求，指定应⽤的可⻅范围

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

6/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

设置企业⽩名单

进⼊企微应⽤详情⻚，配置企业可信⽩名单

注意，这⾥必填，这是企业微信的接⼝认证机制的重要⼀环，当我们要使⽤企业微信接⼝时，企业微信需设置接⼝访问 ip ⽩名

单。如果部署的 HiAgent 外⽹可以访问，需要提供系统出⽹ ip 列表。部署后，由系统部署⼈员统⼀提供。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

7/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

8/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

在配置过程中，若出现以下错误提示，表明 ip 并未添加⾄企业可信 IP 名单中

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

9/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

到此，准备⼯作已完毕。

发布【企业微信应⽤】

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

10/33

2026/1/30 22:29

制作智能体

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

在 hiagent 智能体编排⻚，编排好⾃⼰的智能体，点击发布

配置企业微信应⽤

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

11/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

填⼊基础信息，主要⽤来调⽤企业微信的接⼝发送消息，回复智能体回答。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

12/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

13/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

获取 企业 ID

企业微信企业 ID，企业维度唯⼀ 点击「我的企业」->「企业信息」复制 企业 ID

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

14/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

15/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

获取 AgentID

agentID 唯⼀标识⼀个企业微信应⽤，企微账号下应⽤维度唯⼀ 企业微信管理后台-> 应⽤管理-> 应⽤详情⻚-> 复制 AgentID

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

16/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

17/33

2026/1/30 22:29

获取应⽤ secret

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

1. 点击 secret 查看，点击发送 secret 到企业微信

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

18/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

1. 回到企业微信 app，会收到「企业微信团队」发送来的秘钥信息，点击查看并复制 Secret

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

19/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

20/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

21/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

企微应⽤中绑定回调配置

1. HiAgent 平台中点击下⼀步，复制接收信息的配置，到企微侧对应应⽤下进⾏配置。配置过程中请勿关闭弹窗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

22/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

23/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

字段

说明

回调信息主要⽤于 hiagent 智能体侧能安全的接收到企微对送过来的问答加密信息，并能安全的进⾏

服务器地址(URL)

解密；

Token

将URL复制填写⾄企业微信应⽤中即可

通过重新获取进⾏获取和配置绑定。

若企业侧已经绑定该配置，切勿执⾏重新获取，以免通⾏失败~

EncodingAESKey

通过重新获取进⾏获取和配置绑定。

若企业侧已经绑定该配置，切勿执⾏重新获取，以免通⾏失败~

1. 企业微信管理后台-> 应⽤管理-> 应⽤详情⻚-> 设置 API 接收配置

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

24/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

2. 从上个步骤复制出「智能体服务回调地址」、「Token」和「EncodingAESKey」,到对应企微应⽤详情中进⾏配置

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

25/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

3. 点击保存，提示成功，则表明，企业微信发送的握⼿信息顺利打到 hiagent 智能体服务，表明回调 ip 能被调⽤通

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

26/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

HiAgent 平台保存配置

企业微信应⽤配置显示已配置，设置成功后，点击智能体发布即可。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

27/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

28/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

对话验证

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

29/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

企业微信中 搜索创建的应⽤并进⾏对话

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

30/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

⼀次对话会收到⼀条「等待提示语」，和对应的⼀道多条异步推送的回答。可多次问答，但是由于异步推送的⽅案⽀持下，问题和

回答在可能会存在乱序的情况，属于正常现象。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

31/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

32/33

2026/1/30 22:29

企业微信 AI 群聊机器⼈搭建 - HiAgent Document

上⼀⻚

微信公众号 AI 群聊机器⼈搭建

下⼀⻚

智能体

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/wecom-ai-group-chat-robot-setup

33/33

