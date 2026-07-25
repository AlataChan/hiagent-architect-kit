---
title: "组织信息同步"
summary: "组织信息同步配置"
tags: ["HiAgent", "organization", "sync"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

组织信息同步 - HiAgent Document
⽂档中⼼
组织信息同步

背景

部分客户需要将组织信息同步⾄ HiAgent。我们借助 iam-adapter 实现组织同步，以此避免修改 HiAgent 代码以对接⾮标准化

需求。

IMPORTANT 适⽤于 HiAgent 1.6.0 之后的版本，sso 透传⽤户 id 在 2.0.0 版本开始⽀持

架构图

iam-adapter 为可插拔组件，与 hiagent 架构解耦。下图重点说明 SSO 流程及组织架构同步流程

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

1/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

组织架构同步流程

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

2/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

3/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

开发指南

代码开发

可直接参考 iam-adapter 项⽬代码：https://code.byted.org/epscp/iam-adapter

↗

 外部伙伴代码获取：

👉  注意事项：

1. 上⾯ zip 包代码为 master 分⽀代码，随迭代可能会有兼容更新，不影响⽼版本使⽤

2. 若涉及 SSO 代码开发，则需要完成开发后。将镜像提供⾄字节，进⾏内部镜像漏洞扫描。仅组织架构同步，⽆代码变更，⽆

需漏扫。

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

4/19

2026/1/30 22:28

功能特性

组织信息同步 - HiAgent Document

⽀持 SSO adapter，提供标准的 CAS 对接模版代码，开发⼈员可基于模版快速开发 SSO 对接代码

具备组织架构同步的能⼒，包含了临时表-> ⽣成表的数据同步定时任务

项⽬结构

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

5/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

6/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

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

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

7/19

│
2026/1/30 22:28

├

组织信息同步 - HiAgent Document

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

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

│

│

├

j b

8/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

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

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

9/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

10/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

Server:

  Port: 6789

  EnablePprof: false

Log:

  Level: info

  Mode: dev
#如果不需要同步组织机构，则SyncOrg⾥边的不⽤配置值

IsNeedSyncOrg: false
# 是否同步⽤户、组织ID

IsSyncID: false

DefaultTenant: dev

SSO:

  HiAgentWebCallback: "https://hiagent.example.internal/api/auth/callback"

  HiAgentOrigin: "https://hiagent.example.internal"

  TokenURL: "http://127.0.0.1:18080/token"

  UserInfoURL: "http://127.0.0.1:18080/user_info"

SyncOrg:
  RootNode: "" #默认为空即可
  SyncCronTime:  "" #定时任务表达式
  SpecialHandlingNode: "" # 默认为空
  Mysql: # 临时表mysql地址

    Endpoints: database.example.internal:3306

    User: root

    Password: ""

    DBName: iam

    ReadTimeout: "10s"

    Charset: utf8mb4

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

11/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

  IAM: #top访问地址

    Host: top-server:8000

项⽬根⽬录下增加 .env ⽂件，⽤于配置环境变量。

MYSQL_PASSWORD=""

helm chart 配置变更:chart 配置在 manifests/iam-adapter/下(需要学习 helm 基础) 配置⽂件定义：manifests/iam-

adapter/values.yaml config 代码块 覆写⽂件定义（⽤于部署覆盖配置）：manifests/iam-adapter/vecompass-override.yaml

👉  组织同步开发说明 仅进⾏组织架构同步时，⽆需进⾏代码改动，重点关注上述标⻩配置。需要在 helm chart 中同步修改上

述配置。

组织架构同步

数据同步当前含三张表：临时⽤户表、临时组织表、临时组织⽤户关系表。表结构定义在 ddl ⽬录下。 其中，临时⽤户表、临时

组织表、临时组织⽤户关系表的数据来源于客户系统，由客户⾃⾏开发对应的写⼊逻辑。 （临时空间表及空间关系表，可视客户

需求来判断是否同步，⾮必要默认不同步） 数据表定义如下：

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

12/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

13/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

create table if not exists tmp_user

(
    id           varchar(64)                                not null comment '唯⼀随机ID'

        primary key,
    created_time timestamp        default CURRENT_TIMESTAMP not null comment '创建时间',

    updated_time timestamp        default CURRENT_TIMESTAMP not null on update CURRENT_TIMESTAMP comment
    tenant_id    varchar(64)      default '0'               not null comment '租户ID',
    user_name    varchar(128)     default ''                not null comment '⽤户名',
    description  varchar(255)     default ''                not null comment 'user描述',
    display_name varchar(255)     default ''                not null comment '展示名、昵称',
    email        varchar(256)     default ''                not null comment '邮箱',
    mobile       varchar(256)     default ''                not null comment '⼿机号',
    source       varchar(16)      default 'Platform'        not null comment '⽤户来源：Platform/CAS/Oauth'
    status       tinyint unsigned default '0'               not null comment '状态 1:active 0:inactive',
    is_deleted   tinyint unsigned default '0'               not null comment '是否删除 1:是 0:否',

    constraint uk_tenant_id_user_name

        unique (tenant_id, user_name)

)
    comment '临时⽤户表';

create table if not exists tmp_organization

(
    id           varchar(64)                            not null comment '唯⼀随机ID'

        primary key,
    created_time timestamp    default CURRENT_TIMESTAMP not null comment '创建时间',
    updated_time timestamp    default CURRENT_TIMESTAMP not null on update CURRENT_TIMESTAMP comment '更新
    name         varchar(128) default ''                not null comment '组织名',

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

14/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

    org_code     varchar(128) default ''                not null comment '组织code',
    tenant_id    varchar(64)  default ''                not null comment '租户id',
    pid          varchar(64)  default ''                not null comment '⽗节点id',
    is_deleted   tinyint      default '0'               not null comment '是否删除 1:是 0:否',

    constraint uk_tenant_id_org_code

        unique (tenant_id, org_code)

)
    comment '临时组织表';

create table if not exists tmp_org_user_relation

(
    id           varchar(64)                           not null comment '唯⼀随机ID'

        primary key,
    created_time timestamp   default CURRENT_TIMESTAMP not null comment '创建时间',
    updated_time timestamp   default CURRENT_TIMESTAMP not null on update CURRENT_TIMESTAMP comment '更新时
    org_id       varchar(64)                           not null comment '组织id',
    user_id      varchar(64) default ''                not null comment '⽤户id',
    tenant_id    varchar(64) default ''                not null comment '租户ID'

)
    comment '临时⽤户组织关系表';

表字段说明

tmp_user:

id: 唯⼀随机 ID，必填（该 id 直接⽤客户业务系统中⽤户 id 填写）

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

15/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

user_name: ⽤户名，必填，唯⼀

tenant_id: 租户 ID，必填。该信息可从客户部署的 HiAgent 环境中进⾏获取当前租户 ID

display_name: 展示名，必填

source: ⽤户来源，必填，默认 CAS

status: ⽤户状态，必填，默认 1

is_deleted: 是否删除，必填，默认 0

tmp_organization:

id: 唯⼀随机 ID，必填（该 id 直接⽤客户业务系统中组织 id 填写）

name: 组织名，必填

org_code: 组织 code，必填，唯⼀

tenant_id: 租户 ID，必填。该信息可从客户部署的 HiAgent 环境中进⾏获取当前租户 ID

pid: ⽗节点 id，必填 (根节点 pid 为空)

is_deleted: 是否删除，必填，默认 0

tmp_org_user_relation:

id: 唯⼀随机 ID(该 id ⾮必填，可数据库⾃增)

org_id: 组织 id，必填

user_id: ⽤户 id，必填

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

16/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

tenant_id: 租户 ID，必填。该信息可从客户部署的 HiAgent 环境中进⾏获取当前租户 ID

同步处理逻辑：

1. 创建临时表，确定临时表创建所在库。可以在 iam 库中新建，或者由客户⾃⾏创建临时表，并提供数据库访问地址。 若在

iam 中创建临时表，则写⼊数据时，⽤户数据不带⼿机号和邮箱两个字段。

2. 临时表数据写⼊，该部分涉及到客户系统表数据适配并写⼊我们临时表，牵扯到客户⾃身的业务逻辑。由客户侧⾃⾏完成。

3. 配置定时任务，通过修改 config.yaml ⽂件，配置定时任务的执⾏时间。配置⽂件中 SyncCronTime 字段为配置定时任务。

测试⽤例（验证⽅法）

直接在客户环境进⾏组织同步验证 组织架构同步后，可在数据库中或 HiAgent 租户管理⻚⾯组织管理中进⾏查看同步到的数据

部署⽅式

镜像构建通过 makefile 命令进⾏执⾏

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

17/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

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

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

18/19

2026/1/30 22:28

组织信息同步 - HiAgent Document

上⼀⻚

触发器解耦&回调接⼊⽅案

HiAgent 发布对接三⽅审批系统

下⼀⻚

hiagent.deyunai.com:32300/platform/doc/development-guide/organizational-information-synchronization

19/19
