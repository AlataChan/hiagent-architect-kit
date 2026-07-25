---
title: "常见问题 - 智能体"
summary: "HiAgent 产品文档"
tags: ["HiAgent", "general"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

智能体 - HiAgent Document
智能体
思维模式 ReAct、Function call、Plan And Execute 有什么区别？
⾸先这三者在 HiAgent 平台上都是为了让智能体更好的调⽤⼯具。这⾥的⼯具可以是插件/⼯作流/Auto 模式的知识库。但是在技术实现上会不⼀样。

ReAct 的主要思想就是让 Agent 分三步（⼀轮），多轮去解决问题。通过 prompt 提供给模型可⽤的⼯具，让模型按照 Thought, Action+Action

ReAct(Reason+Action)

Input, Observation 去解决问题。

1. Thought 是 LLM 思考下⼀步要解决的问题。

1. Action 是 LLM 根据 Thought 决定下⼀步要执⾏的动作，以及执⾏该动作需要的参数输⼊。其实就是调⽤⼯具或者结束整个过程。

1. Observation: 会将 Action 步骤得到的结果作为 Observation 输⼊给 LLM，让 LLM 得出下⼀步计划。

Function Call

Function Call 是模型官⽅通过 API 提供的让模型调⽤⼯具的⽅式。⼀般情况下，这些模型都是在⼯具调⽤能⼒上经过精调，所以能⼒更强更稳定。

Plan And Execute 有两部分组成：

Plan And Execute

Planer: 根据上下⽂以及⽤户问题，⽣成执⾏计划：task1, task2, task3

Executer: Planer ⽣成的⼦任务，会交给 Executer 依次执⾏。Executer 的每⼀次执⾏，都会带上上⼀个⼦任务的执⾏结果作为输⼊。这⾥的

Executer 实现可以是 ReAct 或 Function Call

这三种⽅式哪种更好？⼀般情况下，Function Call 模型会专⻔有⼯具调⽤相关能⼒的精调，所以在有⼯具调⽤的场景中会表现的更好更稳定。但是不是所有模型都提供了 Function

Call 的 API，所以可以选择 ReAct 模式来实现⼯具调⽤。 如果遇到了使⽤ ReAct 或 Function Call，并且也优化了提示词依然解决不了的复杂问题，可以尝试使⽤ Plan And

Execute。

为什么模型不听指令？

模型听从指令是⼀个很重要的能⼒

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

1/22

2026/1/30 22:31

智能体 - HiAgent Document

不同的模型遵循指令的能⼒不⼀样，不遵循指令可能是模型这⽅⾯的能⼒本身就不强。

⼤量的上下⽂会影响模型遵循指令的能⼒。提示词过多，知识库召回的内容过多，⼯具输出过多都会影响。

提示词写的不够好，模型看不懂。尝试优化下提示词

智能体如何返回⼯作流(Workflow) 的结果，不经过总结？

⼯作流的 End 节点有两种输出模式，如下图所示：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

2/22

2026/1/30 22:31

智能体 - HiAgent Document

如果希望智能体直接返回⼯作流的内容，可以选择使⽤“使⽤设定的内容直接回答”，然后在回答内容中使⽤变量引⽤的⽅式⽣成答案，这样智能体在获得⼯作流的输出后，会直接将该

输出返回给⽤户。回答内容可以如下写法：

内容如下:

{{output}}

如何在对话流的输出中展示知识库召回的图⽚？

将以下内容放⼊⼤模型节点的⽤户提示词中，其中  {{query}}  为 start 节点的⽤户问题， {{outputList}}  为上游知识库节点输出。

知识库引⽤要求：

- 如果相关的上下⽂附近包含 <img src=\"\"> 的标签, 标签⾥的 src 字段表示图⽚地址, 或者包含 markdown 格式的图⽚引⽤， 可以在回答问题的时候展示出去, 输出格式为\"![图⽚名称](图⽚
- 如果相关的上下⽂附近不包含 <img src=\"\"> 的标签或 markdown 格式的图⽚引⽤, 你回答问题时不需要展示图⽚
- 如果相关的上下⽂附近包含 markdown 表格，可以在回答问题的时候展示出去，输出格式为 markdown 表格
- 你将收到⼀组与该问题相关的检索分段，每个检索分段都以 XML 标签 <context id='x'></context> 包围，其中 x 是整数。尽量在每个句⼦末尾引⽤检索分段，来提⾼信息的准确度。 - 请使⽤参

使⽤检索词 \"{{query}}\" 查询知识库，检索出以下分段，请根据以下内容据实回答⽤户问题

{{outputList}}
以上为全部知识库检索分段内容

回答下⾯的⽤户问题:

{{query}}

HiAgent 如何接⼊⽅⾈的联⽹搜索能⼒？

⽅⾈的模型本身不⽀持联⽹能⼒，需要搭建智能体结合联⽹插件来实现。在⽅⾈中，可以创建⽅⾈应⽤实验室的零代码应⽤，使⽤联⽹内容插件实现联⽹搜索。零代码应⽤创建后，其

API 接⼝兼容 OpenAI ⽂本⽣成模型的接⼝规范，可以作为模型接⼊。 下⾯以 DeepSeek-R1 模型为例，演示构建具有联⽹搜索能⼒的模型并在 HiAgent 中接⼊：

1. 开通模型

打开“开通管理”，选择“DeepSeek-R1”，开通服务。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

3/22

2026/1/30 22:31

智能体 - HiAgent Document

打开“在线推理”，点击“创建推理接⼊点”，新建推理点。

⽂档中⼼

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

简体中⽂

4/22

识图提问2026/1/30 22:31

智能体 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

5/22

2026/1/30 22:31

智能体 - HiAgent Document

1. 配置应⽤

进⼊“应⽤实验室”，点击“创建应⽤”，依次选择“零代码”-“单聊”，创建⼀个零代码应⽤。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

6/22

2026/1/30 22:31

智能体 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

7/22

2026/1/30 22:31

智能体 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

8/22

2026/1/30 22:31

智能体 - HiAgent Document

开通联⽹服务后，打开“联⽹服务插件”，并选取“内容源”，设置引⽤条数。配置⽆误并预览通过后，点击右上⻆的“发布”按钮发布应⽤。点击“API 调⽤指南”，查看 API 调⽤指南。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

9/22

2026/1/30 22:31

智能体 - HiAgent Document

1. 配置模型

打开【平台管理】-【模型管理】⻚⾯，点击【创建模型】，打开模型配置⻚⾯。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

10/22

2026/1/30 22:31

智能体 - HiAgent Document

参考下图进⾏如下配置

基础模型：应⽤ ID，配置应⽤时获取，格式如下“bot-20250xxxxxxxxx-xxxxx”；

链接：“https://ark.cn-beijing.volces.com/api/v3 ”；

↗

密钥：API Key，配置应⽤时获取；

API 路径：“/bots/chat/completions”；

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

11/22

2026/1/30 22:31

智能体 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

12/22

2026/1/30 22:31

智能体 - HiAgent Document

参考⽂档

可通过创建⽅⾈应⽤实验室的零代码应⽤，使⽤联⽹内容应⽤可实现联⽹搜索，可参考以下⽂档：

创建应⽤地址：https://console.volcengine.com/ark/region:ark+cn-beijing/assistant

↗

操作指南：https://www.volcengine.com/docs/82379/1267885

↗

API ⽂档：https://www.volcengine.com/docs/82379/1285207

↗

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

13/22

2026/1/30 22:31

智能体 - HiAgent Document

如何让智能体输出中有关公式的内容显示计算公式的格式？

在提示词中增加（返回数学公式使⽤ latex 语法解析）的限制即可。

# 限制
-返回数学公式使⽤latex语法解析

智能体调⽤并发度是多少？

智能体调⽤并发度在默认情况下不施加限制。若有进⾏限制的需求，可点击智能体右上⻆的相关操作选项，选择【限流】来对智能体的调⽤并发度进⾏设置。

智能体编排⻚⾯对话和调试中，显示的对话 token 量计算逻辑是什么？

智能体对话和调试中的 token 数量，仅包括⽂本⽣成模型的 token（推理输⼊ ＋ 输出），不包括嵌⼊（embedding）模型和排序（Rerank）模型的 token，费⽤计算亦是如此。

多 Agents 模式下如何实现通过 Prompt 进⾏智能体的跳转？

在提示词指令中需要明确什么情况进⼊另⼀个智能体，另⼀个智能体的名字是什么（名字⽤双引号引⽤或者【】引⽤），可参考相关示例判断逻辑（如⽤户明确选择学习某⼀讲则进⼊对

应⼦智能体等）。可参考：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

14/22

2026/1/30 22:31

智能体 - HiAgent Document

智能体输出内容不完整，输出部分内容后停⽌输出

智能体回答内容出现截断的现象，⼤多是由于单次回复的  max_tokens  设置过短所致，需根据实际需求调整  max_tokens 。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

15/22

2026/1/30 22:31

智能体 - HiAgent Document

为什么已发布的智能体没有显示在智能体中⼼？

已发布的智能体并不代表已经发布到了智能体中⼼。若需要将智能体发布⾄智能体中⼼，请在发布操作时，勾选智能体中⼼选项。

通过 API 的⽅式调⽤智能体后，如何查看⽇志？

当采⽤ API ⽅式调⽤智能体时，可在智能体统计界⾯查阅相关操作⽇志及调⽤记录。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

16/22

2026/1/30 22:31

智能体 - HiAgent Document

SYS_USERNAME 和 SYS_USERID 变量如何在智能体中进⾏引⽤？

1. 在智能体交互过程中，若需调⽤ SYS_USERNAME 和 SYS_USERID 变量，可在提示词中通过双重⼤括号进⾏包裹处理，即分别表示为 {{SYS_USERNAME}} 和 {{SYS_USERID}}，

以此实现智能体对上述变量的有效引⽤。

2. 当智能体中使⽤⼯作流或插件等⼯具时，可通过点击对应⼯具标识旁的配置按钮，完成对变量的引⽤。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

17/22

2026/1/30 22:31

智能体 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

18/22

2026/1/30 22:31

智能体 - HiAgent Document

如何让智能体调⽤某个特定的知识库？

强制模式会将知识库内容匹配后再作为上下⽂给 LLM，⽆法指定指定知识库。Auto 模式会由 LLM ⾃动匹配判断是否选择知识库及匹配哪个知识库，可以根据业务需求在提示词中添

加：“直接调⽤知识库【xxx】回答问题”。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

19/22

2026/1/30 22:31

智能体 - HiAgent Document

其中，知识库也可以在提示词中输⼊“@”字符调⽤。

👉  在句中使⽤“@”技能，需要先在⽂字后输⼊⼀个空格，再输⼊“@”字符。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

20/22

2026/1/30 22:31

智能体 - HiAgent Document

如何将智能体发布到微信企业应⽤？

请参考 HiAgent 智能体发布企业微信应⽤指南。

如何将智能体发布到微信订阅号/服务号？

请参考 HiAgent 智能体发布订阅号/服务号指南。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

21/22

2026/1/30 22:31

智能体 - HiAgent Document

上⼀⻚

企业微信 AI 群聊机器⼈搭建

下⼀⻚

⼯作流

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/agent

22/22

