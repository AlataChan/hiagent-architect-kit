---
title: "如何搭建 AI 图片生成应用"
summary: "AI 图片生成应用搭建"
tags: ["HiAgent", "channel", "image-gen"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document
⽂档中⼼
如何搭建 AI 图⽚⽣成应⽤

引⾔

随着多模态模型的能⼒增强，尤其是视觉模型的发展，图像⽣成是智能体应⽤的⼀个典型场景。可以⽤⾖包的 SeeDance 系列模

型、Dall-e、Stable Diffusion 等快速开发⼀个 AI 图⽚⽣成应⽤。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

1/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

⽬标

如何使⽤ HiAgent 构建智能体

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

2/35

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

2026/1/30 22:29

Agent 的基本概念

提示词⼯程的基础知识

⼯具的使⽤

前提准备

⽂⽣图插件授权

HiAgent 提供了内置的⽂⽣图插件，使⽤的是⽕⼭引擎的图像⽣成模型能⼒。您也可以通过⾃定义插件的⽅式接⼊⾃⼰的图像⽣

成插件。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

3/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

由于插件是付费使⽤，需要点击【设置授权】操作进⾏插件授权。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

4/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

可根据授权弹窗⾥的链接获取到⽕⼭引擎的 AK/SK，次步骤需要登录⽕⼭引擎账号，按照对应的指引开通模型服务，并且获取到

API 访问密钥。https://console.volcengine.com/iam/keymanage ↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

5/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

获取 AK/SK 后粘贴到插件授权的弹窗⾥即点击【确定】即可。

TIP 在团队空间⾥插件授权后可使⽤的范围是整改空间，即⽤户在某空间对该插件授权后，在这个空间⾥搭建智能体/创建⼯作

流时如果使⽤此插件，不再需要额外的授权；

同时，HiAgent 也提过了租户维护授权的能⼒，即租户统⼀授权后，该租户下所有的空间均⽆需再次授权。租户维度授权⼊⼝：

租户管理员登录平台管理端，在插件管理菜单，找到对应的插件点击设置授权。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

6/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

空间进⾏模型授权

为了优化交互，我们需要 LLM 来将⽤户的指令具体化，也就是让 LLM 来撰写⽣成图⽚的提示词（Prompt）。⼀般来讲租户管理

员会给⽤户空间授权模型，如果某空间⽆可⽤的模型或者需要更多的模型可以联系管理员进⾏模型的授权。⽽租户的管理员可以

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

7/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

进⾏租户下更多的模型管理，包括录⼊云上的模型服务、接⼊本地部署的 LLM，HiAgent ⽀持将任意符合 OpenAI 标准的模型服

务接⼊进来使⽤。 模型接⼊后，可点击授权给对应的空间使⽤此模型。也可以对某空间批量授权可使⽤的模型。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

8/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

9/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

10/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

智能体搭建

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

11/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

返回空间内（个⼈空间/团队空间），在智能体菜单，点击创建智能体，选择对话型智能体类型，创建⼀个基础的 AI 图⽚⽣成智能

体。

TIP 什么是 Agent： Agent 是⼀种模拟⼈类⾏为和能⼒的 AI 系统，它通过⾃然语⾔处理与环境交互，能够理解输⼊信息并⽣

成相应的输出。Agent 还具有 “感知” 能⼒，可以处理和分析各种形式的数据。此外，Agent 能够调⽤和使⽤各种外部⼯具和

API 来完成任务，扩展其功能范围。这种设计使 Agent 能够更灵活地应对复杂情况，在⼀定程度上模拟⼈类的思考和⾏为模

式。 因此，很多⼈都会将 Agent 称为“智能体”。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

12/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

输⼊智能体名称和描述后，点击确定后即创建智能体，并进⼊到智能体配置⻚⾯。

模型设置 在模型设置⾥选择 LLM，以 doubao-pro-32k 为例：

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

13/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

14/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

添加插件 在编排设置--插件⾥选择 已授权的⽂⽣图插件

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

15/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

16/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

17/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

18/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

提示词设置 提示词（Prompt）是 Agent 的灵魂，直接影响到输出的效果。通常来说越具体的提示词输出的效果越好，但是过冗

⻓的提示词也会导致⼀些负⾯效果。调整提示词的⼯程，我们称之为提示词⼯程（Prompt Engineering），本次从简单的提示词

开始：

你是⼀个图⽚⽣成助⼿，能根据⽤户的提示，使⽤⼯具text2image⽣成图⽚。⽣成的图⽚链接直接按照markdown格式打开。

⽤户每次输⼊命令的时候，Agent 都会知晓这样的系统级的指令，从⽽了解要执⾏⽤户绘画的任务的时候需要调⽤⼀个叫

text2image 的⼯具，并且模型知道如果⽣成的是图⽚链接可以按照 markdown 格式进⾏渲染。 例如：画⼀个河⻢，在池塘⾥戏

⽔。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

19/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

智能体调试查看 在智能体的开发过程，在调试窗⼝可实现即时效果查看的能⼒，可结合提示词变更、智能体配置变化、模型更换

或调整模型参数的⽅式尝试不同的效果。可结合调试查看的功能进⾏整个对话链路过程查看。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

20/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

智能体发布 点击右上⻆【发布与集成】即可实现智能体的发布，可发布成⼀个 webapp 实现在线的访问，通过分享链接供别⼈

使⽤。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

21/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

22/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

FAQ

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

23/35

2026/1/30 22:29

如何指定⽣成图⽚的画⻛？

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

我们可以在⽤户输⼊的命令中加上画⻛的指令，例如：⼆次元⻛格，⼀个⼩男孩，在奔跑者追赶⽕⻋。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

24/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

但是如果我们希望⻛格默认都是⼆次元⻛格呢，那么我们加在系统提示词⾥就⾏了，因为系统提示词是每次执⾏⽤户命令都会知

晓的，优先级更⾼。

你是⼀个图⽚⽣成助⼿，能根据⽤户的提示，使⽤⼯具text2image⽣成图⽚，要求画⾯是⼆次元⻛格。⽣成的图⽚链接直接按照markdown格式

为什么⽣成的图⽚在对话框⾥⽆法渲染？

模型⽣成的内容或者链接可能不是⼀个 markdown 格式，⽽ HiAgent 的前端渲染是按照 markdown 语法识别图⽚链接并渲染

的，所以提示词⾥“⽣成的图⽚链接直接按照 markdown 格式打开。”这半句是为了实现能够渲染图⽚。 提示词：你是⼀个图⽚⽣

成助⼿，能根据⽤户的提示，使⽤⼯具 text2image ⽣成图⽚，要求画⾯是⼆次元⻛格。⽣成的图⽚链接直接按照 markdown 格

式打开。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

25/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

提示词：你是⼀个图⽚⽣成助⼿，能根据⽤户的提示，使⽤⼯具 text2image ⽣成图⽚，要求画⾯是⼆次元⻛格。⽣成的图⽚链

接直接按照 markdown 格式打开。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

26/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

如何拒绝部分⽤户的请求？

在许多业务场景中，我们需要避免输出⼀些不合理的内容，但是 LLM 很多时候⽐较 “傻”，⽤户下指令时会照做不误，即使输出

的内容是错的，这种模型为了努⼒回答⽤户⽽编造虚假内容的现象称为模型幻觉（Hallucinations），那么我们需要让模型必要的

时候拒绝⽤户的请求。此外，⽤户也可能提⼀些和业务⽆关的内容，我们也需要让 Agent 这个时候拒绝请求。我们可以使⽤

markdown 格式给不同的提示词进⾏划分，将上述教 Agent 拒绝不合理内容的提示词写到 “约束” 标题下。当然，这样的格式仅

仅是为了规范化，你可以有⾃⼰的格式。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

27/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

你是⼀个图⽚⽣成助⼿，能根据⽤户的提示，使⽤⼯具text2image⽣成图⽚，要求画⾯是⼆次元⻛格。⽣成的图⽚链接直接按照markdown格式

例如，我们尝试提问：今晚吃什么

在⼀些更正式的业务场景中，我们可以调⽤敏感词库来拒绝⽤户的请求。在添加功能 - 内容审查中添加关键词 “旅游”，当⽤户输

⼊关键词时，则 Agent 应⽤输出 “对不起，请换个问题”。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

28/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

29/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

如何实现发布的 web 服务链接不允许匿名⽤户访问？

在某些场合，我们搭建好智能体发布的 web 服务不允许发送到公⽹让任何⽤户都能使⽤，那么我们可以使⽤智能体发布 web 服

务的【访问控制】功能。 发布 web 服务后，可点击访问控制进⾏设置，选择平台认证⽤户/平台指定⽤户，⽽不要选择匿名⽤户

访问。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

30/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

31/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

32/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

这样，再次访问智能体的 web 服务链接时会重定向到登录⻚，需要登录平台后进⾏智能体对话。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

33/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

34/35

2026/1/30 22:29

如何搭建 AI 图⽚⽣成应⽤ - HiAgent Document

上⼀⻚

HiAgent 发布对接三⽅审批系统

下⼀⻚

如何做⻜书问答助⼿

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-image-generation-application

35/35

