---
title: "常见问题 - 模型"
summary: "模型相关常见问题解答"
tags: ["HiAgent", "model", "faq"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

模型 - HiAgent Document
⽂档中⼼
模型

接⼊的⽅⾈ Deepseek 模型分别具有哪些特点？

模型名称

模型⼤

⼩

上下

⽂

模型介绍

DeepSeek-R1

FP8:

671GB

64k

基于MoE架构（总参数量671B，激活37B），通过⼤规模强化学习直接训练基

座模型突破推理能⼒。核⼼亮点：

纯RL训练突破：⾸个⽆需SFT预训练、通过纯强化学习实现复杂思维链推理的

开放模型。多领域SOTA：在MATH-500（97.3%）、Codeforces（2029

rating）等基准超越GPT-4，数学能⼒达当前开源模型最⾼⽔平。

DeepSeek-R1-

Distill-Qwen-32B

BF16:

70GB

通过DeepSeek-R1 660B模型的推理蒸馏技术打造；在数学推理、代码⽣成

64k

等复杂任务中表现卓越，尤其擅⻓多步推导和跨领域问题解决；多项指标超过

OpenAI o1-mini。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/model

1/2

2026/1/30 22:33

模型 - HiAgent Document

DeepSeek-R1-

Distill-Qwen-7B

BF16:

15GB

DeepSeek-V3

FP8:

671GB

64k

64k

通过DeepSeek-R1 660B模型的推理蒸馏技术打造。在数学推理、代码⽣成

等复杂任务中表现卓越，尤其擅⻓多步推导和跨领域问题解决。

总参数量671B，激活37B），在 14.8T token 上进⾏了预训练。

多领域SOTA：在MATH数学竞赛（90.2%）、Codeforces编程基准（51.6%百

分位）、SWE⼯程代码（42%通过率）等场景超越开源/闭源模型，英语知识评

估MMLU-Pro（64.4%）与中⽂测评C-Eval（90.1%）均达SOTA⽔平。

⼤模型有没有企业⼯商数据，上市公司数据？

⼤模型本身不直接提供企业⼯商数据或上市公司数据，但可以通过⼀些外部数据源或 API 来获取这些信息。例如，许多财经⽹

站、数据提供商和政府机构提供企业⼯商注册信息和上市公司财务数据。

上⼀⻚

提示词

下⼀⻚

SSO

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/model

2/2

