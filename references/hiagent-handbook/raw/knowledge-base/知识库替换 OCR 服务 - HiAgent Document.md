---
title: "知识库替换 OCR 服务"
summary: "知识库 OCR 服务替换配置"
tags: ["HiAgent", "knowledge-base", "ocr"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

知识库替换 OCR 服务 - HiAgent Document
⽂档中⼼
知识库替换 OCR 服务

背景

知识库上传⽂件时，提供了 OCR 服务，同时也⽀持客户根据⾃身需要替换为⾃有 OCR 能⼒，从⽽提升知识库使⽤场景和能⼒；

IMPORTANT 适⽤于 V2.0.0 及以上版本

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

1/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

架构图

简要说明该 Adapter 和 HiAgent 的关系，数据流向，能描述 Adapter 的上下游的关系即可，⽅便排错。不需要 HiAgent 内部

组件的详细说明。

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

2/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

3/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

开发指南

鉴权

Ocr 服务内部集群访问⽆鉴权

paddle-sever 接⼝定义

详细的接⼝描述，包含 Request 详细描述， Response 详细描述， 鉴权（如果有），错误处理等。

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

4/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

接⼝ 1：根据图⽚ url 进⾏ ocr，返回⽂字

Endpoint:

请求体：

响应：

请求示例

curl --location 'http://localhost:8002/apps/paddle/ocr' \

--header 'Content-Type: application/json' \

--data '{

  "image_url":"https://questionimg.3d66.com//answers/question/20220907/9f098ea635bf35e658ee9e760b8df7da.g

} '

接⼝ 2：上传图⽚进⾏ ocr，返回⽂字

Endpoint:

请求体：

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

5/10

2026/1/30 22:28

响应：

请求示例

知识库替换 OCR 服务 - HiAgent Document

curl --location --request POST 'http://apps/paddle/ocr/image \

--form 'image=@"/home/xxx/projects/xxxx.png"'

接⼝ 3：上传图⽚进⾏ ocr，返回⽂字和对应坐标等信息

Endpoint:

请求体：

响应：

请求示例

curl --location --request POST 'http://apps/paddle/ocr/raw \

--form 'image=@"/home/xxx/projects/xxxx.png"'

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

6/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

部署⽅式

包含部署⽅式说明，推荐规格说明，其他注意事项

可参考部署⼿册完成 OCR 服务的部署 OCR paddle-server 虚拟机上部署 GPU 版本服务(Centos 系统)

↗

HiAgent 配置更新及影响范围

Adapter 部署好之后，需要修改 HiAgent 的配置项，以及可能涉及到的服务重启和影响范围描述。 TIP 请联系 HiAgent 交付

团队操作

假设虚拟机的地址是: http://xx.x.x.x:8002  更改 configs.yaml

↗

talos 模块

修改 configs.yaml ⽂件，talos 下增加配置

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

7/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

talos:

  app:

    document:

      ocr:
        secondaryMethod: ""  # 第⼆个 OCR ⽅法配置为空

将 configs.yaml 配置 common ⾥的 upload 和 download 改为 nodeport 的访问地址

common:

      timezone: "Asia/Shanghai"

      uploadServer: http://upload.example.internal

      downloadServer: http://download.example.internal

      runtimeServer: http://runtime-server.vke-system:8000

      appServer: http://llmops-app-server.vke-system:6789

删除 chart 包

rm -f /vecps/products/modules/talos-v1.6.1/talos-v1.6.1.tgz

修改 talos ⽬录下的 xxx.yaml ⽂件，增加下图红框的 quote 字段，重装 talos 模块，刷新配置

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

8/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

vim /vecps/products/modules/talos-v1.6.1/talos-v1.6.1.yaml

161 版本通过更改 talos 的 configmap 来实现访问新的 ocr，改完以后重启相关服务

kubectl edit cm talos -n vke-system

# 修改以下变量

OCR_PROVIDER_PADDLE: http://ocr.example.internal

# 重启相关服务

kubectl -n vke-system rollout restart deploy talos-default talos-extra talos-scheduler

up 模块

需要开启 nodeport，重新安装 up 模块，刷新配置

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

9/10

2026/1/30 22:28

知识库替换 OCR 服务 - HiAgent Document

up:

      service:

        upload:

          type: "NodePort"

        download:

          type: "NodePort"

联系⼈

上⼀⻚

知识库替换⾃定义解析服务（v2.2.0 及后续版本）

下⼀⻚

HiAgent 运⾏态部署

hiagent.deyunai.com:32300/platform/doc/development-guide/knowledge-base-replacement-OCR-service

10/10
