---
title: "常见问题 - 知识库"
summary: "知识库相关常见问题解答"
tags: ["HiAgent", "knowledge-base", "faq"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

知识库 - HiAgent Document
⽂档中⼼
知识库

解析

不同解析规则说明

⾃动切分是以 1000 字符为最⼤分段⻓度去按版⾯切分。

分类

解析规则

通⽤（PDF, DOC, DOCX,

PPT, PPTX, TXT, HTM,

HTML, JPG, JPEG, PNG）

将⽂件中的标题、正⽂段落、图⽚、表格切分成独⽴block，如果block内包含⽤户设置

的分割符，则会按分割符进⼀步切分成更⼩单元的block。然后遍历所有block进⾏合

并：

如果当前遍历到的⾸个block本身已经超过了最⼤分段⻓度，则将该block按照默认分隔

符`"\n\n", "。 ", ". "`进⼀步递归切分（参考langchain的

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

1/58

2026/1/30 22:32

知识库 - HiAgent Document

`RecursiveCharacterTextSplitter`），截取不超过⻓度的部分作为⼀个分段。剩下的部

分放到下⼀轮合并中

如果当前遍历到的⾸个block未超过最⼤分段⻓度，则尝试向下合并，直到以下情况停⽌

合并： - ⽤户设置了⾃定义分割符且下⼀个block包含分割符 - ⽤户启⽤按版⾯⾃动切分

且下⼀个block为标题类block - 下⼀个block内容加上后将超过分段⻓度

注：

当前的⾃定义分隔符会被当做明⽂⽂字处理，即\n不会被视为换⾏，⽽是被视为"\n"⽂

字。

如果block为图⽚链接或表格，为了保证其内容完整性，即使超过了设置的⻓度限制也不

会切分。但如果过⻓可能出现被截断的情况。

当⽂档⻚数少于50⻚（含）时，将使⽤⾼保真解析（Docling），⽀持标题识别，勾选按

版⾯⾃动切分后会按标题进⾏切⽚；当⽂档⻚数多于50⻚时，将使⽤普通解析

（PyMuPDF），性能更好但⽆法识别PDF标题，勾选按版⾯⾃动切分后，只能按照⻓度

进⾏切⽚。⻚数阈值可运维配置(`DOCLING_PDF_PAGE_LIMIT`)

表格（XSLX, XLS, CSV）

此⽅法将表格⽂件按⾏进⾏分段：

⽀持Map字典（以键值对存储列名和对应单元格内容）和Markdown两种分段格式。

更适⽤于以⽂字内容为主的表格处理。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

2/58

2026/1/30 22:32

知识库 - HiAgent Document

Markdown（MD）

此⽅法将对Markdown⽂件按标题进⾏切分：

⽤所选级别的标题⾏对全⽂进⾏切分，可多选。切分后的每个分段不超过配置的最⼤⻓

度。

默认会在分段中保留标题⾏的内容，您也可以修改此配置。

JSON（JSON, JSONL）

对于JSON⽂件，会按照数组字段进⾏分段，分段前需要选择字段：

如果选中字段对应的是数组，则会将数组⾥的每⼀项数据分别分割出⼀个对应的分段，

选中的其他字段保留。

如果选中字段对应的⾮数组，则会向上查找到最近的数组字段，然后执⾏上述的分割流

程。

对于JSONL⽂件，会将每⼀⾏处理成⼀个分段。

知识库使⽤限制

知识库：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

3/58

2026/1/30 22:32

知识库 - HiAgent Document

单知识库包含的最⼤⽂件总数量：1000（默认，可配置，⽬前看可调到 10000 没问题）

单知识库包含的最⼤⽂件总体积：10GB

单次上传的⾮结构化⽂件数量：300 个（默认，可配置）

单次上传的结构化⽂件数量：20 个（默认，可配置）

知识库中上传纯⽂本⽂件（TXT,HTML）⼤⼩：30MiB（默认，可配置）

知识库中上传 MD ⼤⼩：10MiB（默认，可配置）

知识库中上传 PDF ⽂件⼤⼩：100MiB（默认，可配置）

知识库中上传表格⽂件⼤⼩：20MiB （默认，可配置）

知识库中上传图⽚⽂件⼤⼩：10MiB （默认，可配置）

知识库中上传表格的单⼯作簿⾏数：不超过 1 万⾏，超过的⾏数内容会被忽略

单个分段⻓度：15000 字符 注：通过 API 接⼝上传⽂件不会进⾏⽂件⼤⼩校验 问答库：

单次批量导⼊问答对个数：10000 对

单词批量导⼊的表格⽂件⼤⼩：10MiB

问答对⻓度：问题 200 字符，答案 5000 字符

单库最⼤问答对个数：50000 对 术语库：

术语⻓度：术语名称 200 字符，术语定义 5000 字符 数据库：

数据库中单⽂件⼤⼩：50MiB

数据库中单表数据约束：最多 20 列，最⼤ 10000 ⾏

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

4/58

2026/1/30 22:32

外连数据库⾏数：⽆限制

知识库 - HiAgent Document

索引逻辑说明

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

5/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

6/58

2026/1/30 22:32

知识库 - HiAgent Document

在使⽤知识库检索系统时，⽤户常常⾯临⼀个尴尬的两难：搜索结果要么过于零散，导致 LLM 缺乏⾜够的上下⽂来理解信息；

要么过于宽泛，导致信息过载并牺牲了精准度，这使得 命中准确度低，LLM 也很难⾼效地找到并使⽤所需的信息。 在这种情况

下，合适的“分块”⼤⼩对 AI 应⽤⽣成准确且全⾯的回应⾄关重要。⼀⽅⾯存储在向量库中的分⽚尽可能短⼩，能与⽤户⼀般的

query ⻓度匹配，另⼀⽅⾯在⼤模型⽣成时⼜能携带命中分⽚所在整篇段落的内容，给⼤模型提供全⾯的上下⽂信息。

因此，在 v2.0.0 版本后，HiAgent 会按照先分段后索引的⽅式对⽂档进⾏处理

1. 分段处理：按照原有逻辑将⽂档处理成分段，包括加载、切分、清洗、AutoContext。分段将作为知识库检索的召回内容。

分段中的表格如有合并单元格，要⾃动扩展（复制合并的⽂字内容到拆分后的对应单元格内）。

1. 索引处理：将分段进⾏进⼀步处理成索引，包括分句、增强、清洗。索引将⽤于匹配⽤户 query。

2. 将数据进⾏清洗，剔除链接这种⼲扰信息：图⽚  ![Alt text](URL or file path)  、超链接  [Alt text](URL or file

path)  都仅保存  Alt text

3. 如果⽤户开启「分句索引」，则进⼀步拆分分段：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

7/58

2026/1/30 22:32

知识库 - HiAgent Document

普通⽂本：按照分隔符  ["\n\n", "。", ". "]  对分段进⼀步切分，⻓度不超过 400（参考 langchain 的

RecursiveCharacterTextSplitter ）。

表格：按照每⾏对表格进⼀步切分，切分后的数据要保留表头信息。

4. 如果⽤户开启了「问题⽣成」，则根据分段内容调⽤平台默认的⽂本⽣成模型⽣成问题，并加⼊到该分段的索引列表末尾

5. 保存分段和索引。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

8/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

9/58

2026/1/30 22:32

知识库 - HiAgent Document

导⼊超时时间

知识库通⽤⽂件：25（获取）+15（解析）+15（切分）+90（索引）=145（分钟） 知识库 json ⽂件：25（获取） + 90（索

引） = 115（分钟） 问答库：60（分钟） 术语库：60（分钟） 数据库：10（分钟）

切⽚⼤⼩上限

由于向量库的限制，每个切⽚⼤⼩不能超过 65535 字节，换算成汉字约 15000 字符。

通⽤、Markdown 类⽂件上传时，设置的分段最⼤⻓度不可超过 15000 字符。

表格、JSON 类⽂件上传时，如果切分时发现表格内容或 JSON 字段值超过 15000 会被截断处理。⽤户在⽂件详情⻚可以筛

选被截断的分段并⾃⾏处理。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

10/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

11/58

2026/1/30 22:32

知识库 - HiAgent Document

分段关联标题/⼦标题（AutoContext）逻辑

标题识别逻辑 拿到⼀个分段，先向上找最近的标题 X，如果找到了就继续往上找标题级别⾼于 X 且距离最近的标题 Y。

如果找到了 X 也找到了 Y，则 X 是⼦标题，Y 是标题

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

12/58

2026/1/30 22:32

知识库 - HiAgent Document

Y 可能确实是⼤标题：⽐如仅存在⼀个⼀级标题，其他都是⼩标题

Y 也可能是分段所在章节的标题：⽐如存在多个⼀级标题，其他都是⼩标题

如果找到了 X 没找到 Y，则 X 就是标题

如果没找到 X，则该分段没有标题也没有⼦标题

关联效果 如果识别到⽂件名、标题和⼦标题，在启⽤关联信息后，分段内容开头需按以下格式加上相关信息，如果标题或⼦标

题没有提取到，则不添加对应⾏：

> {⽂件名}
> {标题}
> {⼦标题}

{分段内容}

标题识别逻辑对所有⽂件类型都⽣效，但因为不同⽂件对标题的解析能⼒不同，效果存在差异：

能识别标题和标题层级：WORD, MD 可以识别，则会按上述逻辑关联最多两个标题

只能识别标题，⽆法识别标题层级：平台⾃带 PDF 解析器⽆法识别标题层级，因此只能关联最多⼀个标题

⽆法识别标题：TXT, 图⽚，不会关联标题

对⽼版本 OFFICE ⽂件(doc, xls, ppt)的解析⽀持情况

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

13/58

2026/1/30 22:32

知识库 - HiAgent Document

doc,xls,ppt 等 Office 旧格式的⽂件，在解析前会⾃动将其转换成新格式 docx,xlsx,pptx。但转换后有⼀定概率失败或结果不符

预期，建议在本地将旧格式⽂件另存为新格式后重试。 已知问题：ppt ⽂件的表格⽂本框都会处理成图⽚，⽆法正常解析成⽂字

和表格。

知识库最多⽀持多少⽂件并发处理？

pdf 并发数 = docling pod 数量（默认 2，可配）乘以 2 其他⽂件并发数 = talos-default pod 数量（默认 4，可配）乘以 4 如

果短时间内⽤户上传⼤量⽂件，容易造成处理队列排队严重，其他⽤户若在相同时间段上传，⻚⾯会持续显示“解析等待中”，处

理⽅法：

等待业务压⼒下降

后续版本解析队列将会在⽤户级别进⾏隔离

对于复杂的合并单元格的表格，⽀持解析吗？

⽬前知识库切分 excel 表格不⽀持多⾏表头，建议本地⼿动转换后上传。

去除和表头⽆关的⾏，如下图⻩⾊部分

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

14/58

2026/1/30 22:32

知识库 - HiAgent Document

将多⾏表头合并为单⾏，如下图处理⽅法

PDF 最多⽀持多少⻚？

产品上⽬前只限制了 PDF ⽂件⼤⼩不超过 100MiB，但如果⻚数过多，也会因为超时导致失败，建议

超过200 ⻚的⽂档进⾏拆分处理

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

15/58

2026/1/30 22:32

知识库 - HiAgent Document

将服务健康检查的超时时间改⻓ 如果 PDF 超过 50 ⻚，将使⽤ PyMuPDF 进⾏解析（该组件快，但⽆法识别标题，即不⽀持

按版⾯切分呢），如果不超过 50 ⻚，将使⽤ Docling 解析（该组件慢，消耗资源多，但可以⽀持版⾯切分）

⽂件上传失败

知识库⽂件上传时使⽤分⽚上传，单分⽚ size 默认为 10M，超时时间默认为 30s，因此要求平均上传速度超过 340kb/s，才能

保证上传不超时失败。建议⾄少提供上⾏带宽 400K~1M。 v1.5.0 版本后超时时间默认改为 300s，并且⽀持⾃定义超时时间、

分⽚⼤⼩等上传参数，可根据⽤户本地⽹络环境调整。 1.6.0.alpha.2 版本对前端配置进⾏了调整： 配置⽂件参数名：

customconfig.app.llmWeb.config 可配置参数：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

16/58

2026/1/30 22:32

知识库 - HiAgent Document

platform:

  customconfig:

    app:

      llmWeb:

        config:

          UPLOAD_CONFIG:
            UPLOAD_CHUNK_SIZE: 10485760   # 单个⽂件上传分⽚⼤⼩，不配置时<u>默认 10MB</u>，即 1024 * 1024 * 10，
            HASH_CHUNK_SIZE: 104857600    # 计算⼤⽂件Hash分块⼤⼩，不配置时<u>默认 100MB</u>，即 1024 * 1024 *
            UPLOAD_TASK_CONCURRENCY: 5    # 单个⽂件上传分⽚接⼝调⽤的并⾏数，不配置时<u>默认 5</u>
            WORKER_TASK_CONCURRENCY: 1    # worker 计算Hash和分⽚的并⾏数，不配置时<u>默认 1</u>

参数计算规则：

需要的最⼩上⾏带宽近似计算=单个⽂件上传分⽚⼤⼩ UPLOAD_CHUNK_SIZE * 单个⽂件上传分⽚接⼝调⽤的并⾏数

UPLOAD_TASK_CONCURRENCY / 上传接⼝超时时间 300s，举个例⼦： 5Mb*5 并⾏/300s ~= 85.3 Kb/s，实际场景因为

还可能有⽹络波动损耗或其他接⼝在调⽤等其他原因，建议留⼀些冗余

这两项配置不建议修改：计算⼤⽂件 Hash 分块⼤⼩ HASH_CHUNK_SIZE 和 worker 计算 Hash 和分⽚的并⾏数

WORKER_TASK_CONCURRENCY 注：根据 Minio 的⽂档，分⽚⼤⼩有 5 MB - 5 GB 的限制，即 如果对接的是 Minio 的

话，"UPLOAD_CHUNK_SIZE" 必须配置在 5242880 - 5368709120

https://min.io/docs/minio/linux/operations/concepts/thresholds.html#s3-api-limits

↗

⻜书⽆法导⼊

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

17/58

2026/1/30 22:32

知识库 - HiAgent Document

1. 当前仅⽀持新版⽂档导⼊，旧版⽂档和其他类型⽂件均不⽀持。⻜书⽂档新旧版本说明

↗

2. 请确认当前授权包含右图完整内容，如果缺失，平台会在导⼊⻚⾯让您重新授权。如果您未看到授权⼊⼝，可以先⼿动解除授

权(管理应⽤授权 )，再进⼊导⼊⻚⾯
↗

查看画板节点

获取⽤户User ID

下载云⽂档中的图⽚和附件

查看新版⽂档

查看、评论和导出电⼦表格

查看知识库

获取⽤户凭证信息

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

18/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

19/58

2026/1/30 22:32

知识库 - HiAgent Document

召回

召回逻辑说明

假设⽤户设置的召回个数是TopK，相似度设置是Score

1. 按下列逻辑检索、排序、取 TopK 索引

检索模式

召回逻辑

向量检索

全⽂检索

1. 并发去每个挂载的知识库中以相似度>={相似度设置分数}为阈值进⾏向量匹配

1. 取分数最⾼的TopK个索引返回

1. 并发去每个挂载的知识库中按关键词匹配

1. 取分数最⾼的TopK个索引返回

混合检索

1. 并发去每个挂载的知识库中不设阈值进⾏向量匹配，取分数最⾼的max{10, 召回分段数}个索引返回

1. 并发去每个挂载的知识库中按关键词匹配，取分数最⾼的max{10, 召回分段数}个索引返回

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

20/58

2026/1/30 22:32

知识库 - HiAgent Document

1. 将上述所有索引去重后，分批调⽤rerank模型打分，并按从⾼到低排序

1. 取rerank分数>={相似度设置分数}的前{召回分段数}个索引返回

1. 取返回索引对应的分段。

2. 对分段进⾏去重合并，如果多个索引属于同⼀个分段，则将其进⾏合并，并取索引的最⾼分作为分段分数。合并后的数据结构

类似于：

{
    "output": "xxx", //分段内容

    "metadata": {
        "score": 0.88, //取如果有多个索引，则取最⾼分
        "index": [  //关联索引列表，⽤于命中测试展示

            {"content": "xxx", "score": 0.88},

            {"content": "yyy", "score": 0.87},

        ]

    }

}

1. 如果开启了知识增强（扩展上下⽂），则将相邻的分段内容加⼊召回分段列表

2. 将所有召回分段的命中次数 +1，并返回

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

21/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

22/58

2026/1/30 22:32

知识库 - HiAgent Document

扩展上下⽂逻辑

在 HiAgent 中，知识增强指召回命中分段前后相邻的分段 如果开启知识增强，会将前后相邻的各 1 个分段内容合并到命中分段

中返回，如果某分段的前后 1 分段同时被命中，则该分段会被合并到前⼀个分段中返回。 相邻分段的判断逻辑：

版本 <1.6.0：编号连续的分段

版本 >=1.6.0：前后 1 个分段即使编号不连续也会被视为相邻

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

23/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

24/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

25/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

26/58

2026/1/30 22:32

知识库 - HiAgent Document

不同知识类型的召回链路

知

识

类

型

介绍

适⽤场景

示例

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

27/58

2026/1/30 22:32

知识库 - HiAgent Document

知

识

库

数

据

库

问

答

库

⽀持对不同数据

源的知识内容进

⾏采集、切分和

索引，为智能体

提供RAG能⼒。

⽀持将表格内容

按照⽤户设置的

规则进⾏解析和

⼊库，也⽀持直

连外部数据库

适⽤于各类需借助本地知识内容进⾏应答的场

景，例如企业内部的规章制度帮助员⼯明确⼯

作规范与流程，或产品⼿册为⽤户提供产品使

⽤的详细指南等。

在 AI 问数的场景中，能快速解析处理表格数

据，精准回答关于数据查询问题；也可直连存

量业务数据库，及时获取最新数据，为商业智

能分析提供有⼒⽀撑。

⽀持导⼊FAQ，并

聚焦于业务⾼频问题处理。在⽇常业务开展

对问题进⾏索

中，将常⻅问题及答案录⼊形成 FAQs，当⽤户

引，以便对⾼频

提问匹配到库中内容时，能迅速输出标准答

问题进⾏标问标

案，不仅避免了每次问答都调⽤⼤模型带来的

答

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

28/58

2026/1/30 22:32

知识库 - HiAgent Document
⻓时间等待，还能确保回答的稳定性，同时有

效拦截常⻅问题，提升服务效率。

填补 AI 在特定领域的业务知识缺⼝。在企业运

术

语

库

⽀持结构化和⾮

营中，帮助 AI 理解诸如⾏业⿊话、特殊称呼、

结构化术语，结

简称别名等独特语⾔；在数据分析场景下，助

构化术语⽀持公

⼒ AI 精准把握各类指标的定义，如计算公式、

式

统计⼝径等，从⽽更准确地理解和处理业务信

息 。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

29/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

30/58

2026/1/30 22:32

知识库 - HiAgent Document

复杂问题的⾃动拆分

有些问题需要拆分成多个⼦问题进⾏检索，才能提⾼回答质量，e.g.

⾕歌AI进展有哪些？Meta AI进展有哪些？百度AI进展有哪些？

要在 Agent 执⾏召回时⾃动判断并拆分⼦问题，需要进⾏如下配置：

1. 知识库选择【Auto 模式】：强制模式将跳过 LLM 推理直接检索知识库，虽然速度更快，但也丧失了反思能⼒，强依赖于⽤户

的“问商”。⽽ Auto 模式将借助 LLM 进⾏规划推理，发现召回分段⽆法回答时还会继续拆分⼦问题继续检索。

2. 模型配置：

3. 选择深度思考模型如 deepseek-r1 或 doubao-seed，可以使⽤ function call 更快些，模型本身能够判断是否要拆分⼦问

题。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

31/58

2026/1/30 22:32

知识库 - HiAgent Document

4. 选择⾮深度思考模型，必须使⽤【react】或【plan&execute】思维⽅式，借由提示词实现反思驱动的顺序搜索

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

32/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

33/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

34/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

35/58

2026/1/30 22:32

知识库 - HiAgent Document

为什么问答库中存在⼀模⼀样的问题，得分却不⾼？

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

36/58

2026/1/30 22:32

知识库 - HiAgent Document

👉  TL;DR 解决⽅案 版本 >=1.6.0： 检查嵌⼊模型配置，如果模型参数中包含 query_instruction，则移除该⾏。 另外，要么

使⽤向量时设置 TopK=1，要么使⽤混合模式； 版本 <1.6.0：

使⽤混合检索

FAQ 的问题中不要带有问号

召回配置参考：召回分段数=1，分数阈值=0.5

向量检索打分问题：对于向量检索，⽼版本的 Embedding 模型，如 9 ⽉前的 Doubao-embedding 和 bge-large 等，在训练语

料中添加了 query instruction，导致我们在进⾏检索时，也需要在⽤户原始 query 前加上 instruction 才能准确召回（参考

Doubao-embedding 最佳实践 ）。最新的模型没有此类问题，但由于 query instruction，会导致向量匹配的分数很低，尤其是

↗

句⼦越短，向量匹配就越不适⽤，很可能⼀模⼀样的句⼦算出来的相似度分数不⾼。

1.6 版本在嵌⼊模型的模型参数中新增 query_instruction，如果配置了⾖包模型，且  query_instruction: true ，则检索时会

⾃动加上前缀指令。为了向前兼容，客户存量的⾖包嵌⼊模型在升级后都会带上该参数。如果发现得分不⾼，可以尝试将此参数

移除。（基础模型切换成 doubao-embedding-v2）

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

37/58

2026/1/30 22:32

知识库 - HiAgent Document

2.1.0 版本新增参数  query_instruction_scope  指定 query_instruction 的⽣效范围，如果该字段为空，默认只对知识库检索⽣

效，对问答库和术语库检索不⽣效。如要修改⽣效范围，可参考如下 emb 模型配置：

{

    "query_instruction": true,

    "query_instruction_scope": [

        "knowledgebase" ,

        "faq",

        "term"

    ]

}

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

38/58

2026/1/30 22:32

知识库 - HiAgent Document

1.6 之前版本则建议使⽤混合检索。 混合检索打分问题：⽬前发现，Jina-Rerank 模型在打分时，问题中的标点符号会对分数造

成很⼤⼲扰，导致召回不准确。建议去掉问题⾥的标点符号。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

39/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

40/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

41/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

42/58

2026/1/30 22:32

知识库 - HiAgent Document

最佳实践：在问答对中的问题建议尽量语义完整，并且不要加标点符号。

反例

1. 语句过短，表达不出完整的语义

> “⻔锁” > “⼯作台” > “403 Forbidden”

1. 语句过⻓，表达出了多个语义

> “我想要下载个⾖包，然后再帮我安装下gmail到电脑上” > “电话间/⾯试间/洽谈室如何投屏”

1. 语句⾮⾃然语⾔

> “天津 - 新华国⾦中⼼｜IT服务指南” > “Wiki & 知识库简介”

1. 多语⾔混杂或者夹杂emoji

> “🔥  直播、重要会议或⼤型活动需要 IT ⽀持” > “把这个presentation给我show⼀下”

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

43/58

2026/1/30 22:32

知识库 - HiAgent Document

1. 有标点符号（参考下⾯注解）

> 游园会活动时间？> 游园会活动内容是什么？

“深圳湾创新科技中⼼ IT服务台在哪哦”

正例

“如何查询资产申请进度”

“如何使⽤HiAgent问答库功能”

分段⾥有图⽚且链接正常能访问，但智能体在召回这个图⽚后就⽆法正常展示？

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

44/58

2026/1/30 22:32

知识库 - HiAgent Document

如果知识库⾥链接正常，输⼊到模型的图⽚链接也完整，则可能是模型输出时的链接不完整，请检查模型输出时的链接结尾是否

缺少“&lsAnonymous=true”。如果是，请在提示词⾥添加如下话术：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

45/58

2026/1/30 22:32

知识库 - HiAgent Document

图⽚链接必须完整输出,以"&lsAnonymous=true"结尾

或

当处理图⽚的时候，请保持原知识库中完整的markdown图⽚格式，不要做任何截断

数据库如何调⽤？需要⾃⼰写 SQL 吗？

数据库配置后，可以在智能体中挂载数据库，当⽤户提问时，⼤模型会根据 query 和数据库中每张表的描述，选择要查询的表，

并根据表中列的描述⽣成查询条件，最终⽣成的 SQL 质量依赖于⼤模型的推理能⼒。示例：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

46/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

47/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

48/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

49/58

2026/1/30 22:32

知识库 - HiAgent Document

对于⾼频的 SQL，可以结合表达式类术语来提⾼⽣成 SQL 的质量。

NL2SQL 不准确怎么办？

可以在术语库中定义 SQL 语句，帮助⼤模型⽣成更准确的 SQL 语句，例如 数据 线索池.xlsx

术语 转化率：

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

50/58

2026/1/30 22:32

知识库 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

51/58

2026/1/30 22:32

知识库 - HiAgent Document

count(distinct(case when {{是否购买产品}}=='是' and {{客户阶段}}=='线索' then {{⽤户名}}else NULL end))/count(d

![](./static/ElaBbc3pDog2wLxsbv6coC75nLb.png)

<strong>问答效果</strong>

![](./static/TSxJbwp3GopbQGxnry4cxzi1ngc.png)

### 术语是如何改写⽤户 query 的？

对于⽤户 query 匹配到的术语，会将定义中的信息添加到原始 query 中，不同模型添加的效果不同。例如:
原始问题： 低温保存的奶制品有哪些
术语：  `低温：12°C以下`
改写效果：

![](./static/LOtzbv2gHoEzyqxlnRNccHd8n3f.png)

![](./static/EU9cbR5yqonGjAxIaJocqfEBnkr.png)

![](./static/Z4KSbMLUCoao7kxuZ33cGN26nBh.png)

### 召回的术语不⽣效，不会⾃动改写查询吗？

如果知识库是 Auto 模式，则系统不会⾃动改写⽤户 query，需要⽤户在提示词中添加相关改写指令。不同的场景提示词可能不⼀样，要根据

![](./static/ZsZ5bNXQvodFfzxj07ZcQ8GCnge.png)

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

52/58

2026/1/30 22:32

知识库 - HiAgent Document

![](./static/UHnuboc9voXFPkxK4wjc7yuQnDc.png)

![](./static/Bbynb4pJkoMOlyxxPSYcj9RenZb.png)

### 知识库标签如何使⽤？

请参考[知识库标签如何使⽤？](https://bytedance.larkoffice.com/docx/LhK0dOnIVoGtbkxXjGOcsLTdnbg)

### 检索知识库时会根据历史对话去改写 query 吗？

如果是强制模式，调⽤知识库是通过⼯程化实现，系统会在调⽤知识库前多⼀步改写环节，使⽤内置提示词结合历史对话和召回术语去改写⽤户
如果是 Auto 模式，调⽤知识库是⼤模型⾃动推理和执⾏，不受系统控制，因此默认不会改写。如果希望⼤模型在调⽤前改写⽤户 query，则

## 其他

### 如何从 markdown 编辑器复制表格到 HiAgent 富⽂本编辑器？

从 markdown 编辑器直接复制表格到 HiAgent 富⽂本编辑器，表格样式会丢失。可以按照以下步骤进⾏操作：

1. 复制 markdown 源码（不同的编辑器，⽅法可能有所不同）。

![](./static/GJjEbpYU0oOiw3xgjK2cXfnenth.png)
2. 切换到编辑器的源码模式，粘贴 markdown 源码。

![](./static/Za76bV1uVoD49cxsw1yckHCEnHd.png)
3. 切换回编辑器的富⽂本模式，可以查看最后的展示效果。

![](./static/VMPJbz2FTozUOExz3gjcAiizngg.png)

### 知识库如何重新触发处理任务？

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

53/58

2026/1/30 22:32

知识库 - HiAgent Document

- ⽅法⼀
  在 HiAgent 平台上，对于需要重新处理的⽂件，可将其【启⽤状态】先关闭，然后再次开启，通过这样的操作即可触发对该任务的重新处理

![](./static/PBHKbbUEOoxhh3xhs5Bc4ExCnBh.png)
- ⽅法⼆
  打开知识库⻚⾯，打开调试模式，查看 ListDocuments 接⼝查看 document id

![](./static/QtBsbUCXlopwLexFw4Mc2hG3nO2.png)

bash
#登陆kbs-worker组件

kubectl -n vke-system exec -it kbs-worker-xxx bash

#co2jdhuvrufb49ojd39g这个是document id

./llmops-kbs tools wq document-splitting co2jdhuvrufb49ojd39g

知识库上传时⽹速要求是多少？

知识库⽂件上传时使⽤分⽚上传，单分⽚ size 为 10M，超时时间 30s，因此要求平均上传速度超过 340KB/s，才能保证上传不

会因超时⽽失败。建议⾄少提供上⾏带宽 400KB/s～1MB/s。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

54/58

2026/1/30 22:32

知识库 - HiAgent Document

知识库、问答库和术语库的检索顺序是怎样的？

强制模式下，知识库、问答库和术语库的检索顺序是为：问答库 > 术语库 > 知识库。

⽂件在知识库删除后仍可以在参考资料⾥访问

当前两个场景下⽂件被删后，依然可以在问答的参考资料⾥访问：

1. 由于知识库的源⽂件只保留⼀份到对象存储，如果被删除的⽂件在其他库⾥还存在，则存储上的源⽂件还可以访问，除⾮所有

库的相关⽂件都删除。

2. ⽂件会定时清理，最多保留 1 周，在清除前仍然可以访问。

⻜书⽂档如何导⼊到知识库？

请参考对接知识库⻜书应⽤配置。

对接知识库⻜书应⽤配置

1. 登录⻜书开放平台。

https://open.feishu.cn  （外⽹地址，适⽤于⾮字节内部⼈员）

↗

https://open.larkoffice.com （内⽹地址，适⽤于字节内部⼈员）

↗

1. 在平台右上⻆单击开发者后台。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

55/58

2026/1/30 22:32

2. 选择创建企业⾃建应⽤。

知识库 - HiAgent Document

3. 输⼊应⽤名称和应⽤描述，选择应⽤图标，单击创建。

4. 选择凭证与基础信息菜单，获取 App ID 和 App Secret，即所需的 clientId 和 clientSecret。

5. 选择安全设置菜单，在重定向 URL 中输⼊ redirectUrl 链接，单击添加。 链接为

http://x``.x.x.x:x/product/llm/info/oauth/kbs-feishu  ，可直接复制 HiAgent 平台管理系统管理 > 系统设置 > 知识

库中的 redirectUrl。

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

56/58

2026/1/30 22:32

知识库 - HiAgent Document

6. 配置完成后选择版本管理与发布菜单，单击创建版本。 填写应⽤版本号、更新说明，并配置可⽤范围，单击保存。

7. 确认信息⽆误后，在⻚⾯右上⻆单击确认发布。

👉  可⽤范围为部⻔全员时，需要填写申请理由，并申请线上发布，审批通过后⽅可使⽤。

上⼀⻚

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

下⼀⻚

57/58

2026/1/30 22:32

⼯作流

知识库 - HiAgent Document

插件

hiagent.deyunai.com:32300/platform/doc/faq/usage-consultation/knowledge-base

58/58

