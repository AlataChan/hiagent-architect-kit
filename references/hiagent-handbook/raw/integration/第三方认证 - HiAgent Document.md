---
title: "第三方认证"
summary: "第三方认证集成"
tags: ["HiAgent", "auth", "third-party"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

第三⽅认证 - HiAgent Document
⽂档中⼼
简体中⽂

ON THIS PAGE

SSO 配置

LDAP/AD 认证⽅式

CAS SSO 认证⽅式

OAuth 2.0 SSO 认证⽅式

管理 SSO 登录设置

身份映射

导⼊⽤户/添加⽤户

管理身份映射

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

1/20

1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理-第三⽅认证-SSO 配置⻚⾯3. ⽀持 LDAP/AD、CAS SSO、OAuth 2.0 SSO 三种不同类型的 SSO 配置⽅式4. 按所需的第三⽅认证⽅式填写表单，提交后即可按该⽅式进⾏单点登录第三⽅认证SSO 配置API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置系统设置第三⽅认证HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝API资源管理运营分析系统管理组织管理模型管理空间管理智能体管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置系统设置第三⽅认证HiAgent OpenAPI 通⽤说明智能体API调⽤平台接⼝调⽤智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

2/20

配置项说明租户名称默认填充当前账号所在租户，不可编辑第三⽅认证⽅式必填单选框，可选择的认证⽅式包含： - LDAP/AD：填写LDAP/AD ServerURL等信息完成配置 - CAS SSO：填写CAS Server端认证地址、回调地址等信息完成配置 - OAuth 2.0 SSO：填写OAuth 2.0 Server端认证地址、回调地址等信息完成配置同⼀个租户仅可允许开启⼀个SSO配置，当创建成功时，默认开启当前的SSO配置，同⼀租户的其他SSO配置将关闭强制跳转SSO登录⻚必填默认开启，开启后将强制跳转⾄SSO登录⻚；关闭后将跳转⾄HiAgent登录⻚LDAP/AD 认证⽅式2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

3/20

选择 LDAP/AD 认证⽅式，填写如下表单配置项说明服务器类型必填单选框，可选项包含：LDAP（默认）、AD服务器必填2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

4/20

URL输⼊服务器 URL账号必填输⼊对接的服务器账号⻓度【1，255】个字符密码必填输⼊服务器账号的密码⻓度【1，255】个字符⽤户根 DN必填输⼊⽤户根 DN，如 dc=test，dc=com⻓度【1，255】个字符⽤户对象类名必填输⼊⽤户对象类名，如 organizationalperson⻓度【1，255】个字符⽤户唯⼀标识必填输⼊⽤户唯⼀标识，如 uid⻓度【1，255】个字符测试连通性必填根据填写的信息及账号和密码，使⽤该账号登录服务器，进⾏连通性测试2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

5/20

邮箱字段⾮必填输⼊ LDAP 中邮箱对应的字段，如 mail⻓度【1，128】个字符⼿机号字段⾮必填输⼊ LDAP 中⼿机号对应的字段，如 mobile⻓度【1，128】个字符⽤户ID字段⾮必填⽀持英⽂、数字、下划线（_）、（.、:）请根据接⼝定义配置补充字段名⻓度【1，128】个字符⽤户⻆⾊必填设置SSO登录后创建⽤户的默认⻆⾊（普通⽤户或访客），同时也可以配置表达式来指定例外的情况表达式⾮必填例外情况的条件表达式，可参考右侧示例中的表达式填写⻓度不超过500个字符条件表达式语法："key=value" → 精确匹配，⽐较运算符⽀持'=','!=', '>', '<','>=', '<='2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

6/20

"key=/regex/" → 正则匹配（value⽤/包裹） ，⽐较运算符仅⽀持'=','!='运算符优先级示例：选择 CAS SSO 认证⽅式，填写如下表单⽀持开启参数配置，对接⼝参数进⾏名称映射、传参路径⾃定义[    ('(', ')'),          # 括号优先级最⾼    ('NOT',),            # ⾮运算    ('AND',)             # 与运算    ('OR')               # 或运算    ('=', '!=', '>', '<', '>=', '<='),  # ⽐较运算符]CAS SSO 认证⽅式2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

7/20

配置项说明LoginURL必填CAS服务端登录地址⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开可对`service`参数⾃定义名称LogoutURL必填CAS服务端登出地址2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

8/20

⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开ValidateURL必填CAS服务端验证URL⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开可对`ticket`参数⾃定义名称⽤户信息传递⽅式配置获取⽤户详情的 URL 及对应的参数定义 - ⽤户名参数： - 必填 - ⽤户名传递使⽤的参数，如 fullName，需根据接⼝参数定义配置 - ⻓度【1，255】个字符 - ⽤户ID参数 - ⾮必填 - ⽤户ID传递使⽤的参数，如 user_id。若路径特殊请同时补⻬，例如data.info.user_id，需根据接⼝参数定义配置 - ⻓度【1，255】个字符 - ⽤户显示名参数 - ⾮必填 - ⽤户显示名传递使⽤的参数，如display_name。若路径特殊请同时补⻬，例如data.info.display_name，需根据接⼝参数定义配置 - ⻓度【1，255】个字符 - ⽤户⻆⾊ - 必填 - 设置SSO登录后创建⽤户的默认⻆⾊（普通⽤户或访客），同时也可以配置表达式来指定例外的情况- 表达式 - ⾮必填 - 例外情况的条件表达式，可参考右侧示例中的表达式填写 - ⻓度不超过500个字符 - 条件表达式语法： -`"key=value"` → 精确匹配，⽐较运算符⽀持`'='`,`'!='`, `'>'`,`'<'`, `'>='`, `'<='` - `"key=/regex/"` → 正则匹配（value⽤`/`包裹） ，⽐较运算符仅⽀持`'='`,`'!='` - 运算符优先级2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

9/20

示例：⽤户⼿机参数⾮必填⽤户⼿机传递使⽤的参数，如 telephone。若路径特殊请同时补⻬，例如 data.info.telephone，需根据接⼝参数定义配置⻓度【1，255】个字符⽤户邮箱参数⾮必填⽤户邮箱传递使⽤的参数，如 email。若路径特殊请同时补⻬，例如 data.info.email，需根据接⼝参数定义配置⻓度【1，255】个字符选择 OAuth 2.0 SSO 认证⽅式，填写如下表单⽀持开启参数配置，对接⼝参数进⾏名称映射、传参路径⾃定义[    ('(', ')'),          # 括号优先级最⾼    ('NOT',),            # ⾮运算    ('AND',)             # 与运算    ('OR')               # 或运算    ('=', '!=', '>', '<', '>=', '<='),  # ⽐较运算符]OAuth 2.0 SSO 认证⽅式2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

10/20

配置项说明AuthorizeUri必填授权码获取URL2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

11/20

⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开可对`client_id`、`redirect_url`、`response_type`参数⾃定义名称RedirectUri必填OAuth 2.0 Server重定向地址⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开ClientId必填OAuth 2.0 Server的ClientId⻓度【1，255】个字符ClientSecret必填OAuth 2.0 Server的ClientSecret⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开TokenUri必填access_token令牌获取URL⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

12/20

⽀持定义选择query、body、form传参⽅式⾃定义`client_secret`、`grant_type`参数名⽤户信息传递⽅式⾮必填⽤户详情获取URL，可选择：单独传递、跟随Token传递两种⽅式单独传递要求填写 ⽤户名信息获取地址 - ⽤户详情获取URL -⻓度【1，512】个字符 - 必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开⽤户参数⽤户名参数 - 必填 - ⽤户名传递使⽤的参数，如 fullName。若路径特殊请同时补⻬，例如 data.info.fullName，需根据接⼝参数定义配置 - ⻓度【1，255】个字符⽤户ID参数⾮必填⽤户ID传递使⽤的参数，如 user_id。若路径特殊请同时补⻬，例如 data.info.user_id，需根据接⼝参数定义配置⻓度【1，255】个字符⽤户显示名参数⾮必填⽤户显示名传递使⽤的参数，如 display_name。若路径特殊请同时补⻬，例如 data.info.display_name，需根据接⼝参数定义配置⻓度【1，255】个字符⽤户⻆⾊必填2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

13/20

设置SSO登录后创建⽤户的默认⻆⾊（普通⽤户或访客），同时也可以配置表达式来指定例外的情况表达式⾮必填例外情况的条件表达式，可参考右侧示例中的表达式填写⻓度不超过500个字符条件表达式语法："key=value" → 精确匹配，⽐较运算符⽀持'=','!=','>', '<', '>=', '<='"key=/regex/" → 正则匹配（value⽤/包裹） ，⽐较运算符仅⽀持'=','!='运算符优先级示例：⽤户⼿机参数⾮必填⽤户⼿机传递使⽤的参数，如 telephone。若路径特殊请同时补⻬，例如 data.info.telephone，需根据接⼝参数定义配置⻓度【1，255】个字符[    ('(', ')'),          # 括号优先级最⾼    ('NOT',),            # ⾮运算    ('AND',)             # 与运算    ('OR')               # 或运算    ('=', '!=', '>', '<', '>=', '<='),  # ⽐较运算符]2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

14/20

⽤户邮箱参数⾮必填⽤户邮箱传递使⽤的参数，如 email。若路径特殊请同时补⻬，例如 data.info.email，需根据接⼝参数定义配置⻓度【1，255】个字符CheckState必填开关，默认开启是否开启/关闭校验 state 参数LogoutUri⾮必填退出登录URL⻓度【1，512】个字符必须以http://或https://开头，可填写多个URL，⽀持英⽂分号隔开Scope⾮必填授权范围⻓度【1，512】个字符1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理-第三⽅认证-SSO 配置⻚⾯3. ⽀持创建、编辑、关闭/开启第三⽅认证、删除等操作管理 SSO 登录设置2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

15/20

编辑：操作栏点击“编辑”后，可更新 SSO 配置信息，根据不同的类型，进⼊对应的表单⻚开启/关闭第三⽅认证：操作栏点击“开启第三⽅认证/关闭第三⽅认证”后，可对已配置 SSO 登录设置的租户进⾏启⽤和关闭单点登录操作开启第三⽅认证：可对禁⽤状态的租户进⾏重新启⽤，启⽤后可继续使⽤该认证⽅式单点登录关闭第三⽅认证：可对启⽤状态的租户进⾏禁⽤操作，禁⽤后，将不可使⽤该认证⽅式单点登录2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

16/20

删除：操作栏点击“删除”后，可删除该租户的第三⽅认证⽅式。删除后将导致该租户不可使⽤该认证⽅式登录。1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理-第三⽅认证-身份映射⻚⾯3. 对已启⽤ SSO 配置的租户可添加⽤户进⾏身份映射，映射后的⽤户可在该平台登录并正常访问，未映射的⽤户不允许访问身份映射2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

17/20

配置项说明租户只读展示租户名称身份来源只读根据选择的租户名称展示其是否添加SSO配置，若未配置则展示暂⽆；若已配置，则展示对应的第三⽅认证类型功能状态开关开启时，可添加或导⼊⽤户，进⾏身份映射 - 默认关闭，仅针对已添加SSO配置的租户可开启。否则不允许开启 - 开启后，展示该租户身份映射的⽤户列表1. 登录租户管理员账号2. 单击⻚⾯右上⻆的头像图标，选择下拉菜单中的平台管理，进⼊平台管理-第三⽅认证-身份映射⻚⾯导⼊⽤户/添加⽤户2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

18/20

3. 点击“导⼊⽤户/添加⽤户”可添加⽤户进⾏身份映射导⼊⽤户：⽀持通过上传本地⽂件的⽅式批量导⼊⽤户下载模板：可通过下载模板后填写数据，批量导⼊需要身份映射的⽤户仅⽀持 xls、xlsx、csv 格式，单次只可上传 1 个⽂件，⽂件内数据不可超过5000 条，⽂本类型编码格式要求 utf-8、gb2312 否则将解析失败添加⽤户：⽀持⼿动添加⽤户输⼊时，可通过按下逗号键(不区分中英⽂键盘)、回⻋键、空格键添加多个⽤户，⽀持对单个⽤户删除2026/1/30 22:21

第三⽅认证 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

19/20

搜索：搜索框输⼊⽤户搜索，⽀持模糊搜索删除：操作栏点击“删除”后，可删除⽤户。删除后将导致该⽤户的身份映射失效管理身份映射2026/1/30 22:21

第三⽅认证 - HiAgent Document

上⼀⻚

显示设置

下⼀⻚

系统设置

hiagent.deyunai.com:32300/platform/doc/user-guide/platform-management-for-administrators/system-management/third-party-authentication

20/20

