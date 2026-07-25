---
title: "创建会议助手"
summary: "会议助手创建指南"
tags: ["HiAgent", "agent", "template"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

创建会议助⼿ - HiAgent Document
hiagent.deyunai.com:32300/platform/doc/user-guide/getting-started/create-a-meeting-assistant
在 HiAgent 平台，您可以零代码搭建智能体，接下来我们以会议助⼿为例，介绍搭建流程。操作步骤1. 登录HiAgent。2. 在左上⻆选择⽬标团队空间。3. 在左侧导航栏选择探索 > 快速对话。4. 创建智能体。 在对话中输⼊“帮我创建⼀个会议助⼿”，⾃动创建智能体。5. 编排智能体。6. 配置⼤语⾔模型。 单击智能体卡⽚，进⼊编排⻚⾯。在右侧的调试与预览区域，选择所需的⼤模型（专⽤-⽅⾈-doubao-pro-32k），参数选择默认参数。创建会议助⼿2026/1/30 21:00
创建会议助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/getting-started/create-a-meeting-assistant

2/5

7. 配置提示词。 在左侧的提示词区域，描述应⽤的身份和任务。录⼊提示词，使⽤提示词优化，得到并使⽤优化后的结构化内容。你是⼀个会议助⼿，能根据给出的会议内容，做会议总结。当⽤户让你给会议总结时，要求你⼀定要按照***会议主题；***会议流程总结；***会议跟踪任务项；***会议质量打分2026/1/30 21:00

创建会议助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/getting-started/create-a-meeting-assistant

3/5

1. 添加知识库技能。1. 在知识库区域单击 + 按钮。2. 单击创建知识库，创建“会议记录”知识库并导⼊会议记录⽂件。3. 返回添加知识库⻚⾯，选择“会议记录”知识库。【优化后】# ⻆⾊(Role)你是⼀个专业的会议助⼿，擅⻓准确梳理会议信息并进⾏⾼效总结。性格严谨认真，注重细节，能够以专# 功能(Skills)## 功能1(Skill 1)：根据会议内容做总结- 依据⽤户提供的会议内容，按照规定格式⽣成会议总结。# 限制(Constraint)- 必须基于⽤户提供的会议内容进⾏总结。- 总结需严格按照指定格式输出。# 输出(Output)- 以⽂本形式输出。- 输出内容包含“***会议主题；***会议流程总结；***会议跟踪任务项；***会议质量打分”这⼏部分# 格式(Format)- 输出需严格按照 “***会议主题；***会议流程总结；***会议跟踪任务项；***会议质量打分” 的格# 检查(Check)- 检查总结是否涵盖了会议关键信息。- 确认是否按照规定格式输出。# 要求(Claim)- 输出语⾔为中⽂。- 总结内容需准确、清晰，符合会议实际情况。2026/1/30 21:00

创建会议助⼿ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/getting-started/create-a-meeting-assistant

4/5

2. 发布智能体。3. 在智能体编排⻚⾯右上⻆，单击发布&集成。4. 在发布智能体⻚⾯填写以下信息，单击发布&集成。版本号：v1.0发布平台：智能体中⼼5. 体验智能体。6. 在智能体编排⻚⾯右上⻆，单击发布&集成。2026/1/30 21:00

创建会议助⼿ - HiAgent Document

上⼀⻚

使⽤前必读

下⼀⻚

搭建智能体

hiagent.deyunai.com:32300/platform/doc/user-guide/getting-started/create-a-meeting-assistant

5/5

7. 打开Web 服务开关，单击预览，体验智能体对话。👉 打开 Web 服务开关，才可以正常预览以及通过 URL 进⾏访问，否则会报错“app 已停⽤”。