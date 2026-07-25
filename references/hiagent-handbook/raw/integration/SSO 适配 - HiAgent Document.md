---
title: "SSO 适配"
summary: "单点登录配置指南"
tags: ["HiAgent", "auth", "sso"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

SSO 适配 - HiAgent Document
SSO 适配
背景
HiAgent ⽀持标准的 OAuth 2.0（授权码类型）、CAS 及 LDAP 协议的单点登录（SSO）对接，针对⾮标准协议，我们提供适配

器（iam-adapter）以实现 SSO 对接。 同时，部分客户需要将组织信息同步⾄ HiAgent。我们同样借助 iam-adapter 实现组织

同步，以此避免修改 HiAgent 代码以对接⾮标准化需求。

IMPORTANT 适⽤于 HiAgent 1.6.0 之后的版本，sso 透传⽤户 id 在 2.0.0 版本开始⽀持

本⽂档主要阐述标准对接流程及 adapter 形式对接流程和开发指导

CAS 标准流程

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

1/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

2/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

（sso）Login ⻚⾯

Validate ticket 接⼝（流程图步骤 6）

请求⽅式 : get ⼊参：

参数名

参数位置(query/body)

参数类型

示例

说明

ticket

query

string

xxxx

通过 sso 登录⻚⾯获取的有效 ticket

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

3/38

2026/1/30 22:27

出参： （响应格式必须为 xml）

SSO 适配 - HiAgent Document

成功响应示例（ HTTP 200 OK ）：

<cas:serviceResponse xmlns:cas="http://sso.safexb.com">

     <cas:authenticationSuccess>

                <cas:user>anumbrella</cas:user>

                <cas:attributes>

                    <display_name>John Doe</display_name>

                </cas:attributes>

      </cas:authenticationSuccess>

</cas:serviceResponse>

在成功的响应中，返回的 XML 包含  [cas:authenticationSuccess](cas:authenticationSuccess)  元素，表示认证成功。其

中  [cas:user](cas:user)  元素包含了认证成功的⽤户名。 cas:user 参数必须符合以下规范

错误响应 示例（ HTTP 401 Unauthorized ）：

<cas:serviceResponse xmlns:cas="http://sso.safexb.com">

  <cas:authenticationFailure code="INVALID_TICKET">

        Ticket 'ST-12345' not recognized

  </cas:authenticationFailure>

</cas:serviceResponse>

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

4/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

在错误响应中，返回的 XML 包含  [cas:authenticationFailure](cas:authenticationFailure)  元素，表示认证失败。

code  属性提供了失败的错误码，元素的⽂本内容描述了错误的具体原因。

Oauth2.0 标准流程

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

5/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

6/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

（sso）Login ⻚⾯

授权码校验接⼝（流程图步骤 6）

请求⽅式 : post ⼊参：

参数名

参数位置

(form/query/body)

参数类

型

示例

说明

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

7/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

code

form

client_id

form

client_secret

form

xxxx

string

string

string

通过 sso 登录⻚⾯获取的有效

code

合法的 client_id (可不校验)

Sso 提前下发的 client_secret (可

不校验)

grant_type

form

string

authorization_code

固定值，表示授权码模式

redirect_uri

form

string

可不校验

出参：

成功响应示例（ HTTP 200 OK ）：

⾮ json

"access_token=xxxx"

Json

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

8/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

{

"data":{

    "access_token": "",

    "refresh_token":""

  }

}

如果 access_token 直接是⼀个 JWT，⾥⾯的 username 字段要和管理⻚⾯配置⼀致。如果不是，需要增加 access_token

获取 user_info 接⼝。 例如 配置 跟随 token 传递，

则 jwt 需要类似：

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3MTkwMzcyNDgsInVzZXJuYW1lIjoienplIn0.yLjUgEq_ZgfY7sJCM

xXnKw0J74rfNeXDxYfqJAOpbcY Jwt 解析后

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

9/38

SSO 适配 - HiAgent Document

2026/1/30 22:27

{

  "exp": 1719037248,

  "username": "zze"

}

其中⽤户名参数必须符合以下规范

失败响应示例 （ HTTP 401 OK ）

"invalid code"

access_token 获取⽤户信息接⼝

（如果设置了直接从 access_key 获取则不需要这个接⼝）（流程图步骤 8.2） 请求⽅式 : get ⼊参：

参数名

参数位置

参数类型

示例

说明

token

header/query

string

headers: {

步骤2获取的 access_token

Authorization: ` Bearer ${token}`,

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

10/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

}

出参： （格式为 json） 响应参数需要有和⻚⾯配置字段⼀致的字段表示⽤户名。

响应格式 1：⽤户信息没有包⼀层 data

{"username":"xxx"}

响应格式 2：⽤户信息包⼀层 data, 必须带上 code 字段，并且成功时，返回 0

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

11/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

{

    "code":0,

    "data": {"username":"xxx"}

}

结构体包含 data 和 没有 data 都可以⽀持,其中⽤户名参数必须符合以下规范

LADP 标准流程

LDAP 先验证⽤户名密码，然后⽤配置的管理员账号去 search ⽤户，并且获取⽤户详情。因此，需要管理员账号拥有绑定域的

搜索权限。需要先通过以下命令前置检查。

ldapsearch -x -H ldap://ldap.example.internal:389 -D "admin@example.com"  -w '密码占位' -b "OU=Business,DC=example,DC=com"

D 参数是管理员的唯⼀标识 distinct name w(⼩写) 参数是管理员密码 b(⼩写) 是⻚⾯配置的绑定 DB (cn=zabiix) 表示⽤户唯⼀

标识是 cn，搜索 cn=zabiix 的⽤户，如果没有，可以将 (cn=zabiix) 替换为 * ，检查客户 LDAP 中是否有其他合适字段作为唯⼀

标识，例如 uid/mail/tel 等等

其他 SSO 标准兼容流程

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

12/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

13/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

1. ⽤户访问 HiAgent 的 SSO ⼊⼝，触发重定向⾄客户⾃定义的⾮标准协议 SSO 登录⻚⾯。

2. ⽤户在登录⻚⾯完成认证（如⽤户名密码、⼆维码等⽅式）后，SSO 系统⽣成临时凭证（如 ticket 或⾃定义令牌），并重定向

⾄ Adapter 的  /callback  接⼝。

/callback 接⼝（对应流程步骤 4、5）

作⽤：处理 SSO 登录后的回调逻辑，从认证服务器获取临时凭证或⽤户信息，并重定向⾄ HiAgent 的 SSO 回调地址。 触发⽅

式：由 SSO 登录⻚⾯重定向触发（前端调⽤）。 处理逻辑

接收 SSO 系统返回的临时凭证（如 ticket、token 或⽤户信息）。

根据⾮标准协议逻辑验证凭证有效性，提取⽤户信息（如⽤户名、展示名等）。

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

14/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

⽣成 HiAgent 需要的临时票据（ticket），并重定向⾄ HiAgent 的 SSO 回调地址（格式示例：

https://hiagent.com/ssocallback?ticket=xxx ）。

/validate 接⼝（对应流程步骤 8、9）

作⽤：HiAgent 通过此接⼝验证 ticket 的有效性，并获取⽤户信息完成登录。 请求⽅式：GET。 ⼊参

参数名

参数位置

参数类型

示例

说明

ticket

query

string

xxx

由`/callback`接⼝⽣成的临时票据

出参 需返回符合 HiAgent 要求的 XML 格式，包含⽤户信息。

成功响应（HTTP 200 OK）

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

15/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

<cas:serviceResponse xmlns:cas="http://sso.safexb.com">

    <cas:authenticationSuccess>
        <cas:user>username</cas:user> <!-- ⽤户名，需符合2-63位数字/字⺟/下划线规范 -->

        <cas:attributes>
            <display_name>John Doe</display_name> <!-- 可选展示名 -->

        </cas:attributes>

    </cas:authenticationSuccess>

</cas:serviceResponse>

失败响应（HTTP 401 Unauthorized）

<cas:serviceResponse xmlns:cas="http://sso.safexb.com">

    <cas:authenticationFailure code="INVALID_TICKET">
        Ticket 'ST-12345' not recognized <!-- 错误描述 -->

    </cas:authenticationFailure>

</cas:serviceResponse>

其他开发语⾔对接流程（如 java、python 等）

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

16/38

2026/1/30 22:27

术语

ISV

定义

客户的适配服务

⾮标SSO

客户认证系统

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

17/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

18/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

/callback 接⼝（对应流程步骤 6、7）

作⽤：处理 SSO 登录后的回调逻辑，ISV 拿到⽤户信息之后，携带⽤户信息重定向⾄ HiAgent 的 SSO 回调地址。 触发⽅式：

由 ISV 服务重定向触发。 处理逻辑

接收 ISV 系统携带的⽤户信息⽣成 ticket

重定向⾄ HiAgent 的 SSO 回调地址（格式示例： https://hiagent.com/ssocallback?ticket=xxx ）。 请求⽅式 GET ⼊参

参数名

参数位

参数类

置

型

示

例

说明

UserName

query

string

xxx

⽤户名，⽤户账号，UserId可以和UserName内容⼀致，是⽤户标

识，必填

UserId

query

string

xxx

⽤户id，UserId可以和UserName内容⼀致，必填

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

19/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

DisplayName

query

string

xxx

⽤户姓名，展示的名称，⾮必填

Phone

query

string

xxx

⽤户电话，⾮必填

Email

query

string

xxx

⽤户邮箱，⾮必填

/validate 接⼝ （对应流程步骤 8、9）

参考/validate 接⼝

⽤户凭证透传免登录流程

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

20/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

21/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

需要提前在客户系统进⾏⼦应⽤接⼊，具体接⼊配置视客户环境⽽定。核⼼配置包含⼦应⽤（HiAgent adapter）访问地址和⽤

户凭证的参数。⽐如：http://hiagent.com:30002/?token=xxx  ，将⽤户 token 通过 query 进⾏透传 ⽤户在客户系统进⾏登

↗

录后，可以直接访问 HiAgent 系统。若未登录过客户系统，直接访问 HiAgent 系统，则⽆法解析⽤户凭证。

SSO 配置⽤户登录后⻆⾊

选择符合规则是默认⻆⾊还是访客

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

22/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

配置具体规则

单规则匹配的⽀持的操作符有

==

!=

String 类型字符串相等，如果返SSO 响应为 {"a":1}, 最终会⽤字符串 "1" 去⽐较

String 类型字符不相等，如果返SSO 响应为 {"a":1}, 最终会⽤字符串 "1" 去⽐较

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

23/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

>、>=、<、<=

转化为 float 后⽐较，转为 float 失败时，⽤ 0 ⽐较

=~

正则规则⽐较

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

24/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

// ⽐较操作符函数，包括正则匹配

func evaluateCondition(fieldValue gjson.Result, operator string, ruleValue interface{}) bool {

    ruleValueStr := fmt.Sprintf("%v", ruleValue)

    switch operator {

    case "==":

        return fieldValue.String() == ruleValueStr

    case "!=":

        return fieldValue.String() != ruleValueStr

    case ">":

        return fieldValue.Float() > toFloat(ruleValueStr)

    case ">=":

        return fieldValue.Float() >= toFloat(ruleValueStr)

    case "<":

        return fieldValue.Float() < toFloat(ruleValueStr)

    case "<=":

        return fieldValue.Float() <= toFloat(ruleValueStr)
    case "=~": // ⽀持正则匹配

        matched, _ := regexp.MatchString(ruleValueStr, fieldValue.String())

        return matched

    default:

        return false

    }

}

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

25/38

2026/1/30 22:27

多规则组合操作

SSO 适配 - HiAgent Document

and

所有单规则均符合才符合

or

多有规则符合⼀个就复合

例如：下⾯配置匹配 org == dev 并且 account >= 1 的⽤户

{

  "relation": "and",

  "rules": [

    {

      "field": "org",

      "operator": "==",

      "value": "dev"

    },

    {

      "field": "account",

      "operator": ">=",

      "value": "1"

    }

  ]

}

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

26/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

下⾯配置匹配 org == dev 或者 org == dev2 的⽤户

{

  "relation": "or",

  "rules": [

    {

      "field": "org",

      "operator": "==",

      "value": "dev"

    },

    {

      "field": "org",

      "operator": "==",

      "value": "dev2"

    }

  ]

}

SSO 适配开发指南

接⼝定义

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

27/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

SSO 提供 callback 和 validate 两个接⼝：

开发/callback 接⼝

参考/callback 接⼝

开发/validate 接⼝

参考/validate 接⼝

Adapter 代码

iam-adapter 涉及到的两个基础镜像： 可直接参考 iam-adapter 项⽬代码：https://code.byted.org/epscp/iam-adapter

↗

 外

部伙伴代码获取：

👉  注意事项：

1. 上⾯ zip 包代码为 master 分⽀代码，随迭代可能会有兼容更新，不影响⽼版本使⽤

2. 若涉及 SSO 代码开发，则需要完成开发后。将镜像提供⾄字节，进⾏内部镜像漏洞臊⾯。仅组织架构同步，⽆代码变更，⽆

需漏扫。

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

28/38

2026/1/30 22:27

功能特性

SSO 适配 - HiAgent Document

⽀持 SSO adapter，提供标准的 CAS 对接模版代码，开发⼈员可基于模版快速开发 SSO 对接代码

具备组织架构同步的能⼒，包含了临时表-> ⽣成表的数据同步定时任务

项⽬结构

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

29/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

30/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

.
├── Makefile           # Makefile⽂件，封装了项⽬的构建、运⾏、测试等命令
├── README.md          # 项⽬的 README ⽂件，介绍了项⽬的基本信息、功能特性、项⽬结构等

├── build
│  └── Dockerfile      # Dockerfile⽂件，封装了项⽬的构建镜像命令

├── cmd

│  ├── api
│  │  └── server.go    # 项⽬的主⼊⼝⽂件，负责启动项⽬的服务

│  ├── gen
│  │  └── generate.go  # 项⽬的代码⽣成⽂件，负责⽣成Mysql ddl model的代码
│  └── main.go         # 项⽬的主⼊⼝⽂件，负责启动项⽬的服务
├── common             # 项⽬的公共模块，包含了项⽬的公共函数、常量、结构体等

│  ├── tenant.go
├── config             # 项⽬的配置⽂件，包含了项⽬的配置信息、环境变量等

│  ├── adapterconf

│  │  └── Dev.yaml

│  ├── config.go

│  ├── iam.go

│  └── init.go

├── config.yaml
├── ddl                 # 项⽬的数据库⽂件，包含了项⽬的数据库表结构定义

│  └── init.ddl

├── go.mod

├── go.sum
├── idl                 # 项⽬的接⼝定义⽂件，包含了项⽬的接⼝定义和请求参数等

│  ├── base.thrift

│  ├── server.thrift

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

31/38

│
2026/1/30 22:27

├

SSO 适配 - HiAgent Document

│  └── sync.thrift
├── manifests           # 项⽬的部署⽂件，包含了项⽬的部署配置和脚本等

│  └── iam-adapter

│      ├── Chart.yaml

│      ├── templates

│      │  ├── NOTES.txt

│      │  ├── _helpers.tpl

│      │  ├── app

│      │  │  ├── _helpers.tpl

│      │  │  ├── deployment.yaml

│      │  │  ├── hpa.yaml

│      │  │  └── service.yaml

│      │  ├── config.yaml

│      │  └── rbac.yaml

│      ├── values.yaml

│      └── vecompass-override.yaml

├── pkg
│  ├── cronjob         # 项⽬的定时任务模块，包含了项⽬的定时任务定义和执⾏逻辑

│  │  ├── init.go

│  │  ├── model.go

│  │  └── sync_job.go

│  ├── db
│  │  ├── gen          # 数据库model ⽣成代码，包含了项⽬的数据库访问函数和结构体定义，不需要变动

│  │  ├── init.go

│  │  └── model
│  ├── handler         # 项⽬的接⼝处理模块，包含了项⽬的接⼝处理函数和结构体定义

│  │  ├── callback.go

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

│

│

├

j b

32/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

│  │  ├── run_job.go

│  │  ├── validate.go

│  ├── log

│  │  └── log.go
│  └── service         # 服务调⽤的包，主要包含对iam的调⽤

│      └── iam

└── thrift_gen

配置与开发

go 1.22 以上。可直接编译运⾏，或基于 makefile 进⾏构建。 IDE 建议以 goland 进⾏开发。服务默认端⼝为 6789，NodePort

为 30002. 配置⽂件:config/adapterconf/Dev.yaml

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

33/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

34/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

Server:

  Port: 6789

  EnablePprof: false

Log:

  Level: info

  Mode: dev
#如果不需要同步组织机构，则SyncOrg⾥边的不⽤配置值

IsNeedSyncOrg: false

DefaultTenant: dev

SSO:

  HiAgentWebCallback: "https://hiagent.example.internal/api/auth/callback"

  HiAgentOrigin: "https://hiagent.example.internal"

  TokenURL: "http://127.0.0.1:18080/token"

  UserInfoURL: "http://127.0.0.1:18080/user_info"

SyncOrg:

  RootNode: "1101642,1101644"

  SyncCronTime:  ""

  SpecialHandlingNode: ""

  Mysql:

    Endpoints: database.example.internal:3306

    User: root

    Password: ""

    DBName: iam

    ReadTimeout: "10s"

    Charset: utf8mb4

  IAM:

    Host: 127.0.0.1:8000
hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

35/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

    Region: cn-north-1

    Service: iam

项⽬根⽬录下增加 .env ⽂件，⽤于配置环境变量。

MYSQL_PASSWORD=""

helm chart 配置变更:chart 配置在 manifests/iam-adapter/下(需要学习 helm 基础) 配置⽂件定义：manifests/iam-

adapter/values.yaml config 代码块 覆写⽂件定义（⽤于部署覆盖配置）：manifests/iam-adapter/vecompass-override.yaml

测试⽤例（验证⽅法）

直接在客户环境进⾏ SSO 验证 sso 需要在 adapter 完成开发后，在 HiAgent 租户管理⻚⾯，进⾏ CAS 配置

部署⽅式

请参考说明，完成服务部署 镜像构建通过 makefile 命令进⾏执⾏

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

36/38

2026/1/30 22:27

SSO 适配 - HiAgent Document

make build

chart 包部署，通过 helm 进⾏部署⾄对应集群环境。部署前确认好镜像的地址以及 chart 配置

# 安装，项⽬根⽬录下执⾏，命名空间和kubeconfig 配置视具体情况⽽定

helm install iam-adapter -n vke-system manifest/iam-adapter --kubeconfig ~/.kube/{kubeconfig} -debug
# 更新

helm upgrade iam-adapter -n vke-system manifest/iam-adapter --kubeconfig ~/.kube/{kubeconfig} -debug
# 删除

helm uninstall iam-adapter -n vke-system manifest/iam-adapter --kubeconfig ~/.kube/{kubeconfig} -debug

HiAgent 配置更新及影响范围

对 HiAgent 平台功能⽆影响

联系⼈

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

37/38

2026/1/30 22:27

上⼀⻚

SSO 适配 - HiAgent Document

下⼀⻚

⾃有渠道接⼊-开发⼿册（v2.2.0 及以上版本）

知识库替换⾃定义解析服务（v2.2.0 及后续版本）

hiagent.deyunai.com:32300/platform/doc/development-guide/sso-adaptation

38/38
