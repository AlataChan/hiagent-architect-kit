---
title: "异常问题 - 知识库"
summary: "知识库异常问题排查指南"
tags: ["HiAgent", "knowledge-base", "troubleshooting"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

知识库 - HiAgent Document
⽂档中⼼
知识库

解析状态为什么⼀直处于等待中

问题描述 如果同时上传⼤量⽂件，会造成处理队列排队严重，⻚⾯持续显示“解析等待中”。 问题分析 如果不存在并发情况，则可能是 doc, xls, ppt 等

⽼格式的⽂件，这类⽂件会在解析前调⽤格式转换服务转换成 docx, xlsx, pptx 等新格式，格式转换服务为外部组件存在不稳定挂起的情况，这时所有

这类⽂件的解析都会处于等待中，需要重启服务解决。 解决⽅案 重启服务。

编辑分段显示报错

问题描述 编辑分段显示报错。

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/knowledge-base

1/5

识图提问2026/1/30 22:34

知识库 - HiAgent Document

问题分析 当前 Markdown 编辑器对少数特殊字符( < , > , - )不兼容导致前端渲染报错，分段本身没有问题，可以切换到源码模式查看原始内容。 解决

⽅案 210 版本切换更兼容的编辑器。

调⽤数据库报错：“validation error for DatabaseToolInputSchema”

问题描述

当前测试发现 doubao-pro-32k-1215 版本在⽣成调⽤⼯具的⼊参时有概率格式出错。 解决⽅案 当前有以下⽅法可以解决：

在 prompt 中添加下⾯⼀句话，告知⼤模型⼊参的结构：

调⽤示例 {"query"： "xx"}

使⽤ Function-call 模式 ✅ （推荐）

切换 doubao-pro-32k-0828 模型

知识库上传⽂件时提示：“dataset already uploaded document xxx”

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/knowledge-base

2/5

2026/1/30 22:34

知识库 - HiAgent Document

问题描述 知识库上传⽂件时提示“dataset already uploaded document xxx”。 解决⽅案 重复报错是通过内容审查，如果内容完全⼀致会导致报错，

并不是通过相同⽂件名来审查，需要查找是否有相同⽂件内容。

知识库上传 JSON ⽂件切⽚失败，报错：“document splitting task failed: document splitting task
failed”

问题描述 知识库上传 JSON ⽂件切⽚失败，报错为”document splitting task failed: document splitting task failed“，如下图所示：

问题分析 根据报错信息推测，可能是 JSON ⽂件格式不正确。检查上传⽂件的内容后发现，虽然⽂件内容符合 JSON 格式，但它是⼀个 JSON 数组，

⽽知识库上传 JSON ⽂件时，⽂件内容必须是⼀个对象。 解决⽅案 将 JSON 数组改造为对象，在数组前后加上  {"result":  和  } ，例如

{"result":[XXXXX]} 。

知识库召回的内容有多条数据不太相关

问题描述 知识库召回的内容有多条数据与查询内容不太相关，如下图所示：

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/knowledge-base

3/5

2026/1/30 22:34

知识库 - HiAgent Document

问题分析 查看知识库的相关设置，发现召回分段数设置过⾼。知识库召回结果会按照相似度排序，排序靠前的分段相似度较⾼，排序靠后的分段相似度

较低。因此，需要适当降低召回分段数，以减少召回相似度较低的分段。 解决⽅案 适当降低召回分段数。

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/knowledge-base

4/5

2026/1/30 22:34

知识库 - HiAgent Document

知识库上传 CSV、XLS、XLSX 格式⽂件，报错：“input parameter HeaderName incompatible regexp
pattern”

问题描述 知识库上传 CSV、XLS、XLSX 格式⽂件，报错：input parameter HeaderName incompatible regexp pattern。 问题分析 根据报错信息

推测，“HeaderName” 与正则表达式模式不兼容，可能是由于表头不符合要求。知识库在上传 CSV、XLS、XLSX 格式⽂件时，表头不⽀持合并单元

格，也不允许包含特殊字符或隐藏字符。 解决⽅案 检查表头，若表头存在合并⾏，需取消合并；若表头包含特殊字符或隐藏字符，可重新复制并编辑

表头。

上⼀⻚

⼯作流

下⼀⻚

插件

hiagent.deyunai.com:32300/platform/doc/faq/abnormal-issue/knowledge-base

5/5

