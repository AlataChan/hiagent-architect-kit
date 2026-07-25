---
title: "空间、用户组织管理接口"
summary: "空间和用户管理 API"
tags: ["HiAgent", "api", "workspace"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

空间、⽤户组织管理接⼜ - HiAgent Document
空间、⽤户组织管理接⼝
API ⽂档
服务：iam

该服务名称⽤来指定 top 的 service header

API 列表概览

CreateCAS: 创建 cas UpdateCAS: 更新 cas CheckLDAPConnection: 检查 ldap 连通性 CreateLDAP: 创建 ldap

UpdateLDAP: 修改 ldap CreateOAuth: 创建 oauth UpdateOAuth: 修改 oauth ListTenantIDP: 获取 idp 列表

DeleteTenantIDP: 删除 idp GetTenantIDP: 获取 idp 详情 CreateCASForTenant: 创建 cas UpdateCASForTenant: 更新 cas

CreateLDAPForTenant: 创建 ldap UpdateLDAPForTenant: 修改 ldap CreateOAuthForTenant: 创建 oauth

UpdateOAuthForTenant: 修改 oauth ListTenantIDPForTenant: idp 列表 DeleteTenantIDPForTenant: 删除 idp

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

1/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

GetTenantIDPForTenant: 获取 idp 详情 Login: 登录 SSOLogin: sso 登录 RefreshStsToken: 刷新 token 接⼝ VerifyCaptcha:

校验验证码 UpdateSystemLoginScheme: 修改登录配置 GetScheme: 获取登录配置 CheckIdentityAuth: 旁路鉴权

GetSignedKey: 旁路鉴权：获取签名后的 key 值 UpsertLicense: 更新或创建 license GetLicense: 获取 license

GetLicenseQuota: 获取 license 配额 GetLicenseUID: 获取 license uid GetLicenseCode: 获取 license 产品编码

CreateTenant: 创建租户 UpdateTenant: 更新租户 ListTenant: 获取租户列表 ListTenantByIds: 通过 ids 获取租户列表

GetTenant: 获取租户详情 DeleteTenant: 删除租户 CheckTenantExist: 检查租户是否存在 ListTenantByStatus: 通过 status 获

取租户列表 CheckTenantValid: 检查租户是否有效 GetTenantSupportProducts: 获取租户⽀持的产品列表

CheckMobileValidate: 检查⼿机号是否合法 CreateUser: 创建⽤户 UpsertUser: 创建⽤户 UpdateUser: 更新⽤户

UpdateUserStatus: 更新⽤户状态 ListUser: 获取⽤户列表 ListUserForAdmin: 获取⽤户列表（管理员） CheckUserExist: 检查

⽤户是否存在 GetUser: 获取⽤户详情 GetUserForAdmin: 获取⽤户详情（管理员） DeleteUser: 删除⽤户

ResetUserPassword: 重置⽤户密码 UpdateUserPassword: 更新⽤户密码 CheckUserLimit: 检查⽤户是否超过配额

GetSelfInfo: 获取⽤户⾃身信息 UpdateSelfInfo: 更新⽤户⾃身信息 BatchGetUsers: 批量获取⽤户 CheckUserAdmin: 检查⽤

户是否为管理员 GetUsersInner: 获取⽤户（服务接⼝） AddUserToOrg: 添加⽤户⾄组织 AddUserToUserGroup: 添加⽤户⾄

⽤户组 BatchCreateUser: 批量创建⽤户 BatchUpdateUserRole: 批量更新⽤户⻆⾊ CreateQuota: 创建配额 UpdateQuota: 更

新配额 ListQuota: 获取配额列表 GetQuota: 获取配额详情 DeleteQuota: 删除配额 GetTenantQuotaLimit: 获取租户配额限制

GetTenantQuota: 获取租户配额 ListService: 获取 service 列表 GetService: 获取 service 详情 UpdateService: 更新 service

DeleteService: 删除 service CreateService: 创建 service ListAction: 获取 action 列表 GetAction: 获取 action 详情

UpdateAction: 更新 action DeleteAction: 删除 action CreateAction: 创建 action GetActionResource: 获取 action resource

列表 ListResource: 获取资源列表 GetResource: 获取资源详情 DeleteResource: 删除资源 CreateResource: 创建资源

ListPolicy: 获取策略列表 GetPolicy: 获取策略详情 UpdatePolicy: 更新策略 DeletePolicy: 删除策略 CreatePolicy: 创建策略

ListPolicyIdentityRelation: 获取策略主体绑定关系 GetPolicyIdentityRelation: 获取策略主体绑定关系详情

DeletePolicyIdentityRelation: 删除策略主体绑定关系 CreatePolicyIdentityRelation: 创建策略主体绑定关系 ListAccessKey:

获取秘钥列表 ListAccessKeyInner: 获取秘钥列表（服务调⽤） GetAccessKey: 获取秘钥详情 UpdateAccessKey: 更新秘钥

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

2/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UpdateAccessKeyStatus: 更新秘钥状态 DeleteAccessKey: 删除秘钥 CreateAccessKey: 创建秘钥 ListRole: 获取⻆⾊列表

GetRole: 获取⻆⾊详情 UpdateRole: 更新⻆⾊ DeleteRole: 删除⻆⾊ CreateRole: 创建⻆⾊ CreateCustomRole: 创建⾃定义⻆

⾊ UpdateCustomRole: 更新⾃定义⻆⾊ UpdateCustomRoleResource: 更新⾃定义⻆⾊资源 DeleteCustomRole: 删除⾃定义

⻆⾊ GetRoleWithResource: 获取⻆⾊资源 ListCustomRole: 获取⾃定义⻆⾊列表 ListSystemRole: 获取⾃定义⻆⾊详情

ListUserResources: 空间管理员列出所有能够添加的⻆⾊名称 CheckRoleExist: 检查⻆⾊是否存在 ListWorkspaceResource:

获取空间资源 GetWorkspaceMemberResource: 获取空间成员的资源 ListRoleIdentityRelation: 获取⻆⾊主体绑定关系列表

GetRoleIdentityRelation: 获取⻆⾊主体绑定关系 DeleteRoleIdentityRelation: 删除⻆⾊主体绑定关系

CreateRoleIdentityRelation: 创建⻆⾊主体绑定关系 SetDefaultRole: 设置默认⻆⾊ ListDefaultRole: 列出默认⻆⾊

ListMemberResource: 获取空间成员的授予的资源 CreateOrg: 创建组织 UpdateOrg: 更新组织 DeleteOrg: 删除组织

GetOrgTree: 获取组织树 GetOrg: 获取组织 BatchGetOrg: 批量获取组织 CreateOrgWorkspace: 创建组织空间关系

DeleteOrgWorkspace: 删除组织空间关系 MoveOrgWorkspace: 更新组织空间关系 GetOrgWorkspaceRel: 获取组织空间关系

CheckOrgExist: 检查组织是否存在 UpdateUserOrgList: 更新⽤户组织关系列表 UpdateOrgUserList: 更新组织⽤户关系列表

DeleteOrgUserList: 删除组织⽤户关系列表 MoveOrgUserList: 移动组织⽤户关系 GetOrgIDsByWorkspaceID: 通过空间 id 获

取组织 id 列表 BatchGetOrgIDsByWorkspaceIDs: 通过空间 id 列表获取组织 id 列表 ListOrgIDByUserID: 通过⽤户 id 获取组

织 id 列表 ListAllChildByPID: 通过 id 获取所有⼦节点 CreateWorkspace: 创建⼯作空间 CreateWorkspaceForAdmin:

UpdateWorkspace: 更新⼯作空间 UpdateWorkspaceForAdmin: UpdateWorkspaceStatus: 更新⼯作空间状态

ListWorkspace: 查询⼯作空间列表 ListAllWorkspace: 列出所有⼯作空间，不考虑成员权限 GetWorkspace: 查询⼯作空间详情

DeleteWorkspace: 删除⼯作空间 DeleteWorkspaceForAdmin: AddMemberToWorkspace: 添加⼯作空间成员

RemoveMemberFromWorkspace: 移除⼯作空间成员 UpdateMemberAuth: 编辑⼯作空间成员权限 GetWorkspaceAuths: 获

取⼯作空间权限 CheckWorkspace: 检查⼯作空间名称是否重复 CheckWorkspaceSafelyDeletable: 检查⼯作空间是否可以安

全删除 ListWorkspaceMember: 查询⼯作空间成员列表 CreatePersonalWorkspace: 创建个⼈空间 ListOrgWorkspaceRel: 根

据组织查询已授权空间列表,⽀持分⻚ InternalBatchGetWorkspace: !!Deprecated: 内部接⼝：批量查询⼯作空间详情

BatchGetWorkspaceInner: 内部接⼝：批量查询⼯作空间详情 ListWorkspaceParentOrgs: 查询空间关联的组织以及⽗节点组

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

3/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

织 IsWorkspaceMember: 查询⽤户是否是某个空间成员 CreateBatchTask: 创建批量任务 UpdateBatchTask: 更新批量任务

GetBatchTask: 获取批量任务 ExecuteBatchTask: 执⾏批量任务 DeleteBatchTask: 删除批量任务 ListBatchTask: 获取批量任

务 ExecuteSubTask: 执⾏⼦任务 ListUserTask: 获取⽤户导⼊任务列表 ListRemoteUserTask: 获取身份映射⽤户列表

ImportUser: 批量导⼊⽤户 ImportRemoteUser: 批量导⼊身份映射⽤户 ListAuditRecord: 获取审计⽇志记录

UploadRemoteUser: 批量导⼊关联⽤户 BatchDeleteRemoteUser: 移除关联⽤户 ListRemoteUser: 列出⽤户关联租户

GetTenantRemoteConfig: 创建配置项 UpdateTenantRemoteConfig: 创建配置项 CreateConfig: 创建配置项 UpdateConfig:

修改配置项 DeleteConfig: 删除配置项 GetConfig: 获取配置项 ListConfig: 获取配置项列表 CreateLarkConfig: 创建⻜书配置项

UpdateLarkConfig: 修改登录配置 GetLarkConfig: 获取⻜书配置项 IsLarkEnable: 普通⽤户检查⻜书配置是否打开

DeleteLarkConfig: 删除⻜书配置项 GetStatisticInfo: 获取租户/workspace 维度统计信息 GetLicenseStatistic: 获取 license

统计信息 BatchGetStatisticInfo: 批量获取租户/workspace 统计总量 ReportStatistic: 上报租户/workspace 维度统计信息

GetStatisticDetailInfo: 获取指定资源详情统计图表 BatchGetStatisticTotal: 获取指定资源详情统计总量

GetTopStatisticDetailInfo: 获取资源 top5 详情统计总量 ReportResourceStatistic: 上报资源详情统计信息

ReportTokenStatistic: 上报 token 详情统计信息 GetTokenStatisticDetail: 获取指定模型 token 详情统计图表

BatchGetTokenStatisticTotal: 获取指定模型 token 资源详情统计总量 GetTopTokenStatistic: 获取 token top5 详情统计总量

ReportPageView: 上报⻚⾯访问信息 ReportUserVisitDataInner: 上报⽤户访问信息 GetTopNData: 获取 top n 数据

GetDailyStatistic: 获取 uv、pv 统计信息 BatchGetDailyStatisticTotal: 批量获取 uv、pv 统计信息 CheckUserGroup: 检查⽤

户组是否存在 CreateUserGroup: 创建⽤户组 UpdateUserGroup: 更新⽤户组 DeleteUserGroup: 删除⽤户组 ListUserGroup:

获取⽤户组列表 CreateGroupMember: 创建⽤户组实体绑定关系 RemoveGroupMember: 删除⽤户组实体绑定关系

ListGroupMember: 获取⽤户组实体绑定关系列表 ListUserIDByGroupID: 通过⽤户组 id 获取⽤户 id 列表

ListGroupIDByUserID: 通过⽤户 id 获取⽤户组 id 列表 ListGroupIDByOrgIDs: 通过组织 id 获取⽤户组 id 列表

BatchGetGroupByIDs: 通过⽤户组 id 列表获取⽤户组信息列表 GetApprovalConfig: 获取审批配置 UpdateApprovalConfig: 更

新审批配置 CreateApproval: 创建审批单 ApproveApproval: 通过审批 RejectApproval: 驳回审批 RevokeApproval: 撤回审批

RecreateApproval: 再次提交审批 ListCommittedApproval: 获取我提交的审批单 ListRequestApproval: 获取我的请求审批单

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

4/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

GetApprovalDetail: 获取审批单详情 ConfirmApproval: 确认审批单，业务⽅收到审批通过的消息，处理完业务逻辑，调⽤该接

⼝确认审批单 HasInProgressApproval: 审批单是否存在未完成的审批 ApprovalExternalCallback: 审批回调 CreateLabel: 创建

标签 UpdateLabel: 更新标签 DeleteLabel: 删除标签 ListLabel: 获取标签列表 ListLabelForAdmin: 获取标签列表（管理员⽤）

ListLabelType: 获取标签类型列表 CheckLabelExist: 标签是否存在 UpdateLabelRef: 更新标签引⽤ DeleteLabelRef: 删除标签

引⽤ BatchUpdateLabelRef: 批量更新标签引⽤ CreateTokenPackage: 创建 Token 包 UpdateTokenPackage: 更新 Token 包

GetTokenPackage: 获取 Token 包 ListTokenPackages: 列出 Token 包 ListTokenPackagesForAdmin: 运营端列出 Token 包

DeleteTokenPackage: 删除 Token 包 ReportTokenConsumption: 上报 Token 消耗量 GetTenantTokenPackageInner: 获取租

户消耗量 CheckTenantTokenPackage: 检查租户 Token 包是否存在 CreateAnnouncement: 创建公告

UpdateAnnouncement: 更新公告状态 ListAnnouncement: 列出公告 GetLatestAnnouncement: 获取最新公告 UpsertConfig:

更新配置（管理后台） BatchUpsertConfig: ⻚⾯批量更新配置（管理后台） GetConfigByModuleForAdmin: 获取配置（管理

后台） GetConfigByModule: 获取模块配置（服务） GetConfigValue: 获取配置（服务） BatchGetConfigValue: 批量获取配置

（服务） GetCloudServerConfig: 获取云服务配置（普通⽤户访问指定配置） GetIamConfig: 获取 IAM 配置（普通⽤户访问指

定配置）

API 接⼝

创建 cas

Action: CreateCAS Method: Post 请求 (idp.CreateCASRequest):

参数

Name

类型

string

是否必填

说明

true

cas连接名称，唯⼀

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

5/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

LoginUrl

LogoutUrl

ValidateUrl

string

string

string

TenantName

string

UserNameField

string

DisplayNameField

string

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

true

true

true

true

true

true

登录地址

登出地址

校验地址

租户名称

⽤户名字段

显示名字段

false

是否强制开启 sso

false

⽤户 ID 字段

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.CreateCASResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

6/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

更新 cas

Action: UpdateCAS Method: Post 请求 (idp.UpdateCASRequest):

参数

Id

Name

LoginUrl

LogoutUrl

ValidateUrl

Status

类型

string

string

string

string

string

i32

是否必填

说明

true

主键id

false

连接名

false

登录地址

false

登出地址

false

校验地址

false

状态

UserNameField

string

false

⽤户名字段

DisplayNameField

string

false

显示名字段

ForceSSO

bool

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

7/245

2026/1/30 22:26

UserIDField

EmailField

string

string

TelephoneField

string

空间、⽤户组织管理接⼜ - HiAgent Document

false

是否强制开启 sso

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.UpdateCASResponse):

参数

类型

是否必填

说明

检查 ldap 连通性

Action: CheckLDAPConnection Method: Post 请求 (idp.CheckLDAPConnectionRequest):

参数

URL

类型

是否必填

说明

string

true

连接地址

IDPType

string

true

idp类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

8/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

IsSecure

string

true

是否加密

Certificate

string

true

证书信息

Account

string

true

LDAP账号

Pass

DN

string

true

string

true

密码

DN

UserClass

string

true

⽤户类

UserIdentity

string

true

⽤户身份

UserEmail

string

false

⽤户邮箱

UserTel

string

false

⽤户电话

响应 (idp.CheckLDAPConnectionResponse):

参数

类型

是否必填

说明

创建 ldap

Action: CreateLDAP Method: Post 请求 (idp.CreateLDAPRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

9/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

Name

URL

IDPType

IsSecure

Certificate

Account

Pass

DN

UserClass

类型

string

string

string

string

string

string

string

string

string

UserIdentity

string

UserEmail

UserTel

string

string

是否必填

说明

true

true

true

true

true

true

true

true

true

true

连接名

连接地址

认证类型

是否加密

证书信息

LDAP账户

密码

DN

⽤户类

⽤户身份

false

⽤户邮箱

false

⽤户电话

TenantName

string

true

租户名称

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

10/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserNameField

string

false

⽤户名字段

DisplayNameField

string

false

显示名字段

ForceSSO

bool

false

UserIDField

string

false

是否强制开启 sso⽤户 ID 字段

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.CreateLDAPResponse):

参数

类型

是否必填

说明

修改 ldap

Action: UpdateLDAP Method: Post 请求 (idp.UpdateLDAPRequest):

参数

Id

类型

string

是否必填

说明

true

主键id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

11/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Account

string

false

LDAP账号

Pass

DN

string

string

false

密码

false

DN

UserClass

string

false

⽤户类

UserIdentity

string

false

⽤户身份

UserEmail

string

false

⽤户邮箱

UserTel

string

false

⽤户电话

Name

string

false

连接名

Status

i32

false

状态

ForceSSO

bool

false

UserIDField

string

false

是否强制开启 sso

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.UpdateLDAPResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

12/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建 oauth

Action: CreateOAuth Method: Post 请求 (idp.CreateOAuthRequest):

参数

Name

ClientId

类型

string

string

ClientSecret

string

RedirectUri

Scope

string

string

AuthorizeUri

string

TokenUri

UserinfoUri

LogoutUri

string

string

string

是否必填

说明

true

true

true

true

true

true

true

true

true

连接名

clientId

client密钥

转发地址

范围

认证地址

token地址

⽤户信息地址

登录地址

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

13/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantName

string

true

租户名称

CheckState

bool

false

是否校验 State

GetUserWay

string

UserNameField

string

DisplayNameField

string

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

false

true

true

false

⽤户名字段

显示名字段

false

是否强制开启 sso

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.CreateOAuthResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

14/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

修改 oauth

Action: UpdateOAuth Method: Post 请求 (idp.UpdateOAuthRequest):

参数

Id

Name

ClientId

类型

string

string

string

是否必填

说明

true

主键id

false

连接名

false

clientId

ClientSecret

string

false

client密钥

RedirectUri

Scope

string

string

false

转发地址

false

范围

AuthorizeUri

string

false

认证地址

TokenUri

UserinfoUri

string

string

false

toekn地址

false

⽤户信息地址

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

15/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Status

i32

false

状态

LogoutUri

string

false

登出地址

CheckState

bool

false

是否校验 State

GetUserWay

string

false

UserNameField

string

false

⽤户名字段

DisplayNameField

string

false

显示名字段

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

false

false

是否强制开启 sso

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

响应 (idp.UpdateOAuthResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

16/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

获取 idp 列表

Action: ListTenantIDP Method: Post 请求 (idp.ListTenantIDPRequest):

参数

Limit

Offset

类型

是否必填

说明

i64

i64

true

true

限制数

偏移量

Query

string

false

账号名称 idp 名称同时模糊，⽀持模糊搜

Status

i32

false

状态 1. 表示已启⽤ 0 表示已关闭

IdpType

string

false

idp 类型过滤, ldap/ 可以同时搜索出 ldap/ad 数据， oauth/cas 过滤对应数据

TenantName

string

false

TenantName 租户名称精确匹配

响应 (idp.ListTenantIDPResponse):

参数

类型

是否必填

说明

Limit

i64

false

限制数

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

17/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Offset

i64

false

偏移量

Total

i64

false

总数

List

list[idp.TenantIDP]

false

删除 idp

Action: DeleteTenantIDP Method: Post 请求 (idp.TenantIDPIdRequest):

参数

类型

是否必填

说明

Id

string

true

唯⼀标识

响应 (idp.TenantIDPIdResponse):

参数

类型

是否必填

说明

获取 idp 详情

Action: GetTenantIDP Method: Post 请求 (idp.TenantIDPIdRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

18/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Id

string

true

唯⼀标识

响应 (idp.GetTenantIDPResponse):

参数

类型

是否必填

说明

Cas

idp.ThirdIDPCas

false

LDAP

idp.ThirdIDP

false

Oauth

idp.ThirdIDPOAuth

false

创建 cas

Action: CreateCASForTenant Method: Post 请求 (idp.CreateCASForTenantRequest):

参数

Name

LoginUrl

LogoutUrl

ValidateUrl

类型

string

string

string

string

是否必填

说明

true

true

true

true

cas连接名称，唯⼀

登录地址

登出地址

校验地址

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

19/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserNameField

string

DisplayNameField

string

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

⽤户名字段

显示名字段

true

true

false

false

是否强制开启 sso⽤户 ID 字段

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (idp.CreateCASResponse):

参数

类型

是否必填

说明

更新 cas

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

20/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateCASForTenant Method: Post 请求 (idp.UpdateCASForTenantRequest):

参数

Id

Name

LoginUrl

LogoutUrl

ValidateUrl

Status

类型

string

string

string

string

string

i32

是否必填

说明

true

主键id

false

连接名

false

登录地址

false

登出地址

false

校验地址

false

状态

UserNameField

string

false

⽤户名字段

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

false

是否强制开启 sso

false

false

false

CustomParams

list[idp.CustomParam]

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

21/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

DisplayNameField

string

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

Top

base.TopParam

false

响应 (idp.UpdateCASResponse):

参数

类型

是否必填

说明

创建 ldap

Action: CreateLDAPForTenant Method: Post 请求 (idp.CreateLDAPForTenantRequest):

参数

Name

URL

IDPType

IsSecure

类型

string

string

string

string

是否必填

说明

true

true

true

true

连接名

连接地址

认证类型

是否加密

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

22/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Certificate

Account

Pass

DN

UserClass

string

string

string

string

string

UserIdentity

string

UserEmail

UserTel

string

string

true

true

true

true

true

true

证书信息

LDAP账户

密码

DN

⽤户类

⽤户身份

false

⽤户邮箱

false

⽤户电话

UserNameField

string

false

⽤户名字段

DisplayNameField

string

false

显示名字段

ForceSSO

bool

false

UserIDField

string

false

是否强制开启 sso

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

23/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

Top

base.TopParam

false

响应 (idp.CreateLDAPResponse):

参数

类型

是否必填

说明

修改 ldap

Action: UpdateLDAPForTenant Method: Post 请求 (idp.UpdateLDAPForTenantRequest):

参数

Id

类型

string

是否必填

说明

true

主键id

Account

string

false

LDAP账号

Pass

DN

string

string

false

密码

false

DN

UserClass

string

false

⽤户类

UserIdentity

string

false

⽤户身份

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

24/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserEmail

string

false

⽤户邮箱

UserTel

string

false

⽤户电话

Name

string

false

连接名

Status

i32

false

状态

ForceSSO

bool

false

UserIDField

string

false

是否强制开启 sso

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

Top

base.TopParam

false

响应 (idp.UpdateLDAPResponse):

参数

类型

是否必填

说明

创建 oauth

Action: CreateOAuthForTenant Method: Post 请求 (idp.CreateOAuthForTenantRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

25/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

Name

ClientId

ClientSecret

RedirectUri

Scope

AuthorizeUri

TokenUri

UserinfoUri

LogoutUri

CheckState

GetUserWay

类型

string

string

string

string

string

string

string

string

string

bool

string

是否必

填

说明

true

连接名

true

clientId

true

client密钥

true

转发地址

true

范围

true

认证地址

true

token地址

true

⽤户信息地址

true

登录地址

false

是否校验 State

false

UserNameField

string

true

⽤户名字段

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

26/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

DisplayNameField

string

true

显示名字段

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

false

false

是否强制开启 sso

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

AuthorizationHeader

bool

false

token 请求是否需要加上 AuthorizationHeader，

base64 (clientid:clientsecret)

Top

base.TopParam

false

响应 (idp.CreateOAuthResponse):

参数

类型

是否必填

说明

修改 oauth

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

27/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateOAuthForTenant Method: Post 请求 (idp.UpdateOAuthForTenantRequest):

参数

Id

Name

ClientId

ClientSecret

RedirectUri

Scope

AuthorizeUri

TokenUri

UserinfoUri

Status

LogoutUri

类型

string

string

string

string

string

string

string

string

string

i32

string

是否必

填

说明

true

主键id

false

连接名

false

clientId

false

client密钥

false

转发地址

false

范围

false

认证地址

false

toekn地址

false

⽤户信息地址

false

状态

false

登出地址

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

28/245

2026/1/30 22:26

CheckState

GetUserWay

bool

string

空间、⽤户组织管理接⼜ - HiAgent Document

false

是否校验 State

false

UserNameField

string

false

⽤户名字段

DisplayNameField

string

false

显示名字段

ForceSSO

UserIDField

EmailField

bool

string

string

TelephoneField

string

false

false

是否强制开启 sso

false

false

CustomParams

list[idp.CustomParam]

false

CustomMethod

map[string, string]

false

FilterRule

map[string, string]

false

key 是 TenantMember,TenantVisitor

AuthorizationHeader

bool

false

token 请求是否需要加上 AuthorizationHeader，

base64 (clientid:clientsecret)

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

29/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (idp.UpdateOAuthResponse):

参数

类型

是否必填

说明

idp 列表

Action: ListTenantIDPForTenant Method: Post 请求 (idp.ListTenantIDPForTenantRequest):

参数

类型

Limit

Offset

i64

i64

是否必

填

true

true

说明

限制数

偏移量

Query

string

false

账号名称 idp 名称同时模糊，⽀持模糊搜

Status

i32

false

状态 1. 表示已启⽤ 0 表示已关闭

IdpType

string

false

Top

base.TopParam

false

响应 (idp.ListTenantIDPResponse):

idp 类型过滤, ldap/ 可以同时搜索出 ldap/ad 数据， oauth/cas 过滤对应

数据

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

30/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Limit

i64

false

限制数

Offset

i64

false

偏移量

Total

i64

false

总数

List

list[idp.TenantIDP]

false

删除 idp

Action: DeleteTenantIDPForTenant Method: Post 请求 (idp.TenantIDPIdForTenantRequest):

参数

类型

是否必填

说明

Id

string

true

唯⼀标识

Top

base.TopParam

false

响应 (idp.TenantIDPIdResponse):

参数

类型

是否必填

说明

获取 idp 详情

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

31/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetTenantIDPForTenant Method: Post 请求 (idp.TenantIDPIdForTenantRequest):

参数

类型

是否必填

说明

Id

string

true

唯⼀标识

Top

base.TopParam

false

响应 (idp.GetTenantIDPResponse):

参数

类型

是否必填

说明

Cas

idp.ThirdIDPCas

false

LDAP

idp.ThirdIDP

false

Oauth

idp.ThirdIDPOAuth

false

登录

Action: Login Method: Post 请求 (login.LoginRequest):

参数

类型

是否必填

说明

TenantName

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

32/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserName

string

Password

string

true

true

ExpireTime

i64

false

ExpireTime expired second, default 3600, max 86400(24h)

Top

base.TopParam

false

响应 (login.LoginResponse):

参数

User

类型

是否必填

说明

user.User

true

StsToken

string

PasswordExpired

bool

FirstLogin

bool

true

true

true

sso 登录

Action: SSOLogin Method: Post 请求 (login.SSOLoginRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

33/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantName

string

true

UserName

string

true

Password

string

false

ExpireTime

i64

false

IDPID

Extra

string

true

string

false

⽤户的邮箱，电话，⼿机等信息，数据结构和数据库⼀致，⽅便动态加载

响应 (login.LoginResponse):

参数

User

类型

是否必填

说明

user.User

true

StsToken

string

PasswordExpired

bool

FirstLogin

bool

true

true

true

刷新 token 接⼝

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

34/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: RefreshStsToken Method: Post 请求 (login.RefreshStsTokenRequest):

参数

类型

是否必填

说明

StsToken

string

true

ExpireTime

i64

false

ExpireTime expired second, default 3600, max 86400(24h)

Top

base.TopParam

false

响应 (login.RefreshStsTokenResponse):

参数

类型

是否必填

说明

StsToken

string

true

校验验证码

Action: VerifyCaptcha Method: Post 请求 (login.VerifyCaptchaRequest):

参数

类型

是否必填

说明

ID

string

false

验证码 id

Solution

string

false

⽤户输⼊信息

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

35/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (login.VerifyCaptchaResponse):

参数

类型

是否必填

说明

Pass

bool

false

是否验证通过

修改登录配置

Action: UpdateSystemLoginScheme Method: Post 请求 (login.UpdateSystemLoginSchemeRequest):

参数

类型

是否必填

说明

AvailableDays

i32

false

ExpiredDurationTime

i32

false

AvailableDays

LoginPeriod

i32

false

ExpiredDurationTime

LoginFailedCount

i32

false

LoginPeriod (optional)

LoginLockoutTime

i32

false

LoginFailedCount (optional)

响应 (login.UpdateSystemLoginSchemeResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

36/245

2026/1/30 22:26

获取登录配置

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetScheme Method: Post 请求 (login.GetSchemeRequest):

参数

类型

是否必填

说明

响应 (login.GetSchemeResponse):

参数

类型

是否必填

说明

AvailableDays

i32

false

ExpiredDurationTime

i32

false

LoginPeriod

i32

false

超时登出时间

LoginFailedCount

i32

false

LoginLockoutTime

i32

false

旁路鉴权

Action: CheckIdentityAuth Method: Post 请求 (login.CheckIdentityAuthRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

37/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantID

string

IdentityID

string

IdentityType

i8

Service

string

Action

string

Version

string

true

true

true

true

true

true

ResourceTrn

list[string]

true

响应 (login.CheckIdentityAuthResponse):

参数

类型

是否必填

说明

Pass

bool

true

Allow

list[string]

true

Deny

list[string]

true

旁路鉴权：获取签名后的 key 值

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

38/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetSignedKey Method: Post 请求 (login.GetSignedKeyRequest):

参数

类型

是否必填

说明

AccessKey

string

true

AuthDate

string

true

Region

string

true

Service

string

true

响应 (login.GetSignedKeyResponse):

参数

类型

是否必填

说明

SignedKey

string

true

IdentityID

string

true

IdentityType

i8

true

TenantID

string

true

更新或创建 license

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

39/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpsertLicense Method: Post 请求 (license.UpsertLicenseRequest):

参数

类型

是否必填

说明

License

string

true

license secreted string

Top

base.TopParam

false

响应 (license.UpsertLicenseResponse):

参数

类型

是否必填

说明

ID

string

true

获取 license

Action: GetLicense Method: Post 请求 (license.GetLicenseRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (license.GetLicenseResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

40/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ID

string

true

License

string

true

获取 license 配额

Action: GetLicenseQuota Method: Post 请求 (license.GetLicenseQuotaRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (license.GetLicenseQuotaResponse):

参数

类型

是否必填

说明

Quotas

list[license.LicenseQuota]

true

License

string

true

获取 license uid

Action: GetLicenseUID Method: Post 请求 (license.GetLicenseUIDRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

41/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (license.GetLicenseUIDResponse):

参数

类型

是否必填

说明

UID

string

true

获取 license 产品编码

Action: GetLicenseCode Method: Post 请求 (license.GetLicenseCodeRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (license.GetLicenseCodeResponse):

参数

类型

是否必填

说明

ProductCode

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

42/245

2026/1/30 22:26

创建租户

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CreateTenant Method: Post 请求 (tenant.CreateTenantRequest):

参数

类型

TenantName

string

DisplayName

string

Email

Mobile

string

string

是否必

填

说明

true

true

TenantName tenant name and map to

user_name

DisplayName tenant display name and map to

user display name

true

Email tenant email and map to user email

false

Mobile tenant mobile and map to user mobile

Status

i8

false

Status tenant status 0: inactive 1: active,

default: 0

TenantCode

Icon

Contact

Password

string

string

string

string

false

TenantCode tenant code

false

Icon tenant icon, default: ""

true

true

Contact tenant contact

Password tenant's sub user password

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

43/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ReservedTenant

bool

false

ProjectValidPeriods

list[tenant.ProjectValidPeriod]

false

是否为预留租户

Quota

list[tenant.TenantQuota]

false

租户模块有效期Quota tenant's quota

ID

Top

string

false

ID tenant id, if not set, will generate a new id

base.TopParam

false

响应 (tenant.CreateTenantResponse):

参数

类型

是否必填

说明

Tenant

tenant.Tenant

true

更新租户

Action: UpdateTenant Method: Post 请求 (tenant.UpdateTenantRequest):

参数

ID

DisplayName

类型

string

string

是否必填

说明

true

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

44/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Email

Mobile

Icon

Contact

Status

Quota

string

string

string

string

i32

false

false

false

false

false

list[tenant.TenantQuota]

false

租户状态 0-禁⽤ 1-启⽤

ProjectValidPeriods

list[tenant.ProjectValidPeriod]

false

Top

base.TopParam

false

租户模块有效期，只需要传更新的

响应 (tenant.UpdateTenantResponse):

参数

类型

是否必填

说明

Tenant

tenant.Tenant

true

获取租户列表

Action: ListTenant Method: Post 请求 (tenant.ListTenantRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

45/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

TenantName

string

false

TenantName filter by tenant name

Status

ExpiredStatus

i8

i8

false

Status filter value: 0: inactive 1: active

false

filter value: 1: to be effective 2: taking effect 3: expired

ListOpt

common.ListOption

false

Top

base.TopParam

false

响应 (tenant.ListTenantResponse):

参数

类型

是否必填

说明

Items

list[tenant.Tenant]

true

Total

i64

true

通过 ids 获取租户列表

Action: ListTenantByIds Method: Post 请求 (tenant.ListTenantByIdsRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

46/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Ids

list[string]

true

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (tenant.ListTenantByIdsResponse):

参数

类型

是否必填

说明

Total

i64

true

Items

list[tenant.Tenant]

true

总数

获取租户详情

Action: GetTenant Method: Post 请求 (tenant.GetTenantRequest):

参数

ID

类型

string

TenantName

string

是否必填

说明

false

false

Top

base.TopParam

false

响应 (tenant.GetTenantResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

47/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Tenant

tenant.Tenant

true

删除租户

Action: DeleteTenant Method: Post 请求 (tenant.DeleteTenantRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (tenant.DeleteTenantResponse):

参数

类型

是否必填

说明

检查租户是否存在

Action: CheckTenantExist Method: Post 请求 (tenant.CheckTenantExistRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

48/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantName

string

false

DisplayName

string

false

租户名称

Top

base.TopParam

true

租户显示名称** Top相关的参数，前端不需要处理*/

响应 (tenant.CheckTenantExistResponse):

参数

类型

是否必填

说明

Exist

bool

true

通过 status 获取租户列表

Action: ListTenantByStatus Method: Post 请求 (tenant.ListTenantByStatusRequest):

参数

类型

是否必填

说明

Status

tenant.TenantStatus

true

StartTime

string

EndTime

string

true

true

RFC3339 2018-01-02T15:04:05Z

ListOpt

common.ListOption

false

RFC3339 2018-01-02T15:04:05Z

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

49/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (tenant.ListTenantByStatusResponse):

参数

类型

是否必填

说明

Total

i64

true

Items

list[tenant.Tenant]

true

总数

检查租户是否有效

Action: CheckTenantValid Method: Post 请求 (tenant.CheckTenantValidRequest):

参数

类型

是否必填

说明

Project

common.Project

true

Top

base.TopParam

false

模块

响应 (tenant.CheckTenantValidResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

50/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Valid

bool

true

Reason

string

true

是否有效

获取租户⽀持的产品列表

Action: GetTenantSupportProducts Method: Post 请求 (tenant.GetTenantSupportProductsRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (tenant.GetTenantSupportProductsResponse):

参数

类型

是否必填

说明

Products

list[string]

true

Projects

list[string]

true

license⽀持的产品列表

TenantProducts

list[string]

true

租户⽀持的模块列表

检查⼿机号是否合法

Action: CheckMobileValidate Method: Post 请求 (user.CheckMobileValidateRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

51/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Mobile

string

false

响应 (user.CheckMobileValidateResponse):

参数

类型

是否必填

说明

Valid

bool

true

创建⽤户

Action: CreateUser Method: Post 请求 (user.CreateUserRequest):

参数

类型

UserName

string

DisplayName

string

Email

Mobile

string

string

是否必

填

true

true

说明

UserName user name

DisplayName user display name

false

Email user email

false

Mobile user mobile phone

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

52/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Description

string

false

Description user description

Password

string

true

Password user password

Status

i32

false

Status user status 0: inactive 1: active, default: 0

Icon

string

false

Icon user icon, default: ""

Source

string

false

Source from 3rdIDP,SSO,CAS,Oauth, 3rdIDP include ldap and ad

type user

OrgIDs

list[string]

false

OrgIDs org list

RoleName

string

true

RoleName role name TenantAdmin/TenantMember/TenantVisitor

or empty

UserGroupIDs

list[string]

false

UserGroupIDs user group list

ID

Top

string

false

UserID user id

base.TopParam

true

响应 (user.CreateUserResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

53/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

User

user.User

true

创建⽤户

Action: UpsertUser Method: Post 请求 (user.CreateUserRequest):

参数

类型

UserName

string

DisplayName

string

Email

Mobile

string

string

是否必

填

true

true

说明

UserName user name

DisplayName user display name

false

Email user email

false

Mobile user mobile phone

Description

string

false

Description user description

Password

string

true

Password user password

Status

i32

false

Status user status 0: inactive 1: active, default: 0

Icon

string

false

Icon user icon, default: ""

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

54/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Source

string

false

Source from 3rdIDP,SSO,CAS,Oauth, 3rdIDP include ldap and ad

type user

OrgIDs

list[string]

false

OrgIDs org list

RoleName

string

true

RoleName role name TenantAdmin/TenantMember/TenantVisitor

or empty

UserGroupIDs

list[string]

false

UserGroupIDs user group list

ID

Top

string

false

UserID user id

base.TopParam

true

响应 (user.CreateUserResponse):

参数

类型

是否必填

说明

User

user.User

true

更新⽤户

Action: UpdateUser Method: Post 请求 (user.UpdateUserRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

55/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

ID

类型

string

DisplayName

string

Email

Mobile

Icon

string

string

string

Description

string

是否必

填

说明

true

false

false

false

false

false

OrgIDs

list[string]

false

OrgIDs org list

RoleName

string

false

RoleName role name TenantAdmin/TenantMember/TenantVisitor

or empty

UserGroupIDs

list[string]

false

UserGroupIDs user group list

UserName

string

false

UserName user name

ClearAfterDays

i32

false

ClearAfterDays clear user after days, 0 means immediately

Top

base.TopParam

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

56/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (user.UpdateUserResponse):

参数

类型

是否必填

说明

User

user.User

true

更新⽤户状态

Action: UpdateUserStatus Method: Post 请求 (user.UpdateUserStatusRequest):

参数

类型

是否必填

说明

ID

string

Status

i32

true

true

Top

base.TopParam

true

响应 (user.UpdateUserStatusResponse):

参数

类型

是否必填

说明

获取⽤户列表

Action: ListUser Method: Post 请求 (user.ListUserRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

57/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

Query

类型

string

Status

i8

RoleName

string

OrgID

string

IncludeVisitor

bool

Source

string

是否必填

说明

false

support username, displayname query

false

false

false

false

false

ListOpt

common.ListOption

false

Top

base.TopParam

true

响应 (user.ListUserResponse):

参数

类型

是否必填

说明

Items

list[user.User]

true

Total

i64

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

58/245

2026/1/30 22:26

获取⽤户列表（管理员）

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListUserForAdmin Method: Post 请求 (user.ListUserRequest):

参数

Query

类型

string

Status

i8

RoleName

string

OrgID

string

IncludeVisitor

bool

Source

string

是否必填

说明

false

support username, displayname query

false

false

false

false

false

ListOpt

common.ListOption

false

Top

base.TopParam

true

响应 (user.ListUserResponse):

参数

类型

是否必填

说明

Items

list[user.User]

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

59/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Total

i64

true

检查⽤户是否存在

Action: CheckUserExist Method: Post 请求 (user.CheckUserExistRequest):

参数

类型

是否必填

说明

UserName

string

true

Top

base.TopParam

true

响应 (user.CheckUserExistResponse):

参数

类型

是否必填

说明

Exist

bool

true

获取⽤户详情

Action: GetUser Method: Post 请求 (user.GetUserRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

60/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ID

string

Name

string

false

false

Top

base.TopParam

true

响应 (user.GetUserResponse):

参数

类型

是否必填

说明

User

user.User

true

获取⽤户详情（管理员）

Action: GetUserForAdmin Method: Post 请求 (user.GetUserRequest):

参数

类型

是否必填

说明

ID

string

Name

string

false

false

Top

base.TopParam

true

响应 (user.GetUserResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

61/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

User

user.User

true

删除⽤户

Action: DeleteUser Method: Post 请求 (user.DeleteUserRequest):

参数

类型

是否必填

说明

ID

string

Name

string

false

false

Top

base.TopParam

true

响应 (user.DeleteUserResponse):

参数

类型

是否必填

说明

重置⽤户密码

Action: ResetUserPassword Method: Post 请求 (user.ResetUserPasswordRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

62/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Password

string

TenantID

string

UserName

string

true

true

true

新密码

租户id

⽤户名

Top

base.TopParam

true

Top相关的参数

响应 (user.ResetUserPasswordResponse):

参数

类型

是否必填

说明

更新⽤户密码

Action: UpdateUserPassword Method: Post 请求 (user.UpdateUserPasswordRequest):

参数

类型

是否必填

说明

OldPassword

string

Password

⽂档中⼼
string

TenantID

string

true

true

true

旧密码

新密码

租户id

简体中⽂

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

63/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserName

string

true

⽤户名

Top

base.TopParam

true

Top相关的参数

响应 (user.UpdateUserPasswordResponse):

参数

类型

是否必填

说明

检查⽤户是否超过配额

Action: CheckUserLimit Method: Post 请求 (user.CheckUserLimitRequest):

参数

类型

是否必填

说明

Top

base.TopParam

true

Top相关的参数

响应 (user.CheckUserLimitResponse):

参数

类型

是否必填

说明

ExceedLimit

bool

true

获取⽤户⾃身信息

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

64/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetSelfInfo Method: Post 请求 (user.GetSelfInfoRequest):

参数

类型

是否必填

说明

Top

base.TopParam

true

Top相关的参数

响应 (user.GetSelfInfoResponse):

参数

类型

是否必填

说明

User

user.User

true

更新⽤户⾃身信息

Action: UpdateSelfInfo Method: Post 请求 (user.UpdateSelfInfoRequest):

参数

类型

是否必填

说明

Email

string

Mobile

string

Description

string

Icon

string

false

false

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

65/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

true

Top相关的参数

响应 (user.UpdateSelfInfoResponse):

参数

类型

是否必填

说明

User

user.User

true

批量获取⽤户

Action: BatchGetUsers Method: Post 请求 (user.BatchGetUsersRequest):

参数

类型

是否必填

说明

UserIDs

list[string]

false

按照 id 数组查询⽤户

UserNames

list[string]

false

按照 name 批量查询⽤户

Top

base.TopParam

true

Top相关的参数

响应 (user.BatchGetUsersResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

66/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Users

list[user.User]

true

Total

i64

true

检查⽤户是否为管理员

Action: CheckUserAdmin Method: Post 请求 (user.CheckUserAdminRequest):

参数

类型

是否必填

说明

UserID

string

true

按照 id 数组查询⽤户

Top

base.TopParam

true

响应 (user.CheckUserAdminResponse):

参数

类型

是否必填

说明

IsAdmin

bool

true

OrgAdmin

list[string]

false

获取⽤户（服务接⼝）

Action: GetUsersInner Method: Post 请求 (user.GetUsersInnerRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

67/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

UserIDs

list[string]

true

按照 id 数组查询⽤户

Top

base.TopParam

true

响应 (user.GetUsersInnerResponse):

参数

类型

是否必填

说明

Users

list[user.User]

true

添加⽤户⾄组织

Action: AddUserToOrg Method: Post 请求 (user.AddUserToOrgRequest):

参数

类型

是否必填

说明

UserIDs

list[string]

OrgIDs

list[string]

true

true

Top

base.TopParam

true

响应 (user.AddUserToOrgResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

68/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

添加⽤户⾄⽤户组

Action: AddUserToUserGroup Method: Post 请求 (user.AddUserToUserGroupRequest):

参数

类型

是否必填

说明

UserIDs

list[string]

UserGroupIDs

list[string]

true

true

Top

base.TopParam

true

响应 (user.AddUserToUserGroupResponse):

参数

类型

是否必填

说明

批量创建⽤户

Action: BatchCreateUser Method: Post 请求 (user.BatchCreateUserRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

69/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Users

list[user.CreateUserRequest]

true

Top

base.TopParam

true

响应 (user.BatchCreateUserResponse):

参数

类型

是否必填

说明

批量更新⽤户⻆⾊

Action: BatchUpdateUserRole Method: Post 请求 (user.BatchUpdateUserRoleRequest):

参数

Users

Role

类型

是否必填

说明

list[string]

string

true

true

ClearAfterDays

i32

false

ClearAfterDays clear user after days, 0 means immediately

Top

base.TopParam

true

响应 (user.BatchUpdateUserRoleResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

70/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建配额

Action: CreateQuota Method: Post 请求 (quota.CreateQuotaRequest):

参数

类型

是否必填

说明

TenantID

string

true

TenantID

ResourceType

quota.ResourceType

true

ResourceType

ResourceValue

i64

true

ResourceValue int64

Top

base.TopParam

false

响应 (quota.CreateQuotaResponse):

参数

类型

是否必填

说明

Quota

quota.Quota

true

更新配额

Action: UpdateQuota Method: Post 请求 (quota.UpdateQuotaRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

71/245

2026/1/30 22:26

参数

ID

空间、⽤户组织管理接⼜ - HiAgent Document

类型

string

是否必填

说明

true

ResourceType

quota.ResourceType

true

ResourceType used for match, not update

ResourceValue

i64

true

ResourceValue int64, only update this field

Top

base.TopParam

false

响应 (quota.UpdateQuotaResponse):

参数

类型

是否必填

说明

Quota

quota.Quota

true

获取配额列表

Action: ListQuota Method: Post 请求 (quota.ListQuotaRequest):

参数

类型

是否必填

说明

TenantID

string

PageNumber

i64

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

72/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

PageSize

i64

false

Top

base.TopParam

false

响应 (quota.ListQuotaResponse):

参数

类型

是否必填

说明

Items

list[quota.Quota]

true

Total

i64

true

获取配额详情

Action: GetQuota Method: Post 请求 (quota.GetQuotaRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (quota.GetQuotaResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

73/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Quota

quota.Quota

true

删除配额

Action: DeleteQuota Method: Post 请求 (quota.DeleteQuotaRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (quota.DeleteQuotaResponse):

参数

类型

是否必填

说明

获取租户配额限制

Action: GetTenantQuotaLimit Method: Post 请求 (quota.GetTenantQuotaLimitRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

74/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantId

string

false

ResourceTypes

list[quota.ResourceType]

false

租户ID

Top

base.TopParam

true

配额类型** Top相关的参数，前端不需要处理*/

响应 (quota.GetTenantQuotaLimitResponse):

参数

类型

是否必填

说明

Limits

list[quota.QuotaLimit]

true

获取租户配额

Action: GetTenantQuota Method: Post 请求 (quota.GetTenantQuotaRequest):

参数

类型

TenantId

string

说明

是否必

填

false

ResourceTypes

list[quota.ResourceType]

true

租户ID

NeedLicense

bool

false

配额类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

75/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

true

是否返回对应的license额度以及⽤量** Top相关的参数，

前端不需要处理*/

响应 (quota.GetTenantQuotaResponse):

参数

Quota

类型

是否必填

说明

list[quota.Quota]

true

TokenPackage

list[common.TokenPackage]

true

LicenseQuota

list[quota.LicenseQuota]

false

获取 service 列表

Action: ListService Method: Post 请求 (service.ListServiceRequest):

参数

Status

类型

i8

PageNumber

i64

PageSize

i64

是否必填

说明

false

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

76/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (service.ListServiceResponse):

参数

类型

是否必填

说明

Total

i64

true

Services

list[service.Service]

true

获取 service 详情

Action: GetService Method: Post 请求 (service.GetServiceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (service.GetServiceResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

77/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Service

service.Service

true

更新 service

Action: UpdateService Method: Post 请求 (service.UpdateServiceRequest):

参数

类型

是否必填

说明

ServiceName

string

Proxy

Path

string

string

Status

i8

true

false

false

false

Product

common.Product

false

Top

base.TopParam

false

响应 (service.UpdateServiceResponse):

参数

类型

是否必填

说明

Service

service.Service

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

78/245

2026/1/30 22:26

删除 service

空间、⽤户组织管理接⼜ - HiAgent Document

Action: DeleteService Method: Post 请求 (service.DeleteServiceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (service.DeleteServiceResponse):

参数

类型

是否必填

说明

创建 service

Action: CreateService Method: Post 请求 (service.CreateServiceRequest):

参数

类型

是否必填

说明

ServiceName

string

Proxy

Path

string

string

true

true

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

79/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Status

i8

false

Product

common.Product

true

Top

base.TopParam

false

响应 (service.CreateServiceResponse):

参数

类型

是否必填

说明

Service

service.Service

true

获取 action 列表

Action: ListAction Method: Post 请求 (action.ListActionRequest):

参数

类型

是否必填

说明

PageNumber

i64

PageSize

i64

false

false

Top

base.TopParam

false

响应 (action.ListActionResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

80/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Total

i64

true

Actions

list[action.Action]

true

获取 action 详情

Action: GetAction Method: Post 请求 (action.GetActionRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (action.GetActionResponse):

参数

类型

是否必填

说明

Action

action.Action

true

更新 action

Action: UpdateAction Method: Post 请求 (action.UpdateActionRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

81/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Action

string

Version

string

ServiceName

string

ApiName

string

ApiType

string

Path

string

Timeout

i32

IsAuth

Status

i8

i8

QpsLimit

i32

true

true

true

false

false

false

false

false

false

false

Top

base.TopParam

false

响应 (action.UpdateActionResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

82/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Action

action.Action

true

删除 action

Action: DeleteAction Method: Post 请求 (action.DeleteActionRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (action.DeleteActionResponse):

参数

类型

是否必填

说明

创建 action

Action: CreateAction Method: Post 请求 (action.CreateActionRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

83/245

2026/1/30 22:26

Action

string

Version

string

ServiceName

string

ApiName

string

ApiType

string

true

true

true

true

true

空间、⽤户组织管理接⼜ - HiAgent Document

Action action name

Version action version, format like "2018-01-01"

ServiceName action belonged service name

ApiName action display name

ApiType tenant api or operator api. values: tenant, operator, both

Path

string

false

Path api path default "/"

Timeout

i32

false

Timeout api timeout default 5000ms

IsAuth

Status

i8

i8

false

IsAuth is auth default 1

false

Status api status default 1

QpsLimit

i32

false

QpsLimit api qps limit default 0, 0 means no limit

Proxy

string

true

Proxy api proxy

Top

base.TopParam

false

响应 (action.CreateActionResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

84/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action

action.Action

true

获取 action resource 列表

Action: GetActionResource Method: Post 请求 (action_resource.GetActionResourceRequest):

参数

类型

是否必填

说明

Service

string

true

Action

string

true

Version

string

true

响应 (action_resource.GetActionResourceResponse):

参数

类型

是否必填

说明

Resources

list[action_resource.ResouceParam]

true

获取资源列表

Action: ListResource Method: Post 请求 (resource.ListResourceRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

85/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ResourceName

string

ResourceScope

string

ServiceName

string

Status

PageNumber

PageSize

i8

i64

i64

false

false

false

false

false

false

Top

base.TopParam

false

响应 (resource.ListResourceResponse):

参数

类型

是否必填

说明

Items

list[resource.Resource]

true

Total

i64

true

获取资源详情

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

86/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetResource Method: Post 请求 (resource.GetResourceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (resource.GetResourceResponse):

参数

类型

是否必填

说明

Resource

resource.Resource

true

删除资源

Action: DeleteResource Method: Post 请求 (resource.DeleteResourceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (resource.DeleteResourceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

87/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建资源

Action: CreateResource Method: Post 请求 (resource.CreateResourceRequest):

参数

类型

是否必填

说明

ResourceName

string

ResourceScope

string

ServiceName

string

true

true

true

ResourceName

ResourceScope = "platform"

ServiceName

Status

i8

false

Status = 1 active

Top

base.TopParam

false

响应 (resource.CreateResourceResponse):

参数

类型

是否必填

说明

Resource

resource.Resource

true

获取策略列表

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

88/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListPolicy Method: Post 请求 (policy.ListPolicyRequest):

参数

类型

是否必填

说明

TenantID

string

PageNumber

i64

PageSize

i64

PolicyName

string

Status

i8

false

false

false

false

false

Top

base.TopParam

false

响应 (policy.ListPolicyResponse):

参数

类型

是否必填

说明

Items

list[policy.Policy]

true

Total

i64

true

获取策略详情

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

89/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetPolicy Method: Post 请求 (policy.GetPolicyRequest):

参数

类型

是否必填

说明

ID

string

true

ID

Top

base.TopParam

false

响应 (policy.GetPolicyResponse):

参数

类型

是否必填

说明

Policy

policy.Policy

true

更新策略

Action: UpdatePolicy Method: Post 请求 (policy.UpdatePolicyRequest):

参数

ID

类型

string

是否必填

说明

true

ID

PolicyStatement

policy.PolicyStatement

true

PolicyStatement write policy content

Description

string

true

Description

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

90/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Status

i8

false

Status 1:active 0:inactive default:1

Top

base.TopParam

false

响应 (policy.UpdatePolicyResponse):

参数

类型

是否必填

说明

Policy

policy.Policy

true

删除策略

Action: DeletePolicy Method: Post 请求 (policy.DeletePolicyRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (policy.DeletePolicyResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

91/245

2026/1/30 22:26

创建策略

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CreatePolicy Method: Post 请求 (policy.CreatePolicyRequest):

参数

类型

是否必填

说明

TenantID

string

PolicyName

string

true

true

TenantID

PolicyName

PolicyStatement

policy.PolicyStatement

true

PolicyStatement write policy content

Description

string

true

Description

Status

i8

false

Status 1:active 0:inactive default:1

Top

base.TopParam

false

响应 (policy.CreatePolicyResponse):

参数

类型

是否必填

说明

Policy

policy.Policy

true

获取策略主体绑定关系

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

92/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListPolicyIdentityRelation Method: Post 请求 (policy_identity_relation.ListPolicyIdentityRelationRequest):

参数

类型

是否必填

说明

PolicyID

string

IdentityID

string

IdentityType

i8

PageNumber

i64

PageSize

i64

false

false

false

false

false

Top

base.TopParam

false

响应 (policy_identity_relation.ListPolicyIdentityRelationResponse):

参数

类型

是否必填

说明

Items

list[policy_identity_relation.PolicyIdentityRelation]

true

Total

i64

true

获取策略主体绑定关系详情

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

93/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetPolicyIdentityRelation Method: Post 请求 (policy_identity_relation.GetPolicyIdentityRelationRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (policy_identity_relation.GetPolicyIdentityRelationResponse):

参数

类型

是否必填

说明

PolicyIdentityRelation

policy_identity_relation.PolicyIdentityRelation

true

删除策略主体绑定关系

Action: DeletePolicyIdentityRelation Method: Post 请求 (policy_identity_relation.DeletePolicyIdentityRelationRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (policy_identity_relation.DeletePolicyIdentityRelationResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

94/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建策略主体绑定关系

Action: CreatePolicyIdentityRelation Method: Post 请求 (policy_identity_relation.CreatePolicyIdentityRelationRequest):

参数

类型

是否必填

说明

PolicyID

string

IdentityID

string

IdentityType

i8

true

true

true

Top

base.TopParam

false

IdentityType relation identity type eg 1:role、2:user、3:service

响应 (policy_identity_relation.CreatePolicyIdentityRelationResponse):

参数

类型

是否必填

说明

PolicyIdentityRelation

policy_identity_relation.PolicyIdentityRelation

true

获取秘钥列表

Action: ListAccessKey Method: Post 请求 (accesskey.ListAccessKeyRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

95/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

PageNumber

i64

PageSize

i64

false

false

Top

base.TopParam

false

响应 (accesskey.ListAccessKeyResponse):

参数

类型

是否必填

说明

Items

list[accesskey.AccessKey]

true

Total

i64

true

获取秘钥列表（服务调⽤）

Action: ListAccessKeyInner Method: Post 请求 (accesskey.ListAccessKeyRequest):

参数

类型

是否必填

说明

PageNumber

i64

PageSize

i64

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

96/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (accesskey.ListAccessKeyResponse):

参数

类型

是否必填

说明

Items

list[accesskey.AccessKey]

true

Total

i64

true

获取秘钥详情

Action: GetAccessKey Method: Post 请求 (accesskey.GetAccessKeyRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (accesskey.GetAccessKeyResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

97/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

AccessKey

accesskey.AccessKey

true

更新秘钥

Action: UpdateAccessKey Method: Post 请求 (accesskey.UpdateAccessKeyStatusRequest):

参数

类型

是否必填

说明

AccessKey

string

Status

i8

true

true

Top

base.TopParam

false

响应 (accesskey.UpdateAccessKeyStatusResponse):

参数

类型

是否必填

说明

AccessKey

accesskey.AccessKey

true

更新秘钥状态

Action: UpdateAccessKeyStatus Method: Post 请求 (accesskey.UpdateAccessKeyStatusRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

98/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

AccessKey

string

Status

i8

true

true

Top

base.TopParam

false

响应 (accesskey.UpdateAccessKeyStatusResponse):

参数

类型

是否必填

说明

AccessKey

accesskey.AccessKey

true

删除秘钥

Action: DeleteAccessKey Method: Post 请求 (accesskey.DeleteAccessKeyRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (accesskey.DeleteAccessKeyResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

99/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建秘钥

Action: CreateAccessKey Method: Post 请求 (accesskey.CreateAccessKeyRequest):

参数

类型

是否必填

说明

Status

i8

false

Top

base.TopParam

false

响应 (accesskey.CreateAccessKeyResponse):

参数

类型

是否必填

说明

AccessKey

accesskey.AccessKey

true

获取⻆⾊列表

Action: ListRole Method: Post 请求 (role.ListRoleRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

100/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

RoleName

string

Status

i8

DisplayName

string

PageNumber

i64

PageSize

i64

false

false

false

false

false

Top

base.TopParam

false

响应 (role.ListRoleResponse):

参数

类型

是否必填

说明

Total

i64

true

Items

list[role.Role]

true

获取⻆⾊详情

Action: GetRole Method: Post 请求 (role.GetRoleRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

101/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ID

string

true

Top

base.TopParam

false

响应 (role.GetRoleResponse):

参数

类型

是否必填

说明

Role

role.Role

true

更新⻆⾊

Action: UpdateRole Method: Post 请求 (role.UpdateRoleRequest):

参数

ID

类型

string

RoleName

string

DisplayName

string

Description

string

Status

i8

是否必填

说明

true

false

false

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

102/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (role.UpdateRoleResponse):

参数

类型

是否必填

说明

Role

role.Role

true

删除⻆⾊

Action: DeleteRole Method: Post 请求 (role.DeleteRoleRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (role.DeleteRoleResponse):

参数

类型

是否必填

说明

创建⻆⾊

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

103/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CreateRole Method: Post 请求 (role.CreateRoleRequest):

参数

类型

是否必填

说明

RoleName

string

DisplayName

string

Description

string

Status

i8

true

true

true

false

Top

base.TopParam

false

响应 (role.CreateRoleResponse):

参数

类型

是否必填

说明

Role

role.Role

true

创建⾃定义⻆⾊

Action: CreateCustomRole Method: Post 请求 (role.CreateCustomRoleRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

104/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否

必填

说明

Scope

string

false

Scope 表示⻆⾊作⽤范围，tenant: 租户级别，类似原来的

TenantAdmin,TenantMember，在创建平台⽤户的时候可选 220 新加

选项。workspace: 空间级别，在添加空间成员的时候可选，220 之前

默认都是这个

RoleName

string

true

RoleName

Resources

list[role.Resource]

true

Resources will be transfer to policy statement

Description

string

false

Description

Status

i8

false

Status 1:active 0:inactive default:1

Top

base.TopParam

false

响应 (role.CreateCustomRoleResponse):

参数

类型

是否必填

说明

Statement

list[policy.Statement]

true

ID

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

105/245

2026/1/30 22:26

更新⾃定义⻆⾊

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateCustomRole Method: Post 请求 (role.UpdateCustomRoleRequest):

参数

ID

类型

string

是否必填

说明

true

ID

Description

string

false

Description

Status

i8

false

Status 1:active 0:inactive default:1

Top

base.TopParam

false

响应 (role.UpdateCustomRoleResponse):

参数

类型

是否必填

说明

更新⾃定义⻆⾊资源

Action: UpdateCustomRoleResource Method: Post 请求 (role.UpdateCustomRoleResourceRequest):

参数

ID

类型

string

是否必填

说明

true

ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

106/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Resources

list[role.Resource]

true

Resources will be transfer to policy statement

Top

base.TopParam

false

响应 (role.UpdateCustomRoleResourceResponse):

参数

类型

是否必填

说明

Statement

list[policy.Statement]

true

删除⾃定义⻆⾊

Action: DeleteCustomRole Method: Post 请求 (role.DeleteCustomRoleRequest):

参数

类型

是否必填

说明

ID

string

true

ID

Top

base.TopParam

false

响应 (role.DeleteCustomRoleResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

107/245

2026/1/30 22:26

获取⻆⾊资源

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetRoleWithResource Method: Post 请求 (role.GetRoleWithResourceRequest):

参数

类型

是否必填

说明

ID

string

false

ID

Name

string

false

Top

base.TopParam

false

响应 (role.GetRoleWithResourceResponse):

参数

类型

是否必填

说明

Role

role.RoleWithResources

true

获取⾃定义⻆⾊列表

Action: ListCustomRole Method: Post 请求 (role.ListCustomRoleRequest):

参数

类型

是否

必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

108/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

RoleName

string

Status

i8

PageNumber

i64

PageSize

i64

false

false

false

false

Sort

list[common.Sorter]

false

Scope

string

false

Scope 表示⻆⾊作⽤范围，tenant: 租户级别，类似原来的

TenantAdmin,TenantMember，在创建平台⽤户的时候可选 220 新

加选项。workspace: 空间级别，在添加空间成员的时候可选，220

之前默认都是这个

Top

base.TopParam

false

响应 (role.ListCustomRoleResponse):

参数

Total

类型

i64

Items

list[role.Role]

是否必填

说明

true

true

DefaultRoles

list[role.DefaultRole]

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

109/245

2026/1/30 22:26

获取⾃定义⻆⾊详情

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListSystemRole Method: Post 请求 (role.ListCustomRoleRequest):

参数

类型

RoleName

string

Status

i8

PageNumber

i64

PageSize

i64

说明

是否

必填

false

false

false

false

Sort

list[common.Sorter]

false

Scope

string

false

Top

base.TopParam

false

响应 (role.ListCustomRoleResponse):

Scope 表示⻆⾊作⽤范围，tenant: 租户级别，类似原来的

TenantAdmin,TenantMember，在创建平台⽤户的时候可选 220 新

加选项。workspace: 空间级别，在添加空间成员的时候可选，220

之前默认都是这个

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

110/245

2026/1/30 22:26

参数

Total

类型

i64

Items

list[role.Role]

空间、⽤户组织管理接⼜ - HiAgent Document

是否必填

说明

true

true

DefaultRoles

list[role.DefaultRole]

true

空间管理员列出所有能够添加的⻆⾊名称

Action: ListUserResources Method: Post 请求 (role.ListUserResourcesRequest):

参数

类型

是否必填

说明

WorkspaceID

string

false

Top

base.TopParam

false

响应 (role.ListUserResourcesResponse):

参数

类型

是否必填

说明

Items

list[role.Resource]

true

检查⻆⾊是否存在

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

111/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CheckRoleExist Method: Post 请求 (role.CheckRoleExistRequest):

参数

类型

是否必填

说明

Name

string

true

Top

base.TopParam

false

响应 (role.CheckRoleExistResponse):

参数

类型

是否必填

说明

Exist

bool

true

获取空间资源

Action: ListWorkspaceResource Method: Post 请求 (role.ListWorkspaceResourceRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (role.ListWorkspaceResourceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

112/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Resources

list[role.Resource]

true

获取空间成员的资源

Action: GetWorkspaceMemberResource Method: Post 请求 (role.GetWorkspaceMemberResourceRequest):

参数

类型

是否必填

说明

WorkspaceID

string

MemberID

string

true

true

Top

base.TopParam

false

响应 (role.GetWorkspaceMemberResourceResponse):

参数

类型

是否必填

说明

ResourceIDs

list[role.ResourceIDs]

true

获取⻆⾊主体绑定关系列表

Action: ListRoleIdentityRelation Method: Post 请求 (role_identity_relation.ListRoleIdentityRelationRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

113/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

RoleID

string

IdentityID

string

IdentityType

i8

PageNumber

i64

PageSize

i64

false

false

false

false

false

Top

base.TopParam

false

响应 (role_identity_relation.ListRoleIdentityRelationResponse):

参数

类型

Total

i64

是否必填

说明

true

Items

list[role_identity_relation.RoleIdentityRelation]

true

获取⻆⾊主体绑定关系

Action: GetRoleIdentityRelation Method: Post 请求 (role_identity_relation.GetRoleIdentityRelationRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

114/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (role_identity_relation.GetRoleIdentityRelationResponse):

参数

类型

是否必填

说明

RoleIdentityRelation

role_identity_relation.RoleIdentityRelation

true

删除⻆⾊主体绑定关系

Action: DeleteRoleIdentityRelation Method: Post 请求 (role_identity_relation.DeleteRoleIdentityRelationRequest):

参数

ID

类型

string

EntityType

i32

IdentityType

i32

是否必填

说明

false

如果有id传参，则按照id删除，否则按照其他参数删除

false

false

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

115/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (role_identity_relation.DeleteRoleIdentityRelationResponse):

参数

类型

是否必填

说明

创建⻆⾊主体绑定关系

Action: CreateRoleIdentityRelation Method: Post 请求 (role_identity_relation.CreateRoleIdentityRelationRequest):

参数

类型

是否必填

说明

RoleID

string

IdentityID

string

IdentityType

i8

true

true

true

Top

base.TopParam

false

响应 (role_identity_relation.CreateRoleIdentityRelationResponse):

参数

类型

是否必填

说明

RoleIdentityRelation

role_identity_relation.RoleIdentityRelation

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

116/245

2026/1/30 22:26

设置默认⻆⾊

空间、⽤户组织管理接⼜ - HiAgent Document

Action: SetDefaultRole Method: Post 请求 (role.SetDefaultRoleRequest):

参数

类型

是否

必填

说明

Scope

string

true

Scope 表示⻆⾊作⽤范围，tenant: 租户级别，类似原来的

TenantAdmin,TenantMember，在创建平台⽤户的时候可选 220 新加选

项。workspace: 空间级别，在添加空间成员的时候可选，220 之前默认都

是这个

RoleName

string

true

RoleName

Top

base.TopParam

false

响应 (role.SetDefaultRoleResponse):

参数

类型

是否必填

说明

列出默认⻆⾊

Action: ListDefaultRole Method: Post 请求 (role.ListDefaultRoleRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

117/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否

必填

说明

Scope

string

false

TenantAdmin,TenantMember，在创建平台⽤户的时候可选 220 新加选项。

workspace: 空间级别，在添加空间成员的时候可选，220 之前默认都是这个

Scope 表示⻆⾊作⽤范围，tenant: 租户级别，类似原来的

Top

base.TopParam

false

响应 (role.ListDefaultRoleResponse):

参数

类型

是否必填

说明

DefaultRoles

list[role.DefaultRole]

true

获取空间成员的授予的资源

Action: ListMemberResource Method: Post 请求 (role.ListMemberResourceRequest):

参数

类型

是否必填

说明

WorkspaceID

string

MemberID

string

true

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

118/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ServiceName

string

Resource

string

false

false

Top

base.TopParam

false

响应 (role.ListMemberResourceResponse):

参数

类型

是否必填

说明

Resources

list[role.ResourceIDs]

true

创建组织

Action: CreateOrg Method: Post 请求 (organization.CreateOrgRequest):

参数

类型

Name

string

OrgCode

string

是否必

填

true

true

说明

组织名称

Pid

string

false

组织节点code

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

119/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ID

string

false

⽗节点id

Top

base.TopParam

false

组织节点id，如果不填，则⾃动⽣成** Top相关的参数，前端不需要处理

*/

响应 (organization.CreateOrgResponse):

参数

类型

是否必填

说明

OrgId

string

false

更新组织

Action: UpdateOrg Method: Post 请求 (organization.UpdateOrgRequest):

参数

类型

是否必填

说明

OrgId

string

true

Name

string

false

组织节点id

Pid

string

false

组织名称

Top

base.TopParam

false

⽗节点id** Top相关的参数，前端不需要处理*/

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

120/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (organization.UpdateOrgResponse):

参数

类型

是否必填

说明

删除组织

Action: DeleteOrg Method: Post 请求 (organization.DeleteOrgRequest):

参数

类型

是否必填

说明

OrgId

string

Cascade

bool

true

true

组织节点id

DryRun

bool

false

是否级联删除

Top

base.TopParam

false

是否只做校验** Top相关的参数，前端不需要处理*/

响应 (organization.DeleteOrgResponse):

参数

类型

是否必填

说明

CanDelete

bool

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

121/245

2026/1/30 22:26

获取组织树

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetOrgTree Method: Post 请求 (organization.GetOrgTreeRequest):

参数

类型

NeedDisplayAll

bool

说明

是否必

填

false

Top

base.TopParam

false

智能体、添加⽤户组成员等需要显示所有节点** Top相关的参数，前

是否显示所有节点，运营端组织管理只显示有权限的节点，前端发布

端不需要处理*/

响应 (organization.GetOrgTreeResponse):

参数

类型

是否必填

说明

OrgTree

list[organization.OrgNode]

false

获取组织

Action: GetOrg Method: Post 请求 (organization.GetOrgRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

122/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

OrgId

string

true

Top

base.TopParam

false

组织节点id** Top相关的参数，前端不需要处理*/

响应 (organization.GetOrgResponse):

参数

类型

是否必填

说明

Org

organization.OrgNode

true

批量获取组织

Action: BatchGetOrg Method: Post 请求 (organization.BatchGetOrgRequest):

参数

类型

是否必填

说明

OrgIDs

list[string]

true

Top

base.TopParam

false

组织节点id列表** Top相关的参数，前端不需要处理*/

响应 (organization.BatchGetOrgResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

123/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

OrgMap

map[string, organization.OrgNode]

false

创建组织空间关系

Action: CreateOrgWorkspace Method: Post 请求 (organization.CreateOrgWorkspaceRelRequest):

参数

OrgId

类型

string

WorkspaceIds

list[string]

是否必填

说明

true

true

组织节点id

Top

base.TopParam

false

⼯作空间id列表** Top相关的参数，前端不需要处理*/

响应 (organization.CreateOrgWorkspaceRelResponse):

参数

类型

是否必填

说明

删除组织空间关系

Action: DeleteOrgWorkspace Method: Post 请求 (organization.DeleteOrgWorkspaceRelRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

124/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

OrgId

string

WorkspaceIds

list[string]

true

true

组织节点id

Top

base.TopParam

false

⼯作空间id列表** Top相关的参数，前端不需要处理*/

响应 (organization.DeleteOrgWorkspaceRelResponse):

参数

类型

是否必填

说明

更新组织空间关系

Action: MoveOrgWorkspace Method: Post 请求 (organization.MoveOrgWorkspaceRelRequest):

参数

OrgId

类型

string

WorkspaceIds

list[string]

TargetOrgId

string

是否必填

说明

true

true

true

组织节点id

⼯作空间id列表

Top

base.TopParam

false

⽬标组织节点id** Top相关的参数，前端不需要处理*/

响应 (organization.MoveOrgWorkspaceRelResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

125/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

获取组织空间关系

Action: GetOrgWorkspaceRel Method: Post 请求 (organization.GetOrgWorkspaceRelRequest):

参数

类型

是否必填

说明

OrgIds

list[string]

WorkspaceId

string

true

true

组织节点编码

Top

base.TopParam

false

⼯作空间id** Top相关的参数，前端不需要处理*/

响应 (organization.GetOrgWorkspaceRelResponse):

参数

类型

是否必填

说明

IsOrgWorkspaceRel

bool

true

true

是否组织⼯作空间关联关系

bool

list[string]

true

是否继承

IsInherit

OrgIDs

检查组织是否存在

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

126/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CheckOrgExist Method: Post 请求 (organization.CheckOrgExistRequest):

参数

类型

是否必填

说明

Name

string

false

OrgCode

string

false

组织名称

Pid

Top

string

true

组织节点code

base.TopParam

false

⽗节点id** Top相关的参数，前端不需要处理*/

响应 (organization.CheckOrgExistResponse):

参数

类型

是否必填

说明

Exist

bool

true

更新⽤户组织关系列表

Action: UpdateUserOrgList Method: Post 请求 (organization.UpdateUserOrgListRelRequest):

参数

类型

是否必填

说明

UserId

string

true

⽤户id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

127/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

OrgIds

list[string]

RoleName

string

true

true

组织节点编码

组织⻆⾊

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.UpdateUserOrgListRelResponse):

参数

类型

是否必填

说明

更新组织⽤户关系列表

Action: UpdateOrgUserList Method: Post 请求 (organization.UpdateOrgUserListRelRequest):

参数

类型

是否必填

说明

OrgId

string

UserIds

list[string]

RoleName

string

true

true

true

组织节点编码

⽤户id列表

组织⻆⾊

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.UpdateOrgUserListRelResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

128/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

删除组织⽤户关系列表

Action: DeleteOrgUserList Method: Post 请求 (organization.DeleteOrgUserListRelRequest):

参数

类型

是否必填

说明

OrgId

string

UserIds

list[string]

true

true

组织id

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.DeleteOrgUserListRelResponse):

参数

类型

是否必填

说明

移动组织⽤户关系

Action: MoveOrgUserList Method: Post 请求 (organization.MoveOrgUserListRelRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

129/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

UserIds

list[string]

FromOrgId

string

ToOrgId

string

true

true

true

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.MoveOrgUserListRelResponse):

参数

类型

是否必填

说明

通过空间 id 获取组织 id 列表

Action: GetOrgIDsByWorkspaceID Method: Post 请求 (organization.GetOrgIDsByWorkspaceIDRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.GetOrgIDsByWorkspaceIDResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

130/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

OrgIDs

list[string]

true

通过空间 id 列表获取组织 id 列表

Action: BatchGetOrgIDsByWorkspaceIDs Method: Post 请求 (organization.BatchGetOrgIDsByWorkspaceIDsRequest):

参数

类型

是否必填

说明

WorkspaceIDs

list[string]

true

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.BatchGetOrgIDsByWorkspaceIDsResponse):

参数

类型

是否必填

说明

OrgIDsMap

map[string, list[string]]

true

通过⽤户 id 获取组织 id 列表

Action: ListOrgIDByUserID Method: Post 请求 (organization.ListOrgIDByUserIDRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

131/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.ListOrgIDByUserIDResponse):

参数

类型

是否必填

说明

OrgIDs

list[string]

true

通过 id 获取所有⼦节点

Action: ListAllChildByPID Method: Post 请求 (organization.ListAllChildByPIDRequest):

参数

类型

是否必填

说明

PID

string

true

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (organization.ListAllChildByPIDResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

132/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Items

list[organization.OrgNode]

true

创建⼯作空间

Action: CreateWorkspace Method: Post 请求 (workspace.CreateWorkspaceRequest):

参数

类型

是否必填

说明

Name

string

OwnerID

string

true

true

名称

空间所有⼈，传 IAM user id

Description

string

false

描述

URL

string

false

头像存储的 URL

OrgId

string

false

组织 ID 可选

ID

string

false

⼯作空间id，如果不填，则⾃动⽣成

Status

i32

false

Status, 默认为1

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.CreateWorkspaceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

133/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ID

string

false

CreateWorkspaceForAdmin

Action: CreateWorkspaceForAdmin Method: Post 请求 (workspace.CreateWorkspaceRequest):

参数

类型

是否必填

说明

Name

string

OwnerID

string

true

true

名称

空间所有⼈，传 IAM user id

Description

string

false

描述

URL

string

false

头像存储的 URL

OrgId

string

false

组织 ID 可选

ID

string

false

⼯作空间id，如果不填，则⾃动⽣成

Status

i32

false

Status, 默认为1

Top

base.TopParam

true

Top相关的参数，前端不需要处理

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

134/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (workspace.CreateWorkspaceResponse):

参数

类型

是否必填

说明

ID

string

false

更新⼯作空间

Action: UpdateWorkspace Method: Post 请求 (workspace.UpdateWorkspaceRequest):

参数

ID

类型

string

是否必填

说明

true

ID

Name

string

false

名称

OwnerID

string

false

更新 Owner，传 IAM user id

Description

string

false

描述

URL

string

false

头像存储的 URL

OrgId

string

false

组织 ID 可选

Top

base.TopParam

true

Top相关的参数，前端不需要处理

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

135/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (workspace.UpdateWorkspaceResponse):

参数

类型

是否必填

说明

UpdateWorkspaceForAdmin

Action: UpdateWorkspaceForAdmin Method: Post 请求 (workspace.UpdateWorkspaceRequest):

参数

ID

类型

string

是否必填

说明

true

ID

Name

string

false

名称

OwnerID

string

false

更新 Owner，传 IAM user id

Description

string

false

描述

URL

string

false

头像存储的 URL

OrgId

string

false

组织 ID 可选

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.UpdateWorkspaceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

136/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

更新⼯作空间状态

Action: UpdateWorkspaceStatus Method: Post 请求 (workspace.UpdateWorkspaceStatusRequest):

参数

类型

是否必填

说明

ID

string

Status

i32

true

true

ID

Status

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.UpdateWorkspaceStatusResponse):

参数

类型

是否必填

说明

查询⼯作空间列表

Action: ListWorkspace Method: Post 请求 (workspace.ListWorkspaceRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

137/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ListOpt

common.ListOption

false

Filter

workspace.ListFilter

false

Top

base.TopParam

true

筛选条件** Top相关的参数，前端不需要处理*/

响应 (workspace.ListWorkspaceResponse):

参数

类型

是否必填

说明

Items

list[workspace.WorkspaceItem]

false

Total

i64

false

⼯作空间列表

列出所有⼯作空间，不考虑成员权限

Action: ListAllWorkspace Method: Post 请求 (workspace.ListAllWorkspaceRequest):

参数

类型

是否必填

说明

ListOpt

common.ListOption

false

Filter

workspace.ListAllFilter

false

Top

base.TopParam

true

筛选条件** Top相关的参数，前端不需要处理*/

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

138/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (workspace.ListAllWorkspaceResponse):

参数

类型

是否必填

说明

Items

list[workspace.AllWorkspaceItem]

false

Total

i64

false

⼯作空间列表

查询⼯作空间详情

Action: GetWorkspace Method: Post 请求 (workspace.GetWorkspaceRequest):

参数

类型

是否必填

说明

ID

string

Name

string

false

false

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.GetWorkspaceResponse):

参数

类型

是否必填

说明

Item

workspace.WorkspaceDetail

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

139/245

2026/1/30 22:26

删除⼯作空间

空间、⽤户组织管理接⼜ - HiAgent Document

Action: DeleteWorkspace Method: Post 请求 (workspace.DeleteWorkspaceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.DeleteWorkspaceResponse):

参数

类型

是否必填

说明

DeleteWorkspaceForAdmin

Action: DeleteWorkspaceForAdmin Method: Post 请求 (workspace.DeleteWorkspaceRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.DeleteWorkspaceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

140/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

添加⼯作空间成员

Action: AddMemberToWorkspace Method: Post 请求 (workspace.AddMemberToWorkspaceRequest):

参数

类型

是否必

填

说明

WorkspaceID

string

true

⼯作空间 ID

UserIDS

list[string]

false

⽤户ID

OrgIDS

list[string]

false

组织ID

UserGroupIDS

list[string]

false

⽤户组ID

Role

string

false

成员⻆⾊：WorkspaceAdmin-空间所有者，

WorkspaceMember-空间成员 WorkspaceVisitor-空间只读

ResourceIDs

list[role.ResourceIDs]

false

资源的 ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.AddMemberToWorkspaceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

141/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

移除⼯作空间成员

Action: RemoveMemberFromWorkspace Method: Post 请求 (workspace.RemoveMemberFromWorkspaceRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

MemberID

string

false

UserIDS

list[string]

false

⽤户ID

OrgIDS

list[string]

false

组织ID

UserGroupIDS

list[string]

false

⽤户组ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.RemoveMemberFromWorkspaceResponse):

参数

类型

是否必填

说明

编辑⼯作空间成员权限

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

142/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateMemberAuth Method: Post 请求 (workspace.UpdateMemberAuthRequest):

参数

类型

是否必

填

说明

WorkspaceID

string

true

⼯作空间 ID

MemberIDS

list[string]

false

成员 ID

UserIDS

list[string]

false

⽤户ID

OrgIDS

list[string]

false

组织ID

UserGroupIDS

list[string]

false

⽤户组ID

Role

string

true

成员⻆⾊：WorkspaceMember-空间成员 WorkspaceVisitor-

空间只读

ResourceIDs

list[role.ResourceIDs]

false

资源的 ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.UpdateMemberAuthResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

143/245

2026/1/30 22:26

获取⼯作空间权限

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetWorkspaceAuths Method: Post 请求 (workspace.GetWorkspaceAuthsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

UserID

string

true

true

⼯作空间 ID

IAM ⽤户 ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.GetWorkspaceAuthsResponse):

参数

类型

是否

必填

说明

Items

list[string]

false

AUTH_KNOWLEDGE运⾏时：AUTH_RUNTIME空间配置：

已授权的功能模块列表APP管理：AUTH_APP⼯具：AUTH_TOOL知识库：

AUTH_WORKSPACE_CONFIG

检查⼯作空间名称是否重复

Action: CheckWorkspace Method: Post 请求 (workspace.CheckWorkspaceRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

144/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Name

string

false

⼯作空间名称

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.CheckWorkspaceResponse):

参数

类型

是否必填

说明

Exist

bool

true

检查⼯作空间是否可以安全删除

Action: CheckWorkspaceSafelyDeletable Method: Post 请求 (workspace.CheckSafelyDeletableRequset):

参数

类型

是否必填

说明

ID

string

true

ID

Top

base.TopParam

true

Top相关的参数

响应 (workspace.CheckSafelyDeletableResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

145/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

IsSavelyDeletable

bool

true

是否可以安全删除

Reason

string

false

不可删除的原因

查询⼯作空间成员列表

Action: ListWorkspaceMember Method: Post 请求 (workspace.ListWorkspaceMemberRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

Filter

workspace.ListFilter

false

ListOpt

common.ListOption

false

筛选条件

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.ListWorkspaceMemberResponse):

参数

类型

是否必填

说明

Items

list[workspace.Member]

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

146/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Total

i64

false

⼯作空间成员列表

创建个⼈空间

Action: CreatePersonalWorkspace Method: Post 请求 (workspace.CreatePersonalWorkspaceRequest):

参数

类型

是否必填

说明

Top

base.TopParam

true

Top相关的参数

响应 (workspace.CreatePersonalWorkspaceResponse):

参数

类型

是否必填

说明

ID

string

true

是否是 owner

根据组织查询已授权空间列表,⽀持分⻚

Action: ListOrgWorkspaceRel Method: Post 请求 (workspace.ListOrgWorkspaceRelRequest):

参数

OrgId

类型

string

是否必填

说明

true

组织 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

147/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ListOpt

common.ListOption

false

分⻚基础信息

WorkspaceName

string

false

空间 Name ⽀持模糊搜索

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.ListOrgWorkspaceRelResponse):

参数

类型

是否必填

说明

Items

list[workspace.WorkspaceDetail]

false

待关联空间列表

Total

i64

false

⼯作空间列表

!!Deprecated: 内部接⼝：批量查询⼯作空间详情

Action: InternalBatchGetWorkspace Method: Post 请求 (workspace.InternalBatchGetWorkspaceRequest):

参数

类型

是否必填

说明

IDs

list[string]

true

响应 (workspace.InternalBatchGetWorkspaceResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

148/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

WorkspaceMap

map[string, workspace.WorkspaceDetail]

false

内部接⼝：批量查询⼯作空间详情

Action: BatchGetWorkspaceInner Method: Post 请求 (workspace.BatchGetWorkspaceInnerRequest):

参数

类型

是否必填

说明

IDs

list[string]

true

响应 (workspace.BatchGetWorkspaceInnerResponse):

参数

类型

是否必填

说明

WorkspaceMap

map[string, workspace.WorkspaceDetailInner]

false

查询空间关联的组织以及⽗节点组织

Action: ListWorkspaceParentOrgs Method: Post 请求 (workspace.ListWorkspaceParentOrgsRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

149/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

WorkspaceID

string

true

空间ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.ListWorkspaceParentOrgsResponse):

参数

类型

是否必填

说明

Items

list[organization.OrgNode]

false

待关联空间列表

Total

i64

false

⼯作空间列表

查询⽤户是否是某个空间成员

Action: IsWorkspaceMember Method: Post 请求 (workspace.IsWorkspaceMemberRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

空间ID

Top

base.TopParam

true

Top相关的参数，前端不需要处理

响应 (workspace.IsWorkspaceMemberResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

150/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

IsMember

bool

true

创建批量任务

Action: CreateBatchTask Method: Post 请求 (batch_task.CreateBatchTaskRequest):

参数

类型

是否必填

说明

TaskType

string

FileURL

string

true

false

Top

base.TopParam

false

响应 (batch_task.CreateBatchTaskResponse):

参数

类型

是否必填

说明

TaskID

string

true

更新批量任务

Action: UpdateBatchTask Method: Post 请求 (batch_task.UpdateBatchTaskRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

151/245

2026/1/30 22:26

参数

TaskID

类型

string

空间、⽤户组织管理接⼜ - HiAgent Document

是否必填

说明

true

TaskStatus

batch_task.BatchTaskStatus

true

false

false

false

false

false

TotalCount

i32

SuccessfulCount

i32

FailedCount

i32

ErrorMsg

string

Top

base.TopParam

响应 (batch_task.UpdateBatchTaskResponse):

参数

类型

是否必填

说明

获取批量任务

Action: GetBatchTask Method: Post 请求 (batch_task.GetBatchTaskRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

152/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TaskID

string

true

Top

base.TopParam

false

响应 (batch_task.GetBatchTaskResponse):

参数

类型

是否必填

说明

BatchTask

batch_task.BatchTask

true

执⾏批量任务

Action: ExecuteBatchTask Method: Post 请求 (batch_task.ExecuteBatchTaskRequest):

参数

类型

是否必填

说明

TaskID

string

true

Top

base.TopParam

false

响应 (batch_task.ExecuteBatchTaskResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

153/245

2026/1/30 22:26

删除批量任务

空间、⽤户组织管理接⼜ - HiAgent Document

Action: DeleteBatchTask Method: Post 请求 (batch_task.DeleteBatchTaskRequest):

参数

类型

是否必填

说明

TaskID

string

true

Top

base.TopParam

false

响应 (batch_task.DeleteBatchTaskResponse):

参数

类型

是否必填

说明

获取批量任务

Action: ListBatchTask Method: Post 请求 (batch_task.ListBatchTaskRequest):

参数

类型

是否必填

说明

TaskType

string

false

TaskStatus

batch_task.BatchTaskStatus

false

Query

string

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

154/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

FilterTenantID

string

ListOpt

common.ListOption

Top

base.TopParam

false

false

true

响应 (batch_task.ListBatchTaskResponse):

参数

类型

是否必填

说明

Tasks

list[batch_task.BatchTask]

true

Total

i64

true

执⾏⼦任务

Action: ExecuteSubTask Method: Post 请求 (batch_task.ExecuteSubTaskRequest):

参数

类型

是否必填

说明

TaskID

string

SubTaskID

string

true

true

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

155/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (batch_task.ExecuteSubTaskResponse):

参数

类型

是否必填

说明

获取⽤户导⼊任务列表

Action: ListUserTask Method: Post 请求 (batch_task.ListUserTaskRequest):

参数

类型

是否必填

说明

TaskID

string

Query

string

true

false

Status

batch_task.SubTaskStatus

false

ListOpt

common.ListOption

Top

base.TopParam

false

true

响应 (batch_task.ListUserTaskResponse):

参数

类型

是否必填

说明

Tasks

list[batch_task.UserTask]

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

156/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Total

i64

true

获取身份映射⽤户列表

Action: ListRemoteUserTask Method: Post 请求 (batch_task.ListRemoteUserTaskRequest):

参数

类型

是否必填

说明

TaskID

string

Query

string

true

false

Status

batch_task.SubTaskStatus

false

ListOpt

common.ListOption

Top

base.TopParam

false

true

响应 (batch_task.ListRemoteUserTaskResponse):

参数

类型

是否必填

说明

Tasks

list[batch_task.RemoteUserTask]

true

Total

i64

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

157/245

2026/1/30 22:26

批量导⼊⽤户

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ImportUser Method: Post 请求 (batch_task.ImportUserRequest):

参数

类型

是否必填

说明

Top

base.TopParam

true

响应 (batch_task.ImportUserResponse):

参数

类型

是否必填

说明

批量导⼊身份映射⽤户

Action: ImportRemoteUser Method: Post 请求 (batch_task.ImportRemoteUserRequest):

参数

类型

是否必填

说明

Top

base.TopParam

true

响应 (batch_task.ImportRemoteUserResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

158/245

2026/1/30 22:26

获取审计⽇志记录

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListAuditRecord Method: Post 请求 (audit_record.ListAuditRecordRequest):

参数

类型

是否必填

说明

BeginTime

string

true

begin time: 2006-01-02T15:04:05Z07:00

EndTime

Service

string

string

false

end time: 2006-01-02T15:04:05Z07:00

false

事件源

IdentityName

string

false

⽤户姓名

Status

Action

ApiName

RequestId

string

string

string

string

false

状态，Success、Fail

false

事件名称

false

事件别名

false

请求id

AccessKey

string

false

AccessKey id

WorkspaceID

string

false

空间 id

ClientIp

string

false

ip

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

159/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

IdentityTypes

list[i32]

false

身份

LastActionTime

string

false

last action Time: 2006-01-02T15:04:05.999999999Z07:00

IsPlatformAdmin

bool

false

is admin

PageSize

i64

true

page size

OrderBy

string

false

order

PageNumber

i64

false

page number

Top

base.TopParam

true

Top相关的参数

响应 (audit_record.ListAuditRecordResponse):

参数

类型

Total

i64

是否必填

说明

true

List

list[audit_record.ActionRecord]

true

批量导⼊关联⽤户

Action: UploadRemoteUser Method: Post 请求 (remote_user.UploadRemoteUserRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

160/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

UserNameList

list[string]

true

⽤户姓名列表

Top

base.TopParam

false

响应 (remote_user.UploadRemoteUserResponse):

参数

类型

是否必填

说明

移除关联⽤户

Action: BatchDeleteRemoteUser Method: Post 请求 (remote_user.BatchDeleteRemoteUserRequest):

参数

类型

是否必填

说明

UserNameList

list[string]

true

⽤户名列表

Top

base.TopParam

false

响应 (remote_user.BatchDeleteRemoteUserResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

161/245

2026/1/30 22:26

列出⽤户关联租户

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListRemoteUser Method: Post 请求 (remote_user.ListRemoteUserRequest):

参数

类型

是否必填

说明

UserName

string

false

⽤户姓名

租户 ID

TenantID

string

PageNumber

i64

PageSize

i64

true

true

true

Top

base.TopParam

false

响应 (remote_user.ListRemoteUserResponse):

参数

类型

是否必填

说明

Total

i64

true

⽤户总数

Items

list[string]

true

⽤户详情

创建配置项

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

162/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetTenantRemoteConfig Method: Post 请求 (platform_config.GetTenantRemoteConfigRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (platform_config.GetTenantRemoteConfigResponse):

参数

类型

是否必填

说明

Open

bool

true

结果数据

创建配置项

Action: UpdateTenantRemoteConfig Method: Post 请求 (platform_config.UpdateTenantRemoteConfigRequest):

参数

类型

是否必填

说明

Open

bool

true

是否开启身份映射

Top

base.TopParam

false

响应 (platform_config.UpdateTenantRemoteConfigResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

163/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建配置项

Action: CreateConfig Method: Post 请求 (platform_config.CreateConfigRequest):

参数

类型

是否必填

说明

Key

string

true

配置项Key, @example: test_config_key

Value

string

true

配置项值， @example: test_config_value

响应 (platform_config.CreateConfigResponse):

参数

类型

是否必填

说明

修改配置项

Action: UpdateConfig Method: Post 请求 (platform_config.UpdateConfigRequest):

参数

类型

是否必填

说明

Key

string

true

配置项Key, @example: test_config_key

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

164/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Value

string

true

配置项值， @example: test_config_value

响应 (platform_config.UpdateConfigResponse):

参数

类型

是否必填

说明

删除配置项

Action: DeleteConfig Method: Post 请求 (platform_config.DeleteConfigRequest):

参数

类型

是否必填

说明

Key

string

true

配置项Key, @example: test_config_key

响应 (platform_config.DeleteConfigResponse):

参数

类型

是否必填

说明

获取配置项

Action: GetConfig Method: Post 请求 (platform_config.GetConfigRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

165/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Key

string

true

配置项Key, @example: test_config_key

响应 (platform_config.GetConfigResponse):

参数

类型

是否必填

说明

Result

platform_config.ConfigItem

true

结果数据

获取配置项列表

Action: ListConfig Method: Post 请求 (platform_config.ListConfigRequest):

参数

类型

是否必填

说明

Keys

list[string]

true

配置项Key列表, @example: ["test_config_key"]

响应 (platform_config.ListConfigResponse):

参数

类型

Result

map[string,

platform_config.ConfigItem]

是否必

填

true

说明

结果数据, @example: {"test_config_key":

$value}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

166/245

2026/1/30 22:26

创建⻜书配置项

空间、⽤户组织管理接⼜ - HiAgent Document

Action: CreateLarkConfig Method: Post 请求 (platform_config.CreateLarkConfigRequest):

参数

类型

是否必填

说明

Config

platform_config.LarkConfig

true

Top

base.TopParam

false

响应 (platform_config.CreateLarkConfigResponse):

参数

类型

是否必填

说明

修改登录配置

Action: UpdateLarkConfig Method: Post 请求 (platform_config.UpdateLarkConfigRequest):

参数

类型

是否必填

说明

Config

platform_config.LarkConfig

true

Top

base.TopParam

false

响应 (platform_config.UpdateLarkConfigResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

167/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

获取⻜书配置项

Action: GetLarkConfig Method: Post 请求 (platform_config.GetLarkConfigRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (platform_config.GetLarkConfigResponse):

参数

类型

是否必填

说明

Config

platform_config.LarkConfig

true

普通⽤户检查⻜书配置是否打开

Action: IsLarkEnable Method: Post 请求 (platform_config.IsLarkEnableRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

168/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (platform_config.IsLarkEnableResponse):

参数

类型

是否必填

说明

Enable

bool

true

Scope

string

true

删除⻜书配置项

Action: DeleteLarkConfig Method: Post 请求 (platform_config.DeleteLarkConfigRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (platform_config.DeleteLarkConfigResponse):

参数

类型

是否必填

说明

获取租户/workspace 维度统计信息

Action: GetStatisticInfo Method: Post 请求 (statistic.GetStatisticInfoRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

169/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必

填

说明

StatisticType

list[statistic.StatisticType]

true

如果有⼦类型，按照 Token-ModelLLMType 拼接，兼容

⽼版本请求

StartTime

string

EndTime

string

TenantID

string

WorkspaceID

string

Top

base.TopParam

响应 (statistic.GetStatisticInfoResponse):

true

true

false

false

false

RFC3339 2018-01-02T15:04:05Z

RFC3339 2018-01-02T15:04:05Z运营端查询指定租户数

据

参数

类型

StatisticInfos

map[statistic.StatisticType,

list[statistic.StatisticInfo]]

说明

是否必

填

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

170/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Format

string

获取 license 统计信息

false

返回数据中的时间格式，Date 按天返回聚

合数据, Hour 按⼩时返回聚合数据

Action: GetLicenseStatistic Method: Post 请求 (statistic.GetLicenseStatisticRequest):

参数

类型

是否必填

说明

StartTime

string

false

EndTime

string

true

时间格式遵守timeRFC3339

Top

base.TopParam

false

时间格式遵守timeRFC3339

响应 (statistic.GetLicenseStatisticResponse):

参数

类型

是否必填

说明

LicenseRemainingTime

i64

true

TenantCount

i64

true

The remaining time of the License (unit: days)

ExpiredTenantCount

i64

true

Number of tenants

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

171/245

2026/1/30 22:26

批量获取租户/workspace 统计总量

空间、⽤户组织管理接⼜ - HiAgent Document

Action: BatchGetStatisticInfo Method: Post 请求 (statistic.BatchGetStatisticInfoRequest):

参数

类型

是否必

填

说明

StatisticTypes

list[statistic.StatisticType]

true

如果有⼦类型，按照 Token-ModelLLMType 拼接，兼容

⽼版本请求

StartTime

string

EndTime

string

TenantID

string

WorkspaceID

string

Top

base.TopParam

响应 (statistic.BatchGetStatisticInfoResponse):

true

true

false

false

false

RFC3339 2018-01-02T15:04:05Z

RFC3339 2018-01-02T15:04:05Z运营端查询指定租户数

据

参数

类型

是否必填

说明

StatisticInfoMap

map[statistic.StatisticType, double]

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

172/245

2026/1/30 22:26

上报租户/workspace 维度统计信息

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ReportStatistic Method: Post 请求 (statistic.ReportStatisticRequest):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.StatisticInfo]

true

TenantID

string

Top

base.TopParam

false

false

响应 (statistic.ReportStatisticResponse):

参数

类型

是否必填

说明

获取指定资源详情统计图表

Action: GetStatisticDetailInfo Method: Post 请求 (statistic.GetStatisticDetailInfoRequest):

参数

类型

是否必填

说明

StartTime

string

EndTime

string

true

true

RFC3339 2018-01-02T15:04:05Z

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

173/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

ResourceID

string

true

ResourceType

statistic.StatisticDetailResourceType

true

StatisticTypes

list[statistic.StatisticType]

Top

base.TopParam

true

false

响应 (statistic.GetStatisticDetailInfoResponse):

参数

类型

是否必

填

说明

StatisticInfos

map[statistic.StatisticType,

list[statistic.StatisticDetail]]

Format

statistic.StatisticFormat

false

false

返回数据中的时间格式，Date 按天返回聚

合数据, Hour 按⼩时返回聚合数据

获取指定资源详情统计总量

Action: BatchGetStatisticTotal Method: Post 请求 (statistic.BatchGetStatisticTotalRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

174/245

2026/1/30 22:26

参数

类型

StartTime

string

EndTime

string

空间、⽤户组织管理接⼜ - HiAgent Document

是否必填

说明

true

true

RFC3339 2018-01-02T15:04:05Z

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

ResourceType

statistic.StatisticDetailResourceType

true

StatisticTypes

list[statistic.StatisticType]

ResourceID

string

Top

base.TopParam

true

true

false

响应 (statistic.BatchGetStatisticTotalResponse):

参数

类型

是否必填

说明

StatisticInfoMap

map[statistic.StatisticType, i64]

false

获取资源 top5 详情统计总量

Action: GetTopStatisticDetailInfo Method: Post 请求 (statistic.GetTopStatisticDetailInfoRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

175/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

StartTime

string

EndTime

string

true

true

RFC3339 2018-01-02T15:04:05Z

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

ResourceTypes

list[statistic.StatisticDetailResourceType]

true

StatisticType

statistic.StatisticType

true

TopN

i64

false

default 5

TenantID

string

Top

base.TopParam

false

false

响应 (statistic.GetTopStatisticDetailInfoResponse):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.StatisticDetailTotal]

false

上报资源详情统计信息

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

176/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ReportResourceStatistic Method: Post 请求 (statistic.ReportResourceStatisticRequest):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.ResourceStatisticDetail]

true

TenantID

string

Top

base.TopParam

false

false

响应 (statistic.ReportResourceStatisticResponse):

参数

类型

是否必填

说明

上报 token 详情统计信息

Action: ReportTokenStatistic Method: Post 请求 (statistic.ReportTokenStatisticRequest):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.TokenStatisticDetail]

true

TenantID

string

Top

base.TopParam

false

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

177/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (statistic.ReportTokenStatisticResponse):

参数

类型

是否必填

说明

获取指定模型 token 详情统计图表

Action: GetTokenStatisticDetail Method: Post 请求 (statistic.GetTokenStatisticDetailRequest):

参数

类型

StartTime

string

说明

是否

必填

true

EndTime

string

true

RFC3339 2018-01-02T15:04:05Z

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

ModelID

string

true

StatisticTypes

list[statistic.StatisticType]

true

Token,NewToken,TokenCost,NewTokenCost,TokenCost,New

Top

base.TopParam

false

响应 (statistic.GetTokenStatisticDetailResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

178/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必

填

说明

StatisticInfos

map[statistic.StatisticType,

list[statistic.TokenStatisticInfo]]

Format

statistic.StatisticFormat

false

false

返回数据中的时间格式，Date 按天返回

聚合数据, Hour 按⼩时返回聚合数据

获取指定模型 token 资源详情统计总量

Action: BatchGetTokenStatisticTotal Method: Post 请求 (statistic.BatchGetTokenStatisticTotalRequest):

参数

类型

StartTime

string

说明

是否

必填

true

EndTime

string

true

RFC3339 2018-01-02T15:04:05Z

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

StatisticTypes

list[statistic.StatisticType]

true

Token,NewToken,TokenCost,NewTokenCost,TokenData,New

ModelID

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

179/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (statistic.BatchGetTokenStatisticTotalResponse):

参数

类型

是否必填

说明

StatisticInfoMap

map[statistic.StatisticType, double]

false

获取 token top5 详情统计总量

Action: GetTopTokenStatistic Method: Post 请求 (statistic.GetTopTokenStatisticRequest):

参数

类型

StartTime

string

说明

是否

必填

true

EndTime

string

true

RFC3339 2018-01-02T15:04:05Z

WorkspaceID

string

false

RFC3339 2018-01-02T15:04:05Z

StatisticType

statistic.StatisticType

true

Token,NewToken,TokenCost,NewTokenCost,TokenData,NewToke

TopN

i64

false

default 5

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

180/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantID

string

Top

base.TopParam

false

false

响应 (statistic.GetTopTokenStatisticResponse):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.TokenStatisticTotal]

false

上报⻚⾯访问信息

Action: ReportPageView Method: Post 请求 (statistic.ReportPageViewRequest):

参数

类型

是否必填

说明

PVDataList

list[statistic.PVData]

true

TenantID

string

Top

base.TopParam

false

false

响应 (statistic.ReportPageViewResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

181/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

上报⽤户访问信息

Action: ReportUserVisitDataInner Method: Post 请求 (statistic.ReportUserVisitDataInnerRequest):

参数

类型

是否必填

说明

UserIDs

list[string]

Date

i64

true

true

Top

base.TopParam

false

响应 (statistic.ReportUserVisitDataInnerResponse):

参数

类型

是否必填

说明

获取 top n 数据

Action: GetTopNData Method: Post 请求 (statistic.GetTopNDataRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

182/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

StatisticType

statistic.StatisticType

true

StartTime

string

EndTime

string

Limit

i32

true

true

true

Source

statistic.UVPVSource

false

RFC3339 2018-01-02T15:04:05Z

RFC3339 2018-01-02T15:04:05Z

TenantID

string

false

运营端查询指定租户数据

Top

base.TopParam

false

响应 (statistic.GetTopNDataResponse):

参数

类型

是否必填

说明

Data

list[statistic.TopNData]

true

获取 uv、pv 统计信息

Action: GetDailyStatistic Method: Post 请求 (statistic.GetDailyStatisticRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

183/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

StatisticTypes

list[statistic.StatisticType]

true

StartTime

string

EndTime

string

true

true

RFC3339 2018-01-02T15:04:05Z

Format

statistic.StatisticFormat

true

RFC3339 2018-01-02T15:04:05Z

TenantID

string

false

运营端查询指定租户数据

Source

statistic.UVPVSource

false

统计来源

Top

base.TopParam

false

响应 (statistic.GetDailyStatisticResponse):

参数

类型

是否必填

说明

StatisticInfos

list[statistic.StatisticInfo]

false

Format

statistic.StatisticFormat

false

批量获取 uv、pv 统计信息

Action: BatchGetDailyStatisticTotal Method: Post 请求 (statistic.BatchGetDailyStatisticTotalRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

184/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必

填

说明

StatisticTypes

list[statistic.StatisticType]

true

StartTime

string

EndTime

string

TenantID

string

Top

base.TopParam

true

true

false

false

响应 (statistic.BatchGetDailyStatisticTotalResponse):

RFC3339 2018-01-02T15:04:05Z

RFC3339 2018-01-02T15:04:05Z运营端查询指定租户

数据

参数

类型

是否必填

说明

StatisticTotalMap

map[statistic.StatisticType, list[statistic.DailyStatisticTotal]]

false

检查⽤户组是否存在

Action: CheckUserGroup Method: Post 请求 (user_group.CheckUserGroupRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

185/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

GroupName

string

false

Top

base.TopParam

false

响应 (user_group.CheckUserGroupResponse):

参数

类型

是否必填

说明

Exist

bool

true

创建⽤户组

Action: CreateUserGroup Method: Post 请求 (user_group.CreateUserGroupRequest):

参数

类型

是否必填

说明

GroupName

string

Description

string

UserIDs

list[string]

OrgIDs

list[string]

true

false

false

false

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

186/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (user_group.CreateUserGroupResponse):

参数

类型

是否必填

说明

UserGroup

user_group.UserGroup

true

更新⽤户组

Action: UpdateUserGroup Method: Post 请求 (user_group.UpdateUserGroupRequest):

参数

ID

类型

string

GroupName

string

Description

string

是否必填

说明

true

false

false

Top

base.TopParam

false

响应 (user_group.UpdateUserGroupResponse):

参数

类型

是否必填

说明

UserGroup

user_group.UserGroup

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

187/245

2026/1/30 22:26

删除⽤户组

空间、⽤户组织管理接⼜ - HiAgent Document

Action: DeleteUserGroup Method: Post 请求 (user_group.DeleteUserGroupRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (user_group.DeleteUserGroupResponse):

参数

类型

是否必填

说明

获取⽤户组列表

Action: ListUserGroup Method: Post 请求 (user_group.ListUserGroupRequest):

参数

类型

是否必填

说明

Query

string

false

ListOpt

common.ListOption

false

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

188/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (user_group.ListUserGroupResponse):

参数

类型

是否必填

说明

Items

list[user_group.UserGroup]

true

Total

i64

true

创建⽤户组实体绑定关系

Action: CreateGroupMember Method: Post 请求 (user_group.CreateGroupMemberRequest):

参数

类型

是否必填

说明

GroupID

string

UserIDs

list[string]

OrgIDs

list[string]

true

false

false

Top

base.TopParam

false

响应 (user_group.CreateGroupMemberResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

189/245

2026/1/30 22:26

删除⽤户组实体绑定关系

空间、⽤户组织管理接⼜ - HiAgent Document

Action: RemoveGroupMember Method: Post 请求 (user_group.RemoveGroupMemberRequest):

参数

类型

是否必填

说明

GroupID

string

UserIDs

list[string]

OrgIDs

list[string]

true

false

false

Top

base.TopParam

false

响应 (user_group.RemoveGroupMemberResponse):

参数

类型

是否必填

说明

获取⽤户组实体绑定关系列表

Action: ListGroupMember Method: Post 请求 (user_group.ListGroupMemberRequest):

参数

类型

是否必填

说明

GroupID

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

190/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Query

string

false

IdentityType

enums.IdentityType

false

ListOpt

common.ListOption

false

Top

base.TopParam

false

响应 (user_group.ListGroupMemberResponse):

参数

类型

是否必填

说明

Items

list[user_group.GroupMember]

true

Total

i64

true

通过⽤户组 id 获取⽤户 id 列表

Action: ListUserIDByGroupID Method: Post 请求 (user_group.ListUserIDByGroupIDRequest):

参数

类型

是否必填

说明

GroupID

string

true

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

191/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (user_group.ListUserIDByGroupIDResponse):

参数

类型

是否必填

说明

UserIDs

list[string]

true

Total

i64

true

通过⽤户 id 获取⽤户组 id 列表

Action: ListGroupIDByUserID Method: Post 请求 (user_group.ListGroupIDByUserIDRequest):

参数

类型

是否必填

说明

UserID

string

true

Top

base.TopParam

false

响应 (user_group.ListGroupIDByUserIDResponse):

参数

类型

是否必填

说明

GroupIDs

list[string]

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

192/245

2026/1/30 22:26

通过组织 id 获取⽤户组 id 列表

空间、⽤户组织管理接⼜ - HiAgent Document

Action: ListGroupIDByOrgIDs Method: Post 请求 (user_group.ListGroupIDByOrgIDsRequest):

参数

OrgIDs

类型

是否必填

说明

list[string]

true

NeedDirectRelated

bool

false

是否需要直接关联的⽤户组

Top

base.TopParam

false

响应 (user_group.ListGroupIDByOrgIDsResponse):

参数

类型

是否必填

说明

GroupIDs

list[string]

true

通过⽤户组 id 列表获取⽤户组信息列表

Action: BatchGetGroupByIDs Method: Post 请求 (user_group.BatchGetGroupByIDsRequest):

参数

类型

是否必填

说明

IDs

list[string]

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

193/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (user_group.BatchGetGroupByIDsResponse):

参数

类型

是否必填

说明

GroupMap

map[string, user_group.UserGroup]

true

获取审批配置

Action: GetApprovalConfig Method: Post 请求 (approval.GetApprovalConfigRequest):

参数

类型

是否必

填

说明

SupportApproveKinds

list[approval.Kind]

true

⽀持的审核类型，可填⼊APPPublish、PluginRelease、

ModelPublish、ModelServicePublish等

Top

base.TopParam

false

响应 (approval.GetApprovalConfigResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

194/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

configs

list[approval.Config]

true

ApprovalCallBackURL

string

true

更新审批配置

Action: UpdateApprovalConfig Method: Post 请求 (approval.UpdateApprovalConfigRequest):

参数

Kind

Type

类型

是否必填

说明

approval.Kind

false

approval.ConfigType

true

ExternalConfig

approval.ExternalConfig

false

KindList

list[approval.Kind]

false

Top

base.TopParam

false

⽀持maas批量更新场景

响应 (approval.UpdateApprovalConfigResponse):

参数

类型

是否必填

说明

创建审批单

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

195/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document
Action: CreateApproval Method: Post 请求 (approval.CreateApprovalRequest):

参数

类型

是否必填

说明

TargetID

string

TargetKey

string

TargetName

string

true

true

true

审批对象ID

审批对象唯⼀性标识

审批对象名称

WorkspaceID

string

false

审批对象所属空间ID

Kind

approval.Kind

true

审批类型

ConfigID

string

Icon

string

Payload

string

true

true

true

审批配置

审批对象图标

业务相关负载

Top

base.TopParam

false

响应 (approval.CreateApprovalResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

196/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ID

string

true

审批ID

Status

approval.Status

true

审批单状态

通过审批

Action: ApproveApproval Method: Post 请求 (approval.ActionRequest):

参数

类型

是否必填

说明

ID

string

Message

string

true

false

名称

描述

Top

base.TopParam

false

响应 (approval.ActionResponse):

参数

类型

是否必填

说明

驳回审批

Action: RejectApproval Method: Post 请求 (approval.ActionRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

197/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ID

string

Message

string

true

false

名称

描述

Top

base.TopParam

false

响应 (approval.ActionResponse):

参数

类型

是否必填

说明

撤回审批

Action: RevokeApproval Method: Post 请求 (approval.ActionRequest):

参数

类型

是否必填

说明

ID

string

Message

string

true

false

名称

描述

Top

base.TopParam

false

响应 (approval.ActionResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

198/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

再次提交审批

Action: RecreateApproval Method: Post 请求 (approval.RecreateApprovalRequest):

参数

类型

是否必填

说明

ID

string

true

名称

Top

base.TopParam

false

响应 (approval.RecreateApprovalResponse):

参数

类型

是否必填

说明

ID

string

true

新的审批ID

获取我提交的审批单

Action: ListCommittedApproval Method: Post 请求 (approval.ListRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

199/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Filter

approval.ApprovalFilters

false

过滤条件

Pagination

common.ListOption

false

分⻚条件

Top

base.TopParam

false

响应 (approval.ListResponse):

参数

类型

是否必填

说明

Total

i64

true

Items

list[approval.Item]

true

获取我的请求审批单

Action: ListRequestApproval Method: Post 请求 (approval.ListRequest):

参数

类型

是否必填

说明

Filter

approval.ApprovalFilters

false

过滤条件

Pagination

common.ListOption

false

分⻚条件

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

200/245

2026/1/30 22:26

响应 (approval.ListResponse):

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Total

i64

true

Items

list[approval.Item]

true

获取审批单详情

Action: GetApprovalDetail Method: Post 请求 (approval.GetApprovalDetailRequest):

参数

类型

是否必填

说明

ID

string

true

审批ID

Top

base.TopParam

false

响应 (approval.GetApprovalDetailResponse):

参数

类型

是否必填

说明

ApproveDetail

approval.Item

false

审批 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

201/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

确认审批单，业务⽅收到审批通过的消息，处理完业务逻辑，调⽤该接⼝确认审批单

Action: ConfirmApproval Method: Post 请求 (approval.ConfirmApprovalRequest):

参数

类型

是否必填

说明

ID

string

true

审批单id

Status

approval.Status

true

审批单状态

ErrMsg

string

false

错误信息

Top

base.TopParam

false

响应 (approval.ConfirmApprovalResponse):

参数

类型

是否必填

说明

审批单是否存在未完成的审批

Action: HasInProgressApproval Method: Post 请求 (approval.HasInProgressApprovalRequest):

参数

类型

是否必填

说明

TargetKey

string

true

审批对象唯⼀性标识

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

202/245

2026/1/30 22:26

Kind

Top

空间、⽤户组织管理接⼜ - HiAgent Document

approval.Kind

true

审批类型

base.TopParam

false

响应 (approval.HasInProgressApprovalResponse):

参数

类型

是否必填

说明

HasInProgress

bool

true

是否存在审批中状态的审批单

审批回调

Action: ApprovalExternalCallback Method: Post 请求 (approval.ApprovalExternalCallbackRequest):

参数

类型

是否必填

说明

ApprovalID

string

true

审批单ID

Status

approval.Status

true

审批单流转状态

StatusMessage

string

Reason

string

true

true

审批单状态描述

审批单备注

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

203/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (approval.ApprovalExternalCallbackResponse):

参数

类型

是否必填

说明

创建标签

Action: CreateLabel Method: Post 请求 (label.CreateLabelRequest):

参数

类型

是否必填

说明

Name

string

LabelCode

string

LabelType

string

true

true

true

标签名称

标签code

Top

base.TopParam

false

标签类型** Top相关的参数，前端不需要处理*/

响应 (label.CreateLabelResponse):

参数

类型

是否必填

说明

更新标签

Action: UpdateLabel Method: Post 请求 (label.UpdateLabelRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

204/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

LabelType

string

LabelCode

string

true

true

标签类型

Name

string

false

标签code

Status

i32

false

标签名称

Top

base.TopParam

false

启⽤状态 0 未启⽤ 1 启⽤** Top相关的参数，前端不需要处理*/

响应 (label.UpdateLabelResponse):

参数

类型

是否必填

说明

删除标签

Action: DeleteLabel Method: Post 请求 (label.DeleteLabelRequest):

参数

类型

是否必填

说明

LabelType

string

LabelCode

string

true

true

标签类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

205/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

标签code** Top相关的参数，前端不需要处理*/

响应 (label.DeleteLabelResponse):

参数

类型

是否必填

说明

获取标签列表

Action: ListLabel Method: Post 请求 (label.ListLabelRequest):

参数

类型

是否必填

说明

LabelTypes

list[string]

false

Name

string

false

标签类型

PageNumber

i32

false

标签名称

PageSize

i32

false

⻚码

Order

string

false

每⻚数量

Status

i32

false

排序字段 可填 ASC DESC， 默认DESC

LabelCodes

list[string]

false

启⽤状态 0 未启⽤ 1 启⽤

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

206/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

标签编码** Top相关的参数，前端不需要处理*/

响应 (label.ListLabelResponse):

参数

类型

是否必填

说明

Labels

list[label.Label]

true

Total

i32

true

标签列表

获取标签列表（管理员⽤）

Action: ListLabelForAdmin Method: Post 请求 (label.ListLabelRequest):

参数

类型

是否必填

说明

LabelTypes

list[string]

false

Name

string

false

标签类型

PageNumber

i32

false

标签名称

PageSize

i32

false

⻚码

Order

string

false

每⻚数量

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

207/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Status

i32

false

排序字段 可填 ASC DESC， 默认DESC

LabelCodes

list[string]

false

启⽤状态 0 未启⽤ 1 启⽤

Top

base.TopParam

false

标签编码** Top相关的参数，前端不需要处理*/

响应 (label.ListLabelResponse):

参数

类型

是否必填

说明

Labels

list[label.Label]

true

Total

i32

true

标签列表

获取标签类型列表

Action: ListLabelType Method: Post 请求 (label.ListLabelTypeRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (label.ListLabelTypeResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

208/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

LabelTypes

list[label.LabelType]

true

标签是否存在

Action: CheckLabelExist Method: Post 请求 (label.CheckLabelExistRequest):

参数

类型

是否必填

说明

LabelType

string

true

LabelCode

string

false

标签类型

Name

string

false

标签code

Top

base.TopParam

false

标签名称** Top相关的参数，前端不需要处理*/

响应 (label.CheckLabelExistResponse):

参数

类型

是否必填

说明

Exist

bool

true

更新标签引⽤

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

209/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateLabelRef Method: Post 请求 (label.UpdateLabelRefRequest):

参数

类型

是否必填

说明

ResourceID

string

Source

string

LabelCodes

list[string]

LabelType

string

true

true

true

true

资源ID

资源来源,app-center,maas ...，智能体可能有不同来源，id相同

LabelCode列表

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (label.UpdateLabelRefResponse):

参数

类型

是否必填

说明

删除标签引⽤

Action: DeleteLabelRef Method: Post 请求 (label.DeleteLabelRefRequest):

参数

类型

是否必填

说明

ResourceIDs

list[string]

true

资源ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

210/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Source

string

true

资源来源,app-center,maas ...

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (label.DeleteLabelRefResponse):

参数

类型

是否必填

说明

批量更新标签引⽤

Action: BatchUpdateLabelRef Method: Post 请求 (label.BatchUpdateLabelRefRequest):

参数

类型

是否必填

说明

ResourceIDs

list[string]

Source

string

LabelCodes

list[string]

LabelType

string

true

true

true

true

资源ID

资源来源,app-center,maas ...，智能体可能有不同来源，id相同

LabelCode列表

Top

base.TopParam

false

Top相关的参数，前端不需要处理

响应 (label.BatchUpdateLabelRefResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

211/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

创建 Token 包

Action: CreateTokenPackage Method: Post 请求 (token.CreateTokenPackageRequest):

参数

类型

是否必填

说明

Name

string

TenantID

string

true

true

BillingType

common.BillingType

true

TotalAmount

double

true

Top

base.TopParam

false

响应 (token.CreateTokenPackageResponse):

参数

类型

是否必填

说明

TokenPackage

common.TokenPackage

true

更新 Token 包

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

212/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Action: UpdateTokenPackage Method: Post 请求 (token.UpdateTokenPackageRequest):

参数

ID

Name

类型

string

string

TotalAmount

double

是否必填

说明

true

false

false

Top

base.TopParam

false

响应 (token.UpdateTokenPackageResponse):

参数

类型

是否必填

说明

TokenPackage

common.TokenPackage

true

获取 Token 包

Action: GetTokenPackage Method: Post 请求 (token.GetTokenPackageRequest):

参数

类型

是否必填

说明

ID

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

213/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Top

base.TopParam

false

响应 (token.GetTokenPackageResponse):

参数

类型

是否必填

说明

TokenPackage

common.TokenPackage

true

列出 Token 包

Action: ListTokenPackages Method: Post 请求 (token.ListTokenPackagesRequest):

参数

类型

是否必填

说明

ListOption

common.ListOption

false

BillingType

common.BillingType

false

Name

string

Top

base.TopParam

false

false

响应 (token.ListTokenPackagesResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

214/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Items

list[common.TokenPackage]

true

Total

i64

true

运营端列出 Token 包

Action: ListTokenPackagesForAdmin Method: Post 请求 (token.ListTokenPackagesForAdminRequest):

参数

类型

是否必填

说明

ListOption

common.ListOption

false

BillingType

common.BillingType

false

TenantID

string

Name

string

Top

base.TopParam

false

false

false

响应 (token.ListTokenPackagesResponse):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

215/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Items

list[common.TokenPackage]

true

Total

i64

true

删除 Token 包

Action: DeleteTokenPackage Method: Post 请求 (token.DeleteTokenPackageRequest):

参数

类型

是否必填

说明

ID

string

true

Top

base.TopParam

false

响应 (token.DeleteTokenPackageResponse):

参数

类型

是否必填

说明

上报 Token 消耗量

Action: ReportTokenConsumption Method: Post 请求 (token.ReportTokenConsumptionRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

216/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TenantID

string

true

BillingType

common.BillingType

true

租户 ID

ConsumedTokens

double

true

ModelID

string

false

消耗的 Token 数量

响应 (token.ReportTokenConsumptionResponse):

参数

类型

是否必填

说明

Success

bool

true

Message

string

false

上报是否成功

获取租户消耗量

Action: GetTenantTokenPackageInner Method: Post 请求 (token.GetTenantTokenPackageInnerRequest):

参数

类型

是否必填

说明

TenantID

string

true

BillingType

common.BillingType

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

217/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (token.GetTenantTokenPackageInnerResponse):

参数

类型

是否必填

说明

TotalAmount

double

true

UsedAmount

double

true

检查租户 Token 包是否存在

Action: CheckTenantTokenPackage Method: Post 请求 (token.CheckTenantTokenPackageRequest):

参数

类型

是否必填

说明

Name

string

true

响应 (token.CheckTenantTokenPackageResponse):

参数

类型

是否必填

说明

Exist

bool

true

创建公告

Action: CreateAnnouncement Method: Post 请求 (announcement.CreateAnnouncementRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

218/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Content

string

ExpiredTime

string

true

true

Top

base.TopParam

false

rfc3339 format, utc e.g. 2023-01-01T00:00:00Z

响应 (announcement.CreateAnnouncementResponse):

参数

类型

是否必填

说明

Announcement

announcement.Announcement

true

更新公告状态

Action: UpdateAnnouncement Method: Post 请求 (announcement.UpdateAnnouncementRequest):

参数

类型

是否必填

说明

ID

string

Status

i32

true

true

Top

base.TopParam

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

219/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

响应 (announcement.UpdateAnnouncementResponse):

参数

类型

是否必填

说明

Announcement

announcement.Announcement

true

列出公告

Action: ListAnnouncement Method: Post 请求 (announcement.ListAnnouncementRequest):

参数

类型

是否必填

说明

ListOpt

common.ListOption

true

Top

base.TopParam

false

响应 (announcement.ListAnnouncementResponse):

参数

类型

是否必填

说明

Items

list[announcement.Announcement]

true

Total

i64

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

220/245

2026/1/30 22:26

获取最新公告

空间、⽤户组织管理接⼜ - HiAgent Document

Action: GetLatestAnnouncement Method: Post 请求 (announcement.GetLatestAnnouncementRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (announcement.GetLatestAnnouncementResponse):

参数

类型

是否必填

说明

Announcement

announcement.Announcement

true

更新配置（管理后台）

Action: UpsertConfig Method: Post 请求 (config.UpsertConfigRequest):

参数

类型

是否必填

说明

Module

string

Key

Value

string

string

true

true

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

221/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

NeedEncrypt

bool

ValueType

string

false

false

Top

base.TopParam

false

响应 (config.UpsertConfigResponse):

参数

类型

是否必填

说明

⻚⾯批量更新配置（管理后台）

Action: BatchUpsertConfig Method: Post 请求 (config.BatchUpsertConfigRequest):

参数

类型

是否必填

说明

Module

string

true

ConfigMap

map[string, config.ConfigValue]

true

Top

base.TopParam

false

响应 (config.BatchUpsertConfigResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

222/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

获取配置（管理后台）

Action: GetConfigByModuleForAdmin Method: Post 请求 (config.GetConfigByModuleForAdminRequest):

参数

类型

是否必填

说明

Module

string

true

Top

base.TopParam

false

响应 (config.GetConfigByModuleForAdminResponse):

参数

类型

是否必填

说明

ConfigMap

map[string, config.Config]

true

获取模块配置（服务）

Action: GetConfigByModule Method: Post 请求 (config.GetConfigByModuleRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

223/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Module

string

true

Top

base.TopParam

false

响应 (config.GetConfigByModuleResponse):

参数

类型

是否必填

说明

ConfigMap

map[string, string]

true

获取配置（服务）

Action: GetConfigValue Method: Post 请求 (config.GetConfigValueRequest):

参数

类型

是否必填

说明

Module

string

string

Key

Top

base.TopParam

false

true

true

响应 (config.GetConfigValueResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

224/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Value

string

true

批量获取配置（服务）

Action: BatchGetConfigValue Method: Post 请求 (config.BatchGetConfigValueRequest):

参数

类型

是否必填

说明

Module

string

Keys

list[string]

true

true

Top

base.TopParam

false

响应 (config.BatchGetConfigValueResponse):

参数

类型

是否必填

说明

ConfigMap

map[string, string]

true

获取云服务配置（普通⽤户访问指定配置）

Action: GetCloudServerConfig Method: Post 请求 (config.GetCloudServerConfigRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

225/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (config.GetCloudServerConfigResponse):

参数

类型

是否必填

说明

AsrEnable

bool

true

TtsEnable

bool

true

Calling

string

true

获取 IAM 配置（普通⽤户访问指定配置）

Action: GetIamConfig Method: Post 请求 (config.GetIamConfigRequest):

参数

类型

是否必填

说明

Top

base.TopParam

false

响应 (config.GetIamConfigResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

226/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

OrgMaxDepth

i32

true

结构体定义

accesskey.AccessKey

说明:

参数

ID

类型

是否必填

说明

string

true

Creator

string

true

Updater

string

true

CreatedTime

string

true

UpdatedTime

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

227/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

AccessKey

string

true

SecretKey

string

true

IdentityType

i8

true

IdentityID

string

true

TenantID

string

true

Status

i8

true

action.Action

说明:

参数

ID

类型

是否必填

说明

string

true

CreateTime

string

true

UpdateTime

string

true

Action

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

228/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Version

string

true

ServiceName

string

true

ApiName

string

true

ApiType

string

true

Path

string

true

Timeout

i32

true

IsAuth

Status

i8

i8

true

true

QpsLimit

i32

true

action_resource.ResouceParam

说明:

参数

Key

类型

是否必填

说明

string

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

229/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Position

string

true

ResourceName

string

true

Service

string

true

announcement.Announcement

说明:

参数

ID

类型

是否必填

说明

string

true

Content

string

true

ExpiredTime

string

true

Status

i32

true

rfc3339 format, utc e.g. 2023-01-01T00:00:00Z

CreateTime

i64

true

0: offline 1: normal

approval.ApprovalFilters

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

230/245

2026/1/30 22:26

参数

ID

类型

string

空间、⽤户组织管理接⼜ - HiAgent Document

是否必填

说明

false

审批ID 查询

TargetNameSearch

string

false

审批对象模糊查询

StatusContains

list[approval.Status]

false

状态查询

Kind

approval.Kind

false

审批类型

approval.Config

说明:

参数

ID

Kind

Type

类型

string

approval.Kind

approval.ConfigType

是否必填

说明

true

true

true

审批配置ID

审批对象

审批类型

ExternalConfig

approval.ExternalConfig

false

三⽅审批配置

NativeConfig

approval.NativeConfig

false

本地审批配置

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

231/245

2026/1/30 22:26

approval.ConfigType

说明:

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

ConfigTypeDisabled

string

false

枚举值：Disabled。

ConfigTypeExternal

string

false

枚举值：External。

ConfigTypeNative

string

false

枚举值：Native。

approval.ExternalConfig

说明:

参数

类型

是否必填

说明

EventURL

string

true

审批URL

approval.ExternalDetail

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

232/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

DetailURL

string

true

三⽅审批链接

approval.Item

说明:

参数

ID

TargetID

TargetName

类型

string

string

string

是否必填

说明

true

true

true

审批ID

审批对象ID

审批对象名称

TargetWorkspaceID

string

false

审批对象所属空间ID

Kind

Icon

Type

approval.Kind

string

true

true

审批类型

图标

approval.ConfigType

true

审批配置

ExternalDetail

approval.ExternalDetail

false

三⽅审批详情

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

233/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

Status

approval.Status

CreateUser

UpdateUser

string

string

true

true

审批状态

审批发起⼈ID

false

审批更新⼈ID

Approvers

list[string]

false

审批⼈ID

CreatedAt

UpdatedAt

ApprovedAt

StatusMessage

Reason

CreateUserIcon

string

string

string

string

string

string

true

true

创建时间

审批更新时间

false

审批完成时间

false

状态描述

false

审批备注

false

审批发起⼈图标

TargetWorkspaceName

string

false

审批对象所属空间名称

Payload

CreateUserName

string

string

true

true

业务相关负载

审批发起⼈名称

UpdateUserName

string

false

审批更新⼈名称

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

234/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ApproverNames

list[string]

false

审批⼈名称

ConfigInfo

approval.Config

true

当前审批单的审批配置

approval.Kind

说明:

参数

类型

是否必填

说明

KindAppPublish

string

false

枚举值：AppPublish。

KindPluginRelease

string

false

枚举值：PluginRelease。

KindModelPublish

string

false

枚举值：ModelPublish。

KindModelServicePublish

string

false

枚举值：ModelServicePublish。

approval.NativeConfig

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

235/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

ApproverRole

string

true

审批⻆⾊

CondType

string

true

审批⽅式

approval.Status

说明:

参数

类型

是否必

填

说明

StatusInProgress

string

false

枚举值：InProgress。

StatusApprovedWaitingHandle

string

false

枚举值：ApprovedWaitingHandle。审批通过，等待业务处

理，内部状态，对外展示位 StatusInProgress

StatusApproved

string

false

枚举值：Approved。审批通过，等待业务处理，内部状态，对

外展示位 StatusInProgress

StatusRejected

string

false

枚举值：Rejected。审批通过，等待业务处理，内部状态，对

外展示位 StatusInProgress

StatusRevoked

string

false

枚举值：Revoked。审批通过，等待业务处理，内部状态，对外

展示位 StatusInProgress

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

236/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

StatusFailed

string

false

枚举值：Failed。审批通过，等待业务处理，内部状态，对外展

示位 StatusInProgress

audit_record.ActionRecord

说明:

参数

类型

ActionTime

string

Action

Version

Service

TenantId

string

string

string

string

IdentityType

i32

IdentityId

string

是否必

填

说明

action Time: 2006-01-

02T15:04:05.999999999Z07:00

true

true

true

true

true

true

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

237/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

IdentityName

string

AccessKey

string

HttpStatus

i32

ErrorCode

RequestId

ClientIp

string

string

string

ProjectName

string

ApiName

string

true

true

true

true

true

true

true

true

Detail

audit_record.ActionRecordDetail

false

WorkspaceID

string

IsPlatformAdmin

bool

CreatedTime

string

UpdatedTime

string

true

true

true

true

AuditParams

list[audit_record.AuditParam]

false

created time: 2006-01-02T15:04:05Z07:00

updated time: 2006-01-02T15:04:05Z07:00

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

238/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

audit_record.ActionRecordDetail

说明:

参数

类型

是否必填

说明

Resources

list[string]

true

请求资源

audit_record.AuditParam

说明:

参数

类型

是否必填

说明

ResourceName

string

true

Value

string

true

base.TopParam

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

239/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

RequestID

string

true

请求的 RequestId

TenantID

string

true

租户 ID

UserID

string

true

⼦账号 ID，能够访问租户授权的资源

RegionKey

string

true

区域 ID

DestService

string

true

请求的⽬的服务

DestAction

string

true

请求的⽬的服务 Action

Version

string

true

请求的版本

RealIp

string

false

请求的真实 IP

IdentityType

string

true

请求的身份类型

batch_task.BatchTask

说明:

参数

TaskID

类型

string

是否必填

说明

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

240/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

TaskType

FileURL

string

string

true

false

TaskStatus

batch_task.BatchTaskStatus

true

Creator

Updater

string

string

TotalCount

i32

SuccessfulCount

i32

FailedCount

i32

ErrorMsg

string

CreatedTime

string

UpdatedTime

string

FinishedTime

string

batch_task.BatchTaskStatus

说明: 枚举类型

true

true

true

true

true

false

true

true

true

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

241/245

2026/1/30 22:26

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

Created

i32

false

枚举值:1

BusinessWaiting

i32

false

枚举值:2

Processing

i32

false

枚举值:3

Finish

Fail

i32

false

枚举值:4

i32

false

枚举值:5

batch_task.RemoteUserTask

说明:

参数

类型

是否必填

说明

UserName

string

true

Status

batch_task.SubTaskStatus

true

ErrorMsg

string

false

batch_task.SubTaskStatus

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

242/245

2026/1/30 22:26

说明: 枚举类型

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

WaitingForProcessing

i32

false

枚举值:0

Successful

i32

false

枚举值:1

Failed

i32

false

枚举值:2

batch_task.UserTask

说明:

参数

类型

是否必填

说明

UserName

string

DisplayName

string

RoleName

string

true

true

true

Status

batch_task.SubTaskStatus

true

ErrorMsg

string

false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

243/245

2026/1/30 22:26

common.BillingType

说明: 枚举类型

空间、⽤户组织管理接⼜ - HiAgent Document

参数

类型

是否必填

说明

PRESET

i32

false

枚举值:1

NON_PRESET

i32

false

枚举值:2

common.ListOption

说明: ListOption

参数

Sort

类型

是否必填

说明

list[common.Sorter]

false

PageNumber

i64

false

排序字段PageNumber default 1, must be greater than 0

PageSize

i64

false

PageSize default 10, must be greater than 0

common.Product

说明: 产品

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

244/245

2026/1/30 22:26

参数

类型

是否必填

说明

空间、⽤户组织管理接⼜ - HiAgent Document

ProductDev

string

false

枚举值：Dev。产品

ProductDevOps

string

false

枚举值：DevOps。产品

ProductMaasInfer

string

false

枚举值：MaasInfer。产品

ProductMaasTraining

string

false

枚举值：MaasTraining。产品

ProductVolcnova

string

false

枚举值：volcnova。产品

common.Project

说明: 项⽬

上⼀⻚

知识库接⼝

下⼀⻚

智能体应⽤全量接⼝

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/space-user-organization-management-interface

245/245

