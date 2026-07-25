---
title: "微信公众号 AI 群聊机器人搭建"
summary: "微信公众号机器人搭建指南"
tags: ["HiAgent", "channel", "wechat"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document
⽂档中⼼
微信公众号 AI 群聊机器⼈搭建

在 HiAgent 搭建的客服智能体可以⼀键发布到微信公众号，作为公众号客服向订阅⽤户提供智能问答服务。本⽂档介绍 HiAgent

智能体接⼊微信公众号的详细操作步骤。

前提准备

注册公众号

进⼊ 微信公众平台

↗

 ，注册公众号，详细注册流程参考官⽅说明

↗

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

1/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

获取秘钥

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

2/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

注册完公众号，移步 微信公众平台

↗

 ，使⽤注册时授权验证管理员的微信，扫码进⾏登录：

授权后，⻚⾯跳转公众号管理后台，点击「设置与开发」-> 「开发接⼝管理」 -> 「基本配置」，获取开发者 ID (AppID)

记录开发者 ID，后续智能体绑定流程需要⽤到

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

3/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

找到开发者密码(AppSecret)，⾸次获取点击「重置」进⾏获取，获取后请妥善保管，遗忘后可进⾏重置流程获取，但是，可

能会使正在运⾏的公众号接⼝功能失效，这⾥可以考虑个⼈存储。 开发者密码，后续智能体绑定流程需要⽤到，重要的事说 3

遍，秘钥请⾃⼰记录！秘钥请⾃⼰记录！秘钥请⾃⼰记录！丢失重置获取，会影响开发者接⼝功能

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

4/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

5/24

2026/1/30 22:29

配置服务⽩名单到微信

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

注意，这⾥必填，这是微信的接⼝认证机制的重要⼀环，当我们要使⽤微信接⼝时，微信需设置接⼝访问 ip ⽩名单。如果部署的

HiAgent 外⽹可以访问，需要提供系统出⽹ ip 列表。部署后，由系统部署⼈员统⼀提供。

IP ⽩名单是作为微信接⼝请求⽅的服务的出⽹ ip，点击修改完成添加 注意，⽩名单⽣效时间最⻓ 5 分钟左右。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

6/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

7/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

获取微信服务⽩名单 IP

可选，由客户部署情况⽽定，如果客户机器设置外⽹访问⽩名单，则需要配置微信服务对应的 ip 列表，以保证微信服务能够正常

访问开发者服务。

获取微信 ip ⽩名单  微信回调的服务 ip 不常更改，可使⽤：

↗

{"ip_list": ["106.55.206.146","106.55.206.211","106.55.207.148","106.55.207.31","118.126.124.186","118.12

但更建议结合之前步骤获取到的 AppID 和 AppSecret 通过以下 python 脚本进⾏获取，获取最新的 ip 列表

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

8/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

import json

import requests

def get_access_token(app_id, app_secret):

    url = "https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid={app_id}&secret={ap

        app_id=app_id, app_secret=app_secret)

    return json.loads(requests.get(url).text).get('access_token')

def get_callback_ip_list(access_token):

    url = "https://api.weixin.qq.com/cgi-bin/getcallbackip?access_token={access_token}".format(

        access_token=access_token)

    return json.loads(requests.get(url).text).get('ip_list')

if __name__ == '__main__':

    app_id = "<app_id>"

    app_secret = "<app_secret>"

    access_token = get_access_token(app_id, app_secret)

    ip_list = get_callback_ip_list(access_token)

    for ip in ip_list:

        print(ip)

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

9/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

在 HiAgent 平台配置应⽤并发布

创建智能体

创建对话型智能体

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

10/24

2026/1/30 22:29

上传知识库（可选）

创建知识库并导⼊⽂件

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

智能体添加知识库

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

11/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

12/24

2026/1/30 22:29

发布⾄微信渠道

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

在 hiagent 智能体编排⻚，编排好⾃⼰的智能体，点击发布

配置「微信订阅号」渠道

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

13/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

填⼊ AppID 和 AppScrect ， 复制智能体回调地址，保存配置。

智能体回调地址，⽤于接收微信服务推送的信息，当前智能体回调地址并⾮异常，需要系统维护⼈员配置对应的外⽹访问 host

（http:80/https:443）

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

14/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

15/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

注意：常⻅问题，如果保存配置如下的报错，则代表当前显示的 IP 未在微信公众号平台⽩名单中，请参考「配置服务⽩名单

到微信 」操作完成配置。 注意，可能系统集群出⽹ ip 会是多个，这⾥尽量从系统运维⼈员处获取全量出⽹ ip 列表

↗

配置公众号「服务器配置」

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

16/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

复制配置智能体回调地址后，打开微信公众号管理平台，点击「设置与开发」-> 「开发接⼝管理」 -> 「基本配置」，完成服务器

配置

将复制后的智能体回调地址填⼊ 「URL」

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

17/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

TIP 微信要求可回调的地址务必是 http/https 协议，且 host 能被外⽹访问，且端⼝设定为 http 需开放 80，https 需开放

443。

http://<host>/api/v1/wechat/app/<app_id>/wx_service/callback

// host 为开发者系统外⽹ ip + 80 或 443 端⼝（也可能加访问路径路径）组成：
// 如：http://123.123.123.123

//    http://123.123.123.123/<some-path>

//    https://123.123.123.123

//    https://123.123.123.123/<some-path>

// app_id 智能体 ID，唯⼀标识智能体，⽅便回调逻辑⾃动寻址，进⾏智能体差异化回调处理

将 回调地址中 「app_id」填⼊「Token」

「EncodingAESKey」点击「随机⽣成」⽣成

「消息加解密⽅式」选择「明⽂模式」

注意：如果保存不了，需检查当前 「URL」是否能被外⽹访问？是否是 80/443 端⼝开放？请求是否打到 llmops-chata-

server?

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

18/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

19/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

注意：编辑服务器配置后，记得点击配置「启⽤」，保证配置⽣效。启动后，会有⼀定⽣效时间，耐⼼等待。

发布智能体

配置成功，勾选「微信订阅号」，然后进⾏智能体发布即可。⾄此，智能体发布完成。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

20/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

对话验证

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

21/24

2026/1/30 22:29

微信搜索配置的公众号名称

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

关注后开始对话， 开启你的愉快旅程。

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

22/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

23/24

2026/1/30 22:29

微信公众号 AI 群聊机器⼈搭建 - HiAgent Document

上⼀⻚

如何做⻜书问答助⼿

企业微信 AI 群聊机器⼈搭建

下⼀⻚

hiagent.deyunai.com:32300/platform/doc/best-practices/beginner-tutorial/build-an-ai-group-chat-robot-for-wechat-ofﬁcial-account

24/24

