---
title: "大语言模型体验"
summary: "大语言模型体验功能"
tags: ["HiAgent", "model", "llm"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

⼤语⾔模型体验 - HiAgent Document
hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience
在模型体验模块中，⽤户可以通过与⼤语⾔模型对话体验推理效果，快速评估模型是否满⾜业务需求。👉 试⽤体验内容均由⼈⼯智能模型⽣成，不代表平台⽴场。平台提供多个体验⼊⼝并提供通过控制台⻚⾯交互⽅式进⾏模型体验。 从模型⼴场、模型仓库选中需要的模型、版本及服务。外部模型直接选择服务。 ⽀持 1-3 个模型同时对话。⽀持对话模式，实时对话功能包括：⼤语⾔模型体验体验说明2026/1/30 22:10
⼤语⾔模型体验 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

2/7

1. 点击⻚⾯左侧的「+」，开启新⼀轮的对话。2. 对于历史对话可以进⾏标题的编辑、删除历史对话。3. 可选中历史话题查看及继续对话。对话更多功能2026/1/30 22:10

⼤语⾔模型体验 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

3/7

平台⽀持⽤户配置模型的对话参数，以实时观测调整后模型的对话效果。参数配置操作步骤如下：步骤⼀：点击模型标题侧的参数设置按钮步骤⼆：拖动或者输⼊各参数值参数设置2026/1/30 22:10

⼤语⾔模型体验 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

4/7

以下为常⻅模型的参数配置，不同模型可能存在不同的特殊参数配置项。 当前 Deepseek模型及其蒸馏模型仅⽀持配置 max_tokens 的参数配置，取值范围：0~8192参数配置项说明system prompt当选择的模型服务⽀持system prompt展示此输⼊框。输⼊system描述⽂本，⻓度限制为2000。max_tokens描述：模型可以⽣成的最⼤ token 数量，输⼊ token 和输出 token 的总⻓度还受模型的上下⽂⻓度限制。token取值范围：0~4096temperature描述：采样温度，控制了⽣成⽂本时对每个候选词的概率分布进⾏平滑的程度。token取值范围：0~12026/1/30 22:10

⼤语⾔模型体验 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

5/7

top_p描述：核采样概率阈值，模型会考虑概率质量在 top_p 内的 token 结果。token取值范围：0~1top_k选择预测值最⼤的 k 个 token 进⾏采样，0 表示不⽣效。取值范围：0~1000frequency_penalty描述：频率惩罚系数，如果值为正，会根据新 token 在⽂本中的出现频率对其进⾏惩罚，从⽽降低模型逐字重复的可能性。token取值范围：-2~2深度思考模式仅针对⽀持深度思考且⽀持深度思考开关的模型⽣效，不可⼿动配置。平台提供多模型体验对⽐功能，能够在同⼀平台上对多个模型进⾏深⼊的分析和⽐较。操作如下：步骤⼀：在已开启的对话内，点击添加模型按钮，会话中加⼊新模型。步骤⼆：可选择是否同步上下⽂；同步将⾃动将历史信息作为上下⽂。👉 同步信息仅限于最终回复内容，不⽀持同步深度思考内容。模型参数对⽐2026/1/30 22:10

⼤语⾔模型体验 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

6/7

步骤三：通过对话回复内容，系统反馈耗时、⾸ token 响应时⻓、token 速度等各类指标，清晰、直观评估同模型在性能、准确性、效率、适⽤场景等关键⽅⾯的差异和特点。2026/1/30 22:10

⼤语⾔模型体验 - HiAgent Document

上⼀⻚

模型⼴场

下⼀⻚

账号中⼼

hiagent.deyunai.com:32300/platform/doc/user-guide/model-management/model-experience/llm-experience

7/7

