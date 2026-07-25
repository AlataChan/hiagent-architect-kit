---
title: "常见问题 - 提示词"
summary: "提示词相关常见问题解答"
tags: ["HiAgent", "prompt", "faq"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

提⽰词 - HiAgent Document
⽂档中⼼
提示词

提示词是越多越好吗？

不是。过多的提示词会浪费 token，影响⼤模型的响应速度，甚⾄会因为上下⽂过⻓导致效果变差。因此，尽量⽤迭代的思路去

不断调整提示词，避免过多⽆⽤的提示词。

提示词中的变量怎么引⽤⽐较好？

在智能体编排以及⼯作流中的⼤模型节点，都可以引⽤变量来动态的调整提示词。⼀个⽐较常⻅的错误⽤法：

根据⽂章内容{{content}}回答⽤户问题{{question}}

如果 content 的内容是

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

1/13

2026/1/30 22:33

提⽰词 - HiAgent Document

⽆论你是否有编程基础，你都可以在HiAgent平台快速搭建⼀个AI 智能体。本⽂以会议助⼿为例演⽰如何搭建应⽤。
1. 登录HiAgent
2. 在⽬标⼯作空间内，单击创建智能体
3. 输⼊智能体名称（会议助⼿），智能体类型（对话型），智能体功能介绍（记录会议内容，⽣成会 议纪要），选择⼀个智能体logo，完成智能

question 是：搭建 HiAgent 智能体 那么最终提示词就会变成⼀段读不通的⽂本

根据⽂章内容⽆论你是否有编程基础，你都可以在HiAgent平台快速搭建⼀个AI 智能体。本⽂以会议助⼿为例演⽰如何搭建应⽤。
1. 登录HiAgent
2. 在⽬标⼯作空间内，单击创建智能体
3. 输⼊智能体名称（会议助⼿），智能体类型（对话型），智能体功能介绍（记录会议内容，⽣成会 议纪要），选择⼀个智能体logo，完成智能

所以为了将⽂本在渲染后尽量保持可读性，建议的提示词写法如下:

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

2/13

2026/1/30 22:33

提⽰词 - HiAgent Document

根据⽂章内容回答⽤户问题。

⽂章内容如下：

{{content}}

以上是所有的⽂章内容。

⽤户问题如下：

{{question}}

提示词技巧

避免使⽤⼀些⽆效提示词

bad case

原因

模型并不能理解什么是幻觉。以⼈来举例，⼈会出现记忆的混乱，也可能在⼀些不擅⻓的领域做出不合

不要出现幻觉

理的判断。但是往往当事⼈并不能察觉到这些问题。对于⼤模型来说也是⼀样的，⼤模型只是回答了他

认为正确的答案。

必须正确回答

⽤户的问题。

和幻觉问题类似，⼤模型从被训练的第⼀天起，它就在学习如何正确回答⽤户的问题。所以，他只会回

答他认为正确的答案。提示词⾥要求⼤模型必须回答正确，就和要求学⽣必须考满分⼀样，是⼀个⽆效

要求。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

3/13

2026/1/30 22:33

提⽰词 - HiAgent Document

必须尽快回答

⽤户问题

⼤模型的推理资源是固定的，所以输出速度理论上也是固定的。不会因为提示词要求快，它就能变快。

良好的提示词格式

很多模型在训练期间就使⽤了⼤量的结构化的数据，⽐如 GPT 对 Markdown 的⽀持就⾮常好。使⽤良好的格式，可以让模型抓

住重点。⽐如

# ⻆⾊
这⼀段是模型的⻆⾊定义

# 功能

## 1. 功能xxx
功能 xxx 的描述

## 2. 功能 xxx
功能 xxx 的描述

# 输出

xxxxxx

提示词更清晰明确⼀些

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

4/13

2026/1/30 22:33

提⽰词 - HiAgent Document

很多⽤户针对某个场景，⼼⾥都会有⼀个预期的答案，⽐如希望模型在回答的时候，按照某种格式详细作答。所以在提示词⾥

写：回答必须清晰明确。这其实也是⼀个不那么有效的提示词，什么叫做清晰明确，这是⼀个⾮常模糊的描述。所以⼤多数情况

下模型的回答都达不到⽤户⼼中的预期。所以，提示词也应该更清晰明确⼀些，⽐如：

# 输出
按照以下的⽅式回答⽤户关于公司规章制度的问题：

1. 先说明引⽤的公司规章制度来源的⽂档标题。⽐如：该制度引⽤⾃ 《xxxxx》
2. 使⽤列表的⽅式按规章制度点来回答⽤户。⽐如：1. 该制度要求了 xxxxx 2. xxxxxx
3. 对上⾯的规章制度进⾏作⽤总结。⽐如：综上所述，xxxxx

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

5/13

2026/1/30 22:33

提⽰词 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

6/13

2026/1/30 22:33

提⽰词 - HiAgent Document

教会模型思考

相⽐于⼤模型在⽣成、总结场景的能⼒⽽⾔，其推理能⼒并不强。如果模型在调⽤⼯具时总是出现错误的决策，不妨尝试教会模

型思考如何调⽤⼯具。 ⽐如：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

7/13

2026/1/30 22:33

提⽰词 - HiAgent Document

# 技能 1
使⽤ Weather ⼯具来查询城市的天⽓

# 技能 2
使⽤ BarChart ⼯具来绘制柱状图

# 技能 3
绘制多个城市的天⽓柱状图。可以先调⽤ Weather ⼯具依次查询各个城市的天⽓，然后使⽤温度作为纵坐标，城市作为横坐标，调⽤ BarCha

提供⼀些例⼦

fewshots 在⼤模型提示词中是⼀个⾮常好⽤的技巧，通过⼀些实际的例⼦教会⼤模型怎么思考。⽐如：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

8/13

2026/1/30 22:33

提⽰词 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

9/13

2026/1/30 22:33

提⽰词 - HiAgent Document

# 下⾯是⼀些例⼦
## 例⼦1，使⽤常识回答问题：

Question: 地球上有⼏个⼤洋?
Thought: 根据历史对话和当前问题，该问题属于通识类问题，我会直接回答
Final Answer: 地球上有 4 个⼤洋

## 例⼦2，⼯具不合适：

Question: 今天天⽓怎么样?
Thought: 我需要查询天⽓，但是没有合适的⼯具，需要告知⽤户
Final Answer: 因为我没有查询天⽓的能⼒，所以⽆法回答该问题。

## 例⼦3，⼯具参数未明确：

Question: 今天的天⽓怎么样?
Thought: 天⽓⼯具需要 city 参数，但是根据历史对话和⽤户问题，都没有提及城市
Final Answer: 你要查询哪个城市的天⽓呢？

## 例⼦4，多轮⼯具调⽤

Question: xx市今天天⽓怎么样? 查询结果后发到我的邮箱 xxxx@xxx.com
Thought: 我有 weather, email ⼯具，所以可以⽤ weather ⼯具先查询天⽓，然后使⽤ email ⼯具发送邮件

Action: weather
Action Input: {"city": "xx市"}
Observation: 天⽓情况
Thought: 接下来我要将天⽓情况发送到邮箱

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

10/13

2026/1/30 22:33

g

Action: email

提⽰词 - HiAgent Document

Action Input: {"text": "xxxx"}
Observation: 发送成功
Thought: 已按照⽤户要求完成任务，可以告知⽤户了
Final Answer: 今天的天⽓xxxx，已发送到你的邮箱 xxxx@xxx.com

## 例⼦5，根据历史对话总结：

Question: 今天的天⽓怎么样?
Thought: 天⽓⼯具需要 city 参数，根据历史对话，这⾥的 city 参数是深圳市

Action: weather
Action Input: {"city": "xx市"}
Observation: 天⽓情况
Thought: 我知道深圳市今天的天⽓情况了
Final Answer: 深圳市今天的天⽓....

## 例⼦6，⼯具已授权:

Question: 查询我的收藏夹
Thoguth: 查询⽤户收藏夹需要使⽤ getCollection ⼯具，历史对话中要求⽤户授权，现在该⼯具的已授权，因此可以直接调⽤

Action: getCollection

Action Input: {"user": 1}

Observation: xxxx
Thought: 我知道收藏夹的内容了
Final Answer: 收藏夹的内容是 xxxxx

以上是所有示例。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

11/13

2026/1/30 22:33

使⽤正向引导

提⽰词 - HiAgent Document

⽤户经常在希望通过提示词来避免某种情况时，经常会⽤: xxx 情况在不要 xxxxx 的⽅式。当然这种⽅式通常也是有效的，只是

更建议⽤ xxx 情况下要 xxxx 做的⽅式来引导⼤模型做出正确的决策。 以⼯具调⽤为例，平台内置了 Browser 和 OCR 插件，如

果智能体同时有这两个插件，有的时候会出现调⽤错误的情况。⽐如使⽤ OCR 插件去解析 PDF ⽂件从⽽导致报错。有的⽤户会

使⽤下⾯的提示词：

# 要求
1. 不要⽤ OCR ⼯具解析⾮图⽚的⽂档
2. 不要⽤ Browser ⼯具解析图⽚

更推荐的提示词是

# 要求:
1. 使⽤ OCR ⼯具解析图⽚。
2. 使⽤ Browser ⼯具解析⽹⻚，PDF, Word 等⽂档

根据智能体出现的问题来迭代提示词

HiAgent 只是提供了⼀个快速搭建智能体的⽅式，但不代表搭建出来的智能体⼀定能符合预期，所以遇到问题尽量先尝试分析问

题，可以使⽤调试功能来帮助的定位问题，然后反向去调整提示词，从⽽优化智能体的效果。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

12/13

2026/1/30 22:33

提⽰词 - HiAgent Document

使⽤私域知识/词汇时，为模型提供背景知识

模型训练的数据⼤多数都来⾃于公开的互联⽹。因此很多私域的知识/词汇它是不知道的。⽐如 Meego 这个单词，在公开的互联

⽹搜索，它是⼀个操作系统的名称。但是在字节内部，Meego ⼀般都是指 Meego 项⽬管理平台。所以如果字节内部的⽤户问

Meego 相关的问题，模型就会认为是在问 Meego 这个操作系统，从⽽给出错误的答案。

上⼀⻚

数据库

下⼀⻚

模型

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/prompt

13/13

