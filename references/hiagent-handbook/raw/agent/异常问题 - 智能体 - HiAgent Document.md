---
title: "异常问题 - 智能体"
summary: "HiAgent 产品文档"
tags: ["HiAgent", "general"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

智能体 - HiAgent Document
智能体
多 Agent 流程编排中搜不到其他团队空间的智能体
问题描述 多 Agent 流程编排中搜不到其他团队空间的智能体。 解决⽅案 ⽬前多 Agent 的流程编排模式只能搜到当前团队空间下的智能体，如果需要使⽤其他团队空间下的智能体，需

要从其他空间进⾏ Agent 复制。 HiAgent v1.3.0 及之前的版本暂不⽀持直接复制 Agent 到其他团队空间的功能，可以考虑⼿动拷⻉智能体和⼯作流或其他解决⽅案来处理当前的问

题。

智能体⽆法读取上传的⽂档内容

问题描述 智能体⽆法读取上传的⽂档内容。

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/agent

1/5

2026/1/30 22:34

智能体 - HiAgent Document

问题分析 智能体对话框⽀持上传⽂件，但是必须选择⼯具处理⽂件，⽆法直接获取⽂件内容。 解决⽅案 如果需要获取⽂件内容，建议添加Browser 插件。

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/agent

2/5

2026/1/30 22:34

智能体 - HiAgent Document

智能体回答报错：“agent 执⾏出错，可能是因为⼯具未授权、⼊参错误或者⽹络异常”

问题描述 智能体回答报错：“agent 执⾏出错，可能是因为⼯具未授权、⼊参错误或者⽹络异常。错误信息： Exceeded LLM tokens limit, stopped....”。

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/agent

3/5

2026/1/30 22:34

智能体 - HiAgent Document

问题分析 出现该异常的原因是输⼊的内容量过多，从⽽超出了模型的 token 上下⽂限制。 解决⽅案 可以在平台管理 > 模型管理中找到对应的模型，查看该模型的 context_tokens 设

置值：

若当前设置的 context_tokens 值未达到模型实际的上下⽂ token 限制，可以将其调整为模型实际的上下⽂ token 限制数值。

如果当前设置已经是模型实际的上下⽂ token 限制，推荐选⽤上下⽂ token 限制更⼤的模型来满⾜需求。

⽂档中⼼

简体中⽂

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/agent

4/5

识图提问2026/1/30 22:34

智能体 - HiAgent Document

上⼀⻚

SSO

下⼀⻚

⼯作流

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/agent

5/5

