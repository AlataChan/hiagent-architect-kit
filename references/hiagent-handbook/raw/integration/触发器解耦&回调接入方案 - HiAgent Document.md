---
title: "触发器解耦&回调接入方案"
summary: "触发器和回调接入方案"
tags: ["HiAgent", "integration", "webhook"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

触发器解耦&回调接⼊⽅案 - HiAgent Document
⽂档中⼼
触发器解耦&回调接⼊⽅案

背景

当前触发器仅作⽤于⻜书渠道，当智能体绑定⻜书机器⼈后，事件或者时间触发器触发后，会将触发结果发送给所有与该⻜书机

器⼈有聊天历史的⻜书⽤户。相当于⽆⻜书发布渠道的客户⽤不了触发器能⼒。触发器功能严重与⻜书耦合，本设计希望接触触

发器与⻜书的依赖，扩展接⼊其他渠道的对接⽅式。之前触发器的设计，需要依赖于消息接收渠道的打通，也就是意味着消息需

要有⼀个接收的渠道，触发器的执⾏结果需要通过渠道进⾏即时的通知。 先前设计中控制到，触发器的发布与执⾏取决于智能体

是否发布过「⻜书」渠道。设计如下：

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

1/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

2/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

3/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

4/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

由上图可以看出：

1. 触发器分为「调试」和「发布」2 个场景，调试时⾛的是捆绑在智能体上的触发器配置「trigger_configs」，⽽发布后的⾛的

是「app_trigger」表中保存的触发器记录；

2. 发布场景下的触发器执⾏分为时间驱动的「定时触发器」和事件驱动的「事件触发器」，⼆者是否执⾏成功取决于是否有发布

的「app_trigger」记录，⽽该表的记录取决于智能体是否有配置发布到⻜书通道。 综上所述，我们可以清楚的看到⻜书流程

强⾏耦合了触发器的发布和执⾏流程，需对其进⾏合理性改造，做到及时通知的同时，也需接触⻜书通道的强耦合。

设计

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

5/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

6/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

抽象触发器发布通道的概念，集合「⻜书通道」和「回调服务配置通道」2 类通道配置。满⾜其中⼀种通道配置，即可允许触发

器的「发布」和「执⾏」。 ⻜书通道配置流程此处不过多阐述，本⽂重点描述「回调服务配置通道」配置和设计。

回调服务配置通道

Hiagent config.yaml 中提供 「app.triggerCallbackConfig」相关配置：

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

7/11

2026/1/30 22:28

app:

触发器解耦&回调接⼊⽅案 - HiAgent Document

    triggerCallbackConfig:
      enabled: true    # 回调服务配置通道总开关
      callbacks:       # 回调通道配置列表
        - enabled: false  # 其中某⼀通道回调配置关闭，发送时跳过
          url: "http://47.93.121.64/test"  # 通道配置回调接⼝
          bearerToken: xxxxxx  # authorization， 此处采⽤的是 bearer token 的认真⽅式
          timeout: 5  # 通道接⼝请求超时时间，超时后断开链接
          retryIntervals:  # 重试间隔。列表中 item 的个数代表重试次数，item 的值为开钱该次重试的事件间隔，单位秒

            - 1

            - 2

            - 3

        - enabled: true

          url: "http://47.93.121.64/test2"

          bearerToken: xxxxxx

          timeout: 5

          retryIntervals:

            - 1

            - 2

            - 3

注意：通道配置是否打开，取决于 「triggerCallbackConfig.enabled」 是否设置为 true。「triggerCallbackConfig.enabled」

== true 的同时，取决于「triggerCallbackConfig.callbacks[i].enabled」是否有⼀个回调配置打开（是否设置为 true）。

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

8/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

回调接⼝协议

每⼀个 callback 需配置⼀个接⼝，该接⼝由需求通知⽅⾃⾏实现，需保证⼀下协议规定 简单验证协议：此处采⽤ bearer token

的⽅式,header["Authorization"] = "Bearer "，在配置中需求⽅⾃⾏填⼊ bearer token，是否验证，验证⽅式由需求⽅回调接⼝

⾃⾏决定，此处仅提供 header 透传的⽅式⽅法。 参数协议：触发器执⾏成功后，会想判断通道配置代开的通道进⾏执⾏结果推

送，推送的 payload 如下，[content-type: application/json]:

{
    "run_id": "",    // 运⾏记录 ID，表示⼀次触发器执⾏
    "status": "",   // running: 执⾏中；failed：执⾏失败；succeed：执⾏成功
    "reason": "",   // 执⾏错误原因说明
    "query": "",  // 模型对话：query
    "answer": "",  // 模型对话：answer
    "user_id": "", // 执⾏⼈, 调试场景为系统对应的 iam ⽤户；⽣产场景默认为⽤户ID为 0.
    "scene": ""   // debug: 调试场景；production ⽣产场景；

}

响应协议：要求需求⽅回调接⼝接收到 payload 后，回复 「success」字符串，[content-type: text/plain]:

success

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

9/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

注意：配置中每个请求超过超时时间「triggerCallbackConfig.callbacks[i].timeout」未响应，或者未接收到「success」响应

字符串，则会随配置「triggerCallbackConfig.callbacks[i].retryIntervals」发起重试。

「triggerCallbackConfig.callbacks[i].retryIntervals」重试配置说明：

# 重试间隔。列表中 item 的个数代表重试次数，item 的值为开钱该次重试的事件间隔，单位秒

retryIntervals:

    - 1

    - 2

    - 3

配置整体表示：

重试第⼀次，先间隔 1s，然后发起重试请求；
重试第⼆次，先间隔 2s, 然后发起重试请求；
重试第三次，先间隔 3s, 然后发起重试请求；
最多发起3次重试请求。其中任何⼀次重试成功，将终⽌重试请求。

⽽配置

retryIntervals:
# ⽆配置

则表示⽆重试配置，请求过⼀次后，⽆论成功失败均不发起重试请求。

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

10/11

2026/1/30 22:28

触发器解耦&回调接⼊⽅案 - HiAgent Document

上⼀⻚

HiAgent 运⾏态部署

下⼀⻚

组织信息同步

hiagent.deyunai.com:32300/platform/doc/development-guide/trigger-decoupling-callback-access-scheme

11/11

