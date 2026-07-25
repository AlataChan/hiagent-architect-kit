---
title: "知识库接口"
summary: "知识库相关的 API 接口"
tags: ["HiAgent", "knowledge-base", "api"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

知识库接⼜ - HiAgent Document
⽂档中⼼
知识库接⼝

API ⽂档

知识库接⼝

API 列表概览

# Dataset

BatchGetDataset: 批量获取多个知识库 CreateDataset: 创建知识库 DeleteDataset: 删除知识库 GetDataset: 获取知识库

ListDatasets: 获取知识库列表 UpdateDataset: 更新知识库 ValidateDatasetExist: 验证知识库是否存在

Directory

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

1/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

CreateDatasetDirectory: 创建知识库⽬录 DeleteDatasetDirectory: 删除知识库⽬录 GetDatasetDirectoryTree: 获取知识库⽬

录树 MoveDatasetToDirectory: 移动知识库到⽬录

Document

CreateDocument: 创建⽂档 DeleteDocument: 删除⽂档 GetDocument: 获取⽂档 ListDocuments: 获取⽂档列表

UpdateDocument: 更新⽂档

QADataset

CreateQADataset: 创建问答库 DeleteQADataset: 删除问答库 GetQADataset: 获取问答库详情 ListQADatasets: 获取问答库列

表 UpdateQADataset: 更新问答库

QADocument

CreateQADocument: 问答库创建⽂档 DeleteQADocument: 删除问答库⽂档 GetQADocument: 获取问答库⽂档详情

ListQADocuments: 获取问答库⽂档列表 RetryQADocument: 重试问答库⽂档 UpdateQADocument: 更新问答库⽂档

Query

Query: 知识库检索

Segment

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

2/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

CreateSegment: 创建分⽚ DeleteSegment: 删除分⽚ GetSegment: 获取分⽚ ListSegments: 获取分⽚列表 UpdateSegment:

更新分⽚

Term

CreateTermDataset: 创建术语库 CreateTermDocument: 创建术语库⽂档 DeleteTermDataset: 删除术语库

DeleteTermDocument: 删除术语库⽂档 GetTermDataset: 获取术语库详情 GetTermDocument: 获取术语库⽂档详情

ListTermDatasets: 获取术语库列表 ListTermDocuments: 获取术语库⽂档列表 RetryTermDocument: 重试术语库⽂档

UpdateTermDataset: 更新术语库 UpdateTermDocument: 更新术语库⽂档

API 接⼝

批量获取多个知识库

Action: BatchGetDataset Method: Post 请求 (dataset.BatchGetDatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

false

⼯作空间

Ids

list[string]

true

Dataset ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

3/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

4/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "BatchGetDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

5/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Ids": [

        "xxxx",

        "yyyy"

    ],

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

6/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (dataset.BatchGetDatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[dataset.DatasetItem]

true

知识库列表

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

7/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

8/323

2026/1/30 22:25

{

    "Items": [

        {

            "Id": "xxxx",

            "Name": "yyyy",

知识库接⼜ - HiAgent Document

            "Description": "zzzz",

            "Icon": "upload/full/xx/yy/xxyy",

            "IndexingTechnique": 1,

            "RetrievalSearchMethod": 1,

            "RetrievalTopK": 10,

            "RetrievalScoreThreshold": 1,

            "TotalDocumentCount": 1,

            "SuccessDocumentCount": 1,

            "TotalDocumentSize": 1,

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "aaaa",

            "UpdatedBy": "aaaa",

            "Models": {

                "EmbedID": "xxxx",

                "LlmID": "yyyy"

            },

            "SpaceType": 1,

            "Labels":

            [

                {

                    "Name": "tttt",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

9/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

                    "Type": 0,

                    "Description": "ddd",

                    "EnableFilter": true

                }

            ],

            "EnableLabelFilter": true,

            "RequestMappings":

            [

                {

                    "Source": "Query",

                    "Target": "qq",

                    "Position": 0

                }

            ],

            "DirectoryID": "default"

        }

    ]

}

创建知识库

Action: CreateDataset Method: Post 请求 (dataset.CreateDatasetRequest):

参数

类型

是否

必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

10/323

2026/1/30 22:25

ID

WorkspaceID

Name

Description

Icon

string

string

string

string

string

知识库接⼜ - HiAgent Document

false

知识库 ID

true

⼯作空间 ID

true

知识库名字

false

描述

true

知识库头像

IndexingTechnique

dataset.DatasetIndexingTechnique

false

向量化模式选择

RetrievalSearchMethod

dataset.RetrievalSearchMethod

false

Retrieval testing search

method

Models

dataset.Models

true

Create dataset with

model

APIConfig

SpaceType

Labels

dataset.APIConfiguration

false

Create dataset with api

base.SpaceType

true

space type

list[dataset.DatasetLabel]

false

labels

DirectoryID

string

true

知识库⽬录id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

11/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

EnableExternalElasticsearch

bool

false

定制化冗余参数：是否启

⽤外部的 elastcisearch

ExternalElasticsearch

dataset.CreateDatasetExternalElasticsearch

false

定制化冗余参数：外部

elasticsearch 配置

EnablePermission

bool

false

启/禁⽤知识库权限

Permissions

list[base.Permission]

false

资源权限

DocumentParse

list[dataset.DatasetDocumentParse]

false

⽂件解析配置

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

12/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

13/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

14/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "APIConfig": {

        "APISourceID": "dddd",

        "RequestMappings": [

            {

                "Position": 0,

                "Source": "Query",

                "Target": "qq"

            }

        ],

        "ResponseMappings": [

            {

                "Source": "Content",

                "Target": "query"

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

}

15/323

2026/1/30 22:25

            }

        ]

    },

知识库接⼜ - HiAgent Document

    "Description": "desc",

    "DirectoryID": "default",

    "Icon": "upload/full/xx/yy/xxyy",

    "IndexingTechnique": 0,

    "Labels": [

        {

            "Description": "ddd",

            "EnableFilter": true,

            "Name": "tttt",

            "Type": 0

        }

    ],

    "Models": {

        "EmbedID": "xxxx",

        "LlmID": "yyyy"

    },

    "Name": "name",

    "SpaceType": 1,

    "WorkspaceID": "wwww"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

16/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    print(response.text)

响应 (dataset.CreateDatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- Id

map[string]any

false

响应内容

string

true

知识库 ID

响应示例(仅展示 Result 中的字段):

{

    "Id": "xxxx"

}

删除知识库

Action: DeleteDataset Method: Post 请求 (dataset.DeleteDatasetRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

17/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

Id

string

true

Dataset ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

18/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

19/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

20/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Id": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (dataset.DeleteDatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

21/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取知识库

Action: GetDataset Method: Post 请求 (dataset.GetDatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

Id

string

true

Dataset ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

22/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

23/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

24/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Id": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (dataset.GetDatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

25/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否

必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- Id

---- Name

---- Description

---- Icon

map[string]any

false

响应内容

string

string

string

string

true

知识库 ID

true

知识库名字

false

描述

false

知识库头像

---- IndexingTechnique

dataset.DatasetIndexingTechnique

true

向量化模式选择

---- RetrievalSearchMethod

dataset.RetrievalSearchMethod

true

Retrieval testing

search method

---- RetrievalTopK

i64

false

Retrieval testing top k

---- RetrievalScoreThreshold

double

false

Retrieval resting score

threshold

---- TotalDocumentCount

i64

true

总的⽂档数量

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

26/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- SuccessDocumentCount

i64

true

成功的⽂档数量

---- TotalDocumentSize

i64

true

总的⽂档体积

---- CreatedAt

string

---- UpdatedAt

string

---- CreatedBy

---- UpdatedBy

string

string

创建时间，格式：

true

2006-01-

02T15:04:05Z

更新时间，格式：

true

2006-01-

02T15:04:05Z

true

创建者

true

更新者

---- Models

dataset.Models

true

dataset with model

---- APIConfig

dataset.APIConfiguration

false

Create dataset with

api

---- SpaceType

base.SpaceType

true

space type

---- Labels

list[dataset.DatasetLabel]

false

labels

---- EnableLabelFilter

bool

true

启⽤标签过滤

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

27/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- DirectoryID

string

false

⽬录id

---- Directories

list[directory.Directory]

false

⽬录树

----

EnableExternalElasticsearch

bool

定制化冗余参数：是否

false

启⽤外部的

elastcisearch

---- ExternalElasticsearch

dataset.CreateDatasetExternalElasticsearch

false

定制化冗余参数：外部

elasticsearch 配置

---- EnablePermission

bool

false

启⽤权限控制

---- Permissions

list[base.Permission]

false

资源权限

---- DocumentParse

list[dataset.DatasetDocumentParse]

false

⽂档解析

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

28/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

29/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Id": "xxxx",

    "Name": "yyyy",

    "Description": "zzzz",

    "Icon": "upload/full/xx/yy/xxyy",

    "IndexingTechnique": 1,

    "RetrievalSearchMethod": 1,

    "RetrievalTopK": 10,

    "RetrievalScoreThreshold": 1,

    "TotalDocumentCount": 1,

    "SuccessDocumentCount": 1,

    "TotalDocumentSize": 1,

    "CreatedAt": "2023-01-01T00:00:00Z",

    "UpdatedAt": "2023-01-01T00:00:00Z",

    "CreatedBy": "aaaa",

    "UpdatedBy": "aaaa",

    "Models": {

        "EmbedID": "xxxx",

        "LlmID": "yyyy"

    },

    "SpaceType": 1,

    "Labels":

    [

        {

            "Name": "tttt",

            "Type": 0,

            "Description": "ddd",
hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

30/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

            "EnableFilter": true

        }

    ],

    "EnableLabelFilter": true,

    "RequestMappings":

    [

        {

            "Source": "Query",

            "Target": "qq",

            "Position": 0

        }

    ],

    "DirectoryID": "default"

}

获取知识库列表

Action: ListDatasets Method: Post 请求 (dataset.ListDatasetsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

Filter

Sort

dataset.ListDatasetsRequestFilter

false

过滤条件

list[dataset.ListDatasetsRequestSort]

false

排序

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

31/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号，默认 1

false

单⻚数量，默认 10

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

32/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

33/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListDatasets"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

34/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Filter": {

        "CreatedBy": "aaaa",

        "DatasetIndexingTechniques": [

            1

        ],

        "DirectoryID": "default",

        "Ids": [

            "zzzz"

        ],

        "Name": "yyyy",

        "SpaceTypes": [

            1

        ]

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

}

35/323

2026/1/30 22:25

    },

知识库接⼜ - HiAgent Document

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

            "SortOrder": 0

        }

    ],

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (dataset.ListDatasetsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

36/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- Items

list[dataset.DatasetItem]

true

知识库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

37/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

38/323

2026/1/30 22:25

{

    "Items": [

        {

            "Id": "xxxx",

            "Name": "yyyy",

知识库接⼜ - HiAgent Document

            "Description": "zzzz",

            "Icon": "upload/full/xx/yy/xxyy",

            "IndexingTechnique": 1,

            "RetrievalSearchMethod": 1,

            "RetrievalTopK": 10,

            "RetrievalScoreThreshold": 1,

            "TotalDocumentCount": 1,

            "SuccessDocumentCount": 1,

            "TotalDocumentSize": 1,

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "aaaa",

            "UpdatedBy": "aaaa",

            "Models": {

                "EmbedID": "xxxx",

                "LlmID": "yyyy"

            },

            "SpaceType": 1,

            "Labels":

            [

                {

                    "Name": "tttt",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

39/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

                    "Type": 0,

                    "Description": "ddd",

                    "EnableFilter": true

                }

            ],

            "EnableLabelFilter": true,

            "RequestMappings":

            [

                {

                    "Source": "Query",

                    "Target": "qq",

                    "Position": 0

                }

            ],

            "DirectoryID": "default"

        }

    ],

    "Total": 1

}

更新知识库

Action: UpdateDataset Method: Post 请求 (dataset.UpdateDatasetRequest):

参数

WorkspaceID

类型

string

是否必填

说明

true

⼯作空间

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

40/323

2026/1/30 22:25

Id

Description

Icon

string

string

string

知识库接⼜ - HiAgent Document

true

Dataset ID

false

描述

false

知识库头像

IndexingTechnique

dataset.DatasetIndexingTechnique

false

向量化模式选择

RetrievalSearchMethod

dataset.RetrievalSearchMethod

false

Retrieval testing search method

RetrievalTopK

i64

false

Retrieval testing top k

RetrievalScoreThreshold

double

false

Retrieval resting score threshold

Models

dataset.Models

false

dataset with model

APIConfig

dataset.APIConfiguration

false

Create dataset with api

SpaceType

base.SpaceType

false

space type

Labels

list[dataset.DatasetLabel]

false

labels

EnableLabelFilter

bool

false

启⽤标签过滤

Name

DirectoryID

string

string

false

知识库名称

false

知识库⽬录id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

41/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

EnablePermission

bool

false

启⽤权限控制

Permissions

list[base.Permission]

false

资源权限

DocumentParse

list[dataset.DatasetDocumentParse]

false

⽂档解析

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

42/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

43/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

44/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "APIConfig": {

        "APISourceID": "dddd",

        "RequestMappings": [

            {

                "Position": 0,

                "Source": "Query",

                "Target": "qq"

            }

        ],

        "ResponseMappings": [

            {

                "Source": "Content",

                "Target": "query"

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

}

45/323

2026/1/30 22:25

            }

        ]

    },

知识库接⼜ - HiAgent Document

    "Description": "desc",

    "DirectoryID": "default",

    "Icon": "upload/full/xx/yy/xxyy",

    "Id": "xxxx",

    "IndexingTechnique": 0,

    "Labels": [

        {

            "Description": "ddd",

            "EnableFilter": true,

            "Name": "tttt",

            "Type": 0

        }

    ],

    "Models": {

        "EmbedID": "xxxx",

        "LlmID": "yyyy"

    },

    "Name": "xxx",

    "SpaceType": 1,

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

46/323

2026/1/30 22:25

p

q

q

,

p

知识库接⼜ - HiAgent Document
p

,

,

    print(response.text)

响应 (dataset.UpdateDatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

验证知识库是否存在

Action: ValidateDatasetExist Method: Post 请求 (dataset.ValidateDatasetExistRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

47/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Name

string

true

知识库名字

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

48/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

49/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ValidateDatasetExist"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

50/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Name": "xxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (dataset.ValidateDatasetExistResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

51/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Exist

bool

true

例如：true：存在 false：不存在

响应示例(仅展示 Result 中的字段):

{

    "Exist": true

}

创建知识库⽬录

Action: CreateDatasetDirectory Method: Post 请求 (directory.CreateDatasetDirectoryRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间ID

Name

string

true

⽬录名称

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

52/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ParentID

string

true

⽗⽬录ID

EnglishName

string

false

⽬录英⽂名称

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

53/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

54/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateDatasetDirectory"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

55/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "EnglishName": "aaaa",

    "Name": "yyyy",

    "ParentID": "zzzz",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

56/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (directory.CreateDatasetDirectoryResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- ID

map[string]any

false

响应内容

string

true

⽬录ID

响应示例(仅展示 Result 中的字段):

{

    "ID": "xxxx"

}

删除知识库⽬录

Action: DeleteDatasetDirectory Method: Post 请求 (directory.DeleteDatasetDirectoryRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

57/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DirectoryID

string

true

⽬录ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

58/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

59/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteDatasetDirectory"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

60/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DirectoryID": "yyyy",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (directory.DeleteDatasetDirectoryResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

61/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取知识库⽬录树

Action: GetDatasetDirectoryTree Method: Post 请求 (directory.GetDatasetDirectoryTreeRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间ID

Filter

directory.DirectoryFilter

false

过滤参数Filter

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

62/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

63/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetDatasetDirectoryTree"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

64/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Filter": {

        "Name": "yyyy"

    },

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

65/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (directory.GetDatasetDirectoryTreeResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Directories

list[directory.Directory]

true

⽬录树

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

66/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Directories": [

        {

            "ID": "xxxx",

            "Name": "yyyy",

            "EnglishName": "aaaa",

            "ParentID": "zzzz",

            "Level": 1,

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "Children": [],

            "CreatedBy": "aaaa",

            "UpdatedBy": "aaaa",

            "Count": 1

        }

    ]

}

移动知识库到⽬录

Action: MoveDatasetToDirectory Method: Post 请求 (directory.MoveDatasetToDirectoryRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

67/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

WorkspaceID

string

true

⼯作空间ID

DatasetIDs

list[string]

true

知识库ID

TargetDirectoryID

string

SourceDirectoryID

string

true

true

⽬标⽬录ID

来源⽬录ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

68/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

69/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "MoveDatasetToDirectory"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

70/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetIDs": [

        "yyyy"

    ],

    "SourceDirectoryID": "xxxx",

    "TargetDirectoryID": "zzzz",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

71/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (directory.MoveDatasetToDirectoryResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

创建⽂档

Action: CreateDocument Method: Post 请求 (document.CreateDocumentRequest):

参数

WorkspaceID

DatasetId

类型

string

string

是否必

填

true

true

说明

⼯作空间

知识库 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

72/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRuleFileType

base.ProcessRuleFileType

true

⽂件类型

NormalDocuments

list[document.NormalDocument]

false

⾮结构化类型

StructureDocument

document.CreateStructureDocument

false

结构化类型

JsonDocument

document.JsonDocument

false

Json类型

DisableNextTrigger

string

false

⽂件有效期，格式：2006-01-

02T15:04:05Z

MarkdownDocuments

list[document.MarkdownDocument]

false

Markdown 类型

DocumentLabels

list[dataset.DatasetLabel]

false

⽂档标签值

Permissions

list[base.Permission]

false

资源权限

EnablePermission

bool

false

是否开启权限过滤

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

73/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

74/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

75/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "DocumentLabels": [

        {

            "Description": "desc",

            "EnableFilter": true,

            "Name": "xxxx",

            "Type": 0,

            "Value": "jjj"

        }

    ],

    "NormalDocuments": [

        {

            "CronRule": "",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"E

bl I

P

"

f l

76/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

            "EnableImageParse": false,

            "EnablePageAnalysis": true,

            "EnableSegmentIndex": true,

            "EnableSegmentQuestion": false,

            "Filename": "demo.docx",

            "ObsUrl": "upload/full/xx/yy/zzzz",

            "ProcessRule": 0,

            "ProcessRuleChunkOverlap": 0,

            "ProcessRuleChunkSize": 1000,

            "ProcessRuleDelimiter": "\n\n",

            "ProcessRuleEnableOcr": false,

            "ProcessRuleEnableSemantic": false,

            "ProcessRuleRemoveExtraSpace": false,

            "ProcessRuleRemoveReferences": false,

            "ProcessRuleRemoveURLEmail": false,

            "SegmentWithFilename": false,

            "SegmentWithTitle": false,

            "Type": 0,

            "Url": "upload/full/xx/yy/zzzz"

        }

    ],

    "ProcessRuleFileType": 0,

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

77/323

2026/1/30 22:25

p

q

q

,

p

知识库接⼜ - HiAgent Document
p

,

,

    print(response.text)

响应 (document.CreateDocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- Ids

map[string]any

false

响应内容

list[string]

true

Document IDs

响应示例(仅展示 Result 中的字段):

{

    "Ids": ["xxx"]

}

删除⽂档

Action: DeleteDocument Method: Post 请求 (document.DeleteDocumentRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

78/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

DatasetId

string

true

知识库名字

Id

string

true

⽂档 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

79/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

80/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

81/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "Id": "xxx",

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (document.DeleteDocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

82/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取⽂档

Action: GetDocument Method: Post 请求 (document.GetDocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

DatasetId

string

true

知识库名字

Id

string

true

Document ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

83/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

84/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

85/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "Id": "xxx",

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (document.GetDocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

86/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必

填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

map[string]any

false

响应内容

Result

---- Id

---- Size

---- Sha256

---- Hit

string

i64

string

i64

---- Status

document.DocumentStatus

---- StatusMessage

---- Disable

----

AvailableSegmentCount

string

bool

i64

---- TotalSegmentCount

i64

---- NormalDocument

document.NormalDocument

true

Document ID

false

⽂档⼤⼩

false

⽂档哈希值

true

true

命中次数

状态

false

状态信息

true

禁⽤状态

true

可⽤的切⽚数量

true

true

总的切⽚数量

⾮结构化类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

87/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- StructureDocument

document.StructureDocument

true

结构化类型

---- JsonDocument

document.JsonDocument

true

Json类型

---- MarkdownDocument

document.MarkdownDocument

true

markdown 类型

---- DisableNextTrigger

string

---- CreatedAt

string

---- UpdatedAt

---- CreatedBy

---- UpdatedBy

---- DisabledBy

string

string

string

string

false

true

true

true

true

⽂件有效期，格式：2006-01-

02T15:04:05Z

创建时间，格式：2006-01-

02T15:04:05Z

更新时间，格式：2006-01-

02T15:04:05Z

创建者

更新者

false

禁⽤者

---- ProcessRuleFileType

base.ProcessRuleFileType

true

⽂件类型

---- DocumentLabels

list[dataset.DatasetLabel]

false

⽂档标签值

----

HasTruncatedSegment

i64

false

是否存在被截断的分段

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

88/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- Permissions

list[base.Permission]

false

资源权限

---- EnablePermission

bool

false

是否开启权限过滤

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

89/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

90/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Id": "xxx",

    "Size": 100,

    "Sha256": "xxx",

    "Hit": 100,

    "Status": 9,

    "StatusMessage": "",

    "Disable": false,

    "AvailableSegmentCount": 100,

    "TotalSegmentCount": 100,

    "StructureDocument": {

        "FileName": "xxx.xlsx",

        "Url": "upload/full/xx/yy/zzzz",

        "ObsUrl": "upload/full/xx/yy/zzzz",

        "CronRule": "TZ=Asia/Shanghai 24 13 * * *",

        "Type": 5,

        "ProcessRuleStructureMaxRow": 10,

        "ProcessRuleStructureHeaders": [

            {

                "Name": "xxx",

                "Annotation": "yyy",

                "Index": 0

            }

        ],

        "ProcessRuleStructureType": 1,

        "ProcessRuleStructureSheetName": "xxx",

        "ProcessRule": 0,

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

91/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

        "ProcessRuleStructureSheets": [

            {

                "ProcessRuleStructureSheetName": "xyz",

                "ProcessRuleStructureHeaders": [

                    {

                        "Name": "xyz",

                        "Annotation": "xyz",

                        "Index": 0

                    }

                ],

                "HeaderRow": 1,

                "DataStartRow": 3

            }

        ],

        "EnableSegmentQuestion": true,

        "LlmModelId": "xxx"

    },

    "DisableNextTrigger": "2023-01-01T00:00:00Z",

    "CreatedAt": "2023-01-01T00:00:00Z",

    "UpdatedAt": "2023-01-01T00:00:00Z",

    "CreatedBy": "xxx",

    "UpdatedBy": "xxx",

    "DisabledBy": "xxx",

    "ProcessRuleFileType": 1,

    "DocumentLabels": [

        {

            "Name": "xxxx",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"D

i ti

"

"d

"

92/323

2026/1/30 22:25

            "Description": "desc",

知识库接⼜ - HiAgent Document

            "Type": 0,

            "EnableFilter": true,

            "Value": "jjj"

        }

    ],

    "HasTruncatedSegment": 0,

    "Permissions": [

        {

            "Role": 1,

            "ID": "xxx"

        }

    ],

    "EnablePermission": true

}

获取⽂档列表

Action: ListDocuments Method: Post 请求 (document.ListDocumentsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

DatasetId

string

true

true

⼯作空间

知识库

Filter

document.ListDocumentsRequestFilter

false

过滤条件

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

93/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Sort

list[document.ListDocumentsRequestSort]

false

排序

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号 默认 1

false

单⻚数量 默认 10

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

94/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

95/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListDocuments"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

96/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "Filter": {

        "DocumentLabels": [

            {

                "Name": "xxxx",

                "Value": "jjj"

            }

        ],

        "Extensions": [

            ".txt"

        ],

        "Filename": "xxx",

        "IDs": [

"
hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"

97/323

2026/1/30 22:25

            "xxx"

        ],

        "ProcessRuleFileType": 0,

知识库接⼜ - HiAgent Document

        "Status": [

            1

        ]

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

            "SortOrder": 0

        }

    ],

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (document.ListDocumentsResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

98/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[document.DocumentItem]

true

知识库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

99/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

100/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Items": [

        {

            "Id": "xxx",

            "Size": 100,

            "Sha256": "xxx",

            "Hit": 100,

            "Status": 9,

            "StatusMessage": "",

            "Disable": false,

            "CronRule": "",

            "AvailableSegmentCount": 100,

            "TotalSegmentCount": 100,

            "ProcessRuleFileType": 2,

            "JsonDocument": {

                "FileName": "xxx.json",

                "Type": 3,

                "APIConfig": {

                    "ProcessRuleJsonAPISourceID": "xxx",

                    "CronRule": "",

                    "ProcessRuleJsonSyncStrategy": 1,

                    "ProcessRuleJsonSelectedFields": [

                        {

                            "Name": "xxx",

                            "Annotation": "yyy",

                            "Path": "xyz"

                        }

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

101/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

                    ],

                    "ProcessRuleJsonSegmentField": "xxx",

                    "ProcessRuleJsonIncrementField": "aaa",

                    "ProcessRuleJsonSegmentPath": ["xxx"]

                }

            },

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "xxx",

            "UpdatedBy": "xxx",

            "DisabledBy": "xxx",

            "ResourceId": "xxx",

            "DocumentLabels": [

                {

                    "Key": "xxx",

                    "Value": "xxx"

                }

            ],

            "HasTruncatedSegment": 10

        }

    ],

    "Total": 1

}

更新⽂档

Action: UpdateDocument Method: Post 请求 (document.UpdateDocumentRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

102/323

2026/1/30 22:25

参数

WorkspaceID

DatasetId

Id

类型

string

string

string

ProcessRuleFileType

base.ProcessRuleFileType

Disable

Filename

CronRule

bool

string

string

DisableNextTrigger

string

知识库接⼜ - HiAgent Document

是否必

填

说明

true

true

true

true

⼯作空间

知识库名字

⽂档 ID

⽂件类型

false

禁⽤状态

false

⽂件名

false

定时任务表达式

false

⽂件有效期，格式：2006-01-

02T15:04:05Z

NormalDocument

document.UpdateNormalDocument

false

⾮结构化类型

StructureDocument

document.UpdateStructureDocument

false

结构化类型

JsonDocument

document.UpdateJsonDocument

false

JSON 类型

MarkdownDocument

document.UpdateMarkdownDocument

false

Markdown 类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

103/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DocumentLabels

list[dataset.DatasetLabel]

false

⽂档标签值更新

Permissions

list[base.Permission]

false

资源权限

EnablePermission

bool

false

是否开启权限过滤

响应 (document.UpdateDocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

创建问答库

Action: CreateQADataset Method: Post 请求 (qa.CreateQADatasetRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

104/323

2026/1/30 22:25

ID

WorkspaceID

Name

Description

Icon

string

string

string

string

string

EmbeddingModelID

string

知识库接⼜ - HiAgent Document

false

问答库 ID

true

true

⼯作空间 ID

问答库名字

false

描述

true

true

问答库头像

问答库 embedding model id

Labels

LlmID

DirectoryID

Python 请求示例:

list[dataset.DatasetLabel]

false

labels

string

string

false

llm 模型id

true

⽬录id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

105/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

106/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateQADataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

107/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Description": "desc",

    "DirectoryID": "default",

    "EmbeddingModelID": "xxxx",

    "Icon": "upload/full/xx/yy/xxyy",

    "Labels": [

        {

            "Description": "ddd",

            "EnableFilter": true,

            "Name": "tttt",

            "Type": 0

        }

    ],

    "LlmID": "yyyy",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"N

"

"

"

108/323

2026/1/30 22:25

    "Name": "name",

    "WorkspaceID": "wwww"

}

知识库接⼜ - HiAgent Document

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.CreateQADatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- DatasetID

string

true

问答库 ID

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

109/323

知识库接⼜ - HiAgent Document

2026/1/30 22:25

{

    "DatasetID": "xxxx"

}

删除问答库

Action: DeleteQADataset Method: Post 请求 (qa.DeleteQADatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

问答库 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

110/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

111/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteQADataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

112/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.DeleteQADatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

113/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取问答库详情

Action: GetQADataset Method: Post 请求 (qa.GetQADatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

false

问答库 ID

Name

string

false

问答库名字，与 DatasetID 可以⼆选⼀传⼊

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

114/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

115/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetQADataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

116/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.GetQADatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

117/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

118/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "ID": "xxxx",

    "WorkspaceID": "xxxx",

    "Name": "name",

    "Description": "desc",

    "Icon": "upload/full/xx/yy/xxyy",

    "EmbeddingModelID": "xxxx",

    "TotalDocumentCount": 1,

    "SuccessDocumentCount": 1,

    "CreatedAt": "2023-08-10T10:00:00Z",

    "UpdatedAt": "2023-08-10T10:00:00Z",

    "CreatedBy": "user1",

    "UpdatedBy": "user2",

    "Labels": [

        {

            "Name": "tttt",

            "Type": 0,

            "Description": "ddd",

            "EnableFilter": true

        }

    ],

    "LlmID": "yyyy",

    "DirectoryID": "default"

}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

119/323

2026/1/30 22:25

获取问答库列表

知识库接⼜ - HiAgent Document

Action: ListQADatasets Method: Post 请求 (qa.ListQADatasetsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

Filter

Sort

qa.ListQADatasetsRequestFilter

false

过滤条件

list[qa.ListQADatasetsRequestSort]

false

排序

PageNumber

i64

false

查询⻚编号，默认 1

PageSize

i64

false

单⻚数量，默认 10

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

120/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

121/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListQADatasets"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

122/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Filter": {

        "CreatedBy": "user1",

        "DirectoryID": "default",

        "IDs": [

            "xxxx"

        ],

        "Name": "name"

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"S

tO d

"

0

123/323

2026/1/30 22:25

            "SortOrder": 0

知识库接⼜ - HiAgent Document

        }

    ],

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.ListQADatasetsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[qa.QADatasetItem]

true

问答库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

124/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

125/323

2026/1/30 22:25

{

    "Items": [

        {

知识库接⼜ - HiAgent Document

            "ID": "xxxx",

            "WorkspaceID": "xxxx",

            "Name": "name",

            "Description": "desc",

            "Icon": "upload/full/xx/yy/xxyy",

            "EmbeddingModelID": "xxxx",

            "TotalDocumentCount": 1,

            "SuccessDocumentCount": 1,

            "CreatedAt": "2023-08-10T10:00:00Z",

            "UpdatedAt": "2023-08-10T10:00:00Z",

            "CreatedBy": "user1",

            "UpdatedBy": "user2",

            "Labels": [

                {

                    "Name": "tttt",

                    "Type": 0,

                    "Description": "ddd",

                    "EnableFilter": true

                }

            ],

            "LlmID": "yyyy",

            "DirectoryID": "default"

        }

    ],

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

126/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    "Total": 1

}

更新问答库

Action: UpdateQADataset Method: Post 请求 (qa.UpdateQADatasetRequest):

参数

WorkspaceID

DatasetID

Icon

Name

Description

类型

string

string

string

string

string

是否必填

说明

true

true

⼯作空间 ID

问答库 ID

false

问答库头像

false

问答库名字

false

描述

EmbeddingModelID

string

false

问答库 embedding model id

Labels

LlmID

DirectoryID

list[dataset.DatasetLabel]

false

labels

string

string

false

llm 模型id

false

⽬录id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

127/323

2026/1/30 22:25

Python 请求示例:

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

128/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

129/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateQADataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

130/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Description": "desc",

    "DirectoryID": "default",

    "EmbeddingModelID": "xxxx",

    "Icon": "upload/full/xx/yy/xxyy",

    "Labels": [

        {

            "Description": "ddd",

            "EnableFilter": true,

            "Name": "tttt",

            "Type": 0

        }

    ],

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"Ll ID"

"

"

131/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    "LlmID": "yyyy",

    "Name": "name",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.UpdateQADatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

132/323

2026/1/30 22:25

问答库创建⽂档

知识库接⼜ - HiAgent Document

Action: CreateQADocument Method: Post 请求 (qa.CreateQADocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

DatasetID

Description

Question

Answer

string

string

string

string

true

true

false

true

true

⼯作空间 ID

问答库 ID

描述

问题

答案

DisableNextTrigger

string

false

⽂件有效期，格式：2006-01-02T15:04:05Z

DocumentLabels

list[dataset.DatasetLabel]

false

⽂档标签值

Source

qa.QADocumentSource

false

问答对来源

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

133/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

134/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateQADocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

135/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Answer": "answer",

    "DatasetID": "xxxx",

    "Description": "desc",

    "DisableNextTrigger": "2023-08-10T10:00:00Z",

    "DocumentLabels": [

        {

            "Description": "ddd",

            "EnableFilter": true,

            "Name": "tttt",

            "Override": true,

            "Type": 0,

            "Value": "vvvv"

        }

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

]

136/323

2026/1/30 22:25

    ],

    "Question": "question",

    "WorkspaceID": "xxxx"

}

知识库接⼜ - HiAgent Document

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.CreateQADocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- ID

map[string]any

false

响应内容

string

true

问答对 ID

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

137/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

{

    "ID": "xxxx"

}

删除问答库⽂档

Action: DeleteQADocument Method: Post 请求 (qa.DeleteQADocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

问答库 ID

DocumentID

string

true

QA ⽂档 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

138/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

139/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteQADocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

140/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.DeleteQADocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

141/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取问答库⽂档详情

Action: GetQADocument Method: Post 请求 (qa.GetQADocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

问答库 ID

DocumentID

string

false

QA ⽂档 ID

Question

string

false

QA ⽂档 Question，与 DocumentID 可以⼆选⼀传⼊

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

142/323

2026/1/30 22:25

Python 请求示例:

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

143/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

144/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetQADocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

145/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.GetQADocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

146/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

147/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

148/323

知识库接⼜ - HiAgent Document

2026/1/30 22:25

{

    "ID": "xxxx",

    "WorkspaceID": "xxxx",

    "DatasetID": "xxxx",

    "Description": "desc",

    "Question": "aaa",

    "Answer": "ddd",

    "Disable": false,

    "DisableNextTrigger": "2023-08-10T10:00:00Z",

    "Hit": 0,

    "Status": 9,

    "StatusMessage": "",

    "CreatedAt": "2025-08-05T13:08:40Z",

    "UpdatedAt": "2025-08-05T13:08:50Z",

    "CreatedBy": "dev",

    "UpdatedBy": "dev",

    "Labels": [

        {

            "Name": "dd",

            "Description": "tt",

            "Type": 0,

            "Value": "ttt",

            "Overwrite": true,

            "EnableFilter": true

        }

    ],

    "HasTruncated": false

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

149/323

2026/1/30 22:25

}

获取问答库⽂档列表

知识库接⼜ - HiAgent Document

Action: ListQADocuments Method: Post 请求 (qa.ListQADocumentsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

DatasetID

string

true

true

⼯作空间 ID

问答库 ID

Filter

Sort

qa.ListQADocumentsRequestFilter

false

过滤条件

list[qa.ListQADocumentsRequestSort]

false

排序

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号，默认 1

false

单⻚数量，默认 10

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

150/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

151/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListQADocuments"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

152/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Filter": {

        "Question": "aaa",

        "Status": [

            0,

            1

        ]

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"S

tO d

"

0

153/323

2026/1/30 22:25

            "SortOrder": 0

知识库接⼜ - HiAgent Document

        }

    ],

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.ListQADocumentsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[qa.QADocumentItem]

true

问答库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

154/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

155/323

知识库接⼜ - HiAgent Document

2026/1/30 22:25

{

    "Items": [

        {

            "ID": "xxxx",

            "WorkspaceID": "xxxx",

            "DatasetID": "xxxx",

            "Description": "desc",

            "Question": "aaa",

            "Answer": "ddd",

            "Disable": false,

            "DisableNextTrigger": "2023-08-10T10:00:00Z",

            "Hit": 0,

            "Status": 9,

            "StatusMessage": "",

            "CreatedAt": "2025-08-05T13:08:40Z",

            "UpdatedAt": "2025-08-05T13:08:50Z",

            "CreatedBy": "dev",

            "UpdatedBy": "dev",

            "Labels": [

                {

                    "Name": "dd",

                    "Description": "tt",

                    "Type": 0,

                    "Value": "ttt",

                    "Overwrite": true,

                    "EnableFilter": true

                }

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

156/323

2026/1/30 22:25

            ],

            "HasTruncated": false

知识库接⼜ - HiAgent Document

        }

    ],

    "Total": 1

}

重试问答库⽂档

Action: RetryQADocument Method: Post 请求 (qa.RetryQADocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

问答库 ID

DocumentID

string

true

QA ⽂档 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

157/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

158/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "RetryQADocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

159/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (qa.RetryQADocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

160/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

更新问答库⽂档

Action: UpdateQADocument Method: Post 请求 (qa.UpdateQADocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

问答库 ID

DocumentID

string

true

QA ⽂档 ID

Description

string

false

描述

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

161/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Question

string

false

string

false

问题

答案

Answer

Disable

bool

false

禁⽤状态

DisableNextTrigger

string

false

⽂件有效期，格式：2006-01-02T15:04:05Z

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

162/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

163/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateQADocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

164/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Answer": "answer",

    "DatasetID": "xxxx",

    "Description": "desc",

    "Disable": false,

    "DisableNextTrigger": "2023-08-10T10:00:00Z",

    "DocumentID": "xxxx",

    "Question": "question",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

165/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    print(response.text)

响应 (qa.UpdateQADocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

知识库检索

Action: Query Method: Post 请求 (query.QueryRequest):

参数

WorkspaceID

类型

string

是否必填

说明

true

⼯作空间

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

166/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DatasetIds

list[string]

false

知识库 IDs，⽀持引⽤多个知识库

Keywords

list[string]

true

查询关键词

OriginalKeywords

list[string]

false

原始关键词

TopK

i64

false

查询 topk

ScoreThreshold

double

false

查询分数阈值

RerankID

string

false

reranker 模型ID

Human

Expand

ExpandNum

bool

bool

i64

false

⼈为的检索测试触发

false

膨胀系数开关

false

膨胀系数数字，默认为 1，最⼤为 3

Type

query.QueryType

false

检索类型，默认知识库检索

RetrievalSearchMethod

dataset.RetrievalSearchMethod

false

检索⽅法

DatasetsInfo

list[query.DatasetInfo]

false

知识库检索详细参数

Metadata

map[string, string]

false

⽤户⾃定义查询参数

RerankModel

query.RerankModel

false

rerank 模型参数

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

167/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

UserInfo

query.User

false

⽤户信息

RerankWeights

query.Weights

false

重拍权重

响应 (query.QueryResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Results

list[query.Segment]

true

查询列表

---- Metadata

query.Metadata

false

检索 metadata

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

168/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

169/323

知识库接⼜ - HiAgent Document

2026/1/30 22:25

{

    "Results": [

        {

            "DatasetID": "xxx",

            "DocumentID": "xxx",

            "DocumentName": "xxx.json",

            "DocumentFileType": 2,

            "DocumentType": 3,

            "SegmentID": "xxx",

            "Content": "xxx",

            "OrientationContent": {

                "Content": {

                    "Content": "xxx"

                }

            },

            "Score": 0.8,

            "Indexes": [

                {

                    "Content": "xxx",

                    "Score": 0.8

                }

            ]

        }

    ],

    "Metadata": {

        "OriginalKeywords": "xxx",

        "Keywords": "xxx",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

170/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

        "MetadataFilter": "eq(xx, yy)"

    }

}

创建分⽚

Action: CreateSegment Method: Post 请求 (segment.CreateSegmentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

DatasetId

string

true

知识库

DocumentId

string

true

Document ID

Content

string

true

内容

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

171/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

172/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateSegment"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

173/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Content": "xxx",

    "DatasetId": "xxx",

    "DocumentId": "xxx",

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

174/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (segment.CreateSegmentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- Id

map[string]any

false

响应内容

string

true

Segment ID

响应示例(仅展示 Result 中的字段):

{

    "Id": "xxx"

}

删除分⽚

Action: DeleteSegment Method: Post 请求 (segment.DeleteSegmentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

175/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DatasetId

string

true

知识库

DocumentId

string

true

⽂档 ID

Id

string

true

切⽚ ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

176/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

177/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteSegment"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

178/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "DocumentId": "xxx",

    "Id": "xxx",

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

179/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (segment.DeleteSegmentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取分⽚

Action: GetSegment Method: Post 请求 (segment.GetSegmentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间

DatasetId

string

true

知识库

DocumentId

string

true

⽂档 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

180/323

2026/1/30 22:25

Id

Python 请求示例:

string

true

切⽚ ID

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

181/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

182/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetSegment"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

183/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "DocumentId": "xxx",

    "Id": "xxx",

    "WorkspaceID": "xxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

184/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (segment.GetSegmentResponse):

参数

类型

是否必

填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- Id

---- Serial

---- Content

map[string]any

false

响应内容

string

i64

string

true

切⽚ ID

true

切⽚序号

true

内容

----

OrientationContent

base.SegmentOrientationContent

true

含有定位信息的切⽚预览效果，但是定位信

息仅在 PDF ⽂档的时候才会有

---- Disable

bool

true

禁⽤状态

---- Status

segment.SegmentStatus

true

状态

---- StatusMessage

string

false

状态信息

---- Hit

---- Token

i64

i64

true

命中次数

true

Token

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

185/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

---- CreatedAt

---- UpdatedAt

---- CreatedBy

string

string

string

---- UpdatedBy

string

---- DisabledBy

string

true

创建时间，格式：2006-01-02T15:04:05Z

true

更新时间，格式：2006-01-02T15:04:05Z

true

创建者

true

更新者

false

禁⽤者

---- Indexes

list[string]

false

索引信息

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

186/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

187/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Id": "xxx",

    "Serial": 1,

    "Content": "xxx",

    "OrientationContent": {

        "Content": {

            "Type": "aaa",

            "Content": "xxx",

            "Orientations": [

                {

                    "PageNumber": 1,

                    "Rects": [

                        0,

                        0,

                        100,

                        100

                    ]

                }

            ]

        },

        "Height": 100,

        "Width": 200,

        "TotalPage": 1

    },

    "Disable": false,

    "Status": 5,

    "StatusMessage": "",

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

188/323

2026/1/30 22:25

g

知识库接⼜ - HiAgent Document

    "Hit": 10,

    "Token": 0,

    "CreatedAt": "2023-01-01T00:00:00Z",

    "UpdatedAt": "2023-01-01T00:00:00Z",

    "CreatedBy": "xxx",

    "UpdatedBy": "xxx",

    "DisabledBy": "xxx",

    "Indexes": [

        "xxx"

    ]

}

获取分⽚列表

Action: ListSegments Method: Post 请求 (segment.ListSegmentsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

DatasetId

string

DocumentId

string

true

true

true

⼯作空间

知识库

Document ID

Filter

Sort

segment.ListSegmentsRequestFilter

false

过滤条件

list[segment.ListSegmentsRequestSort]

false

排序

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

189/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号 默认 1

false

单⻚数量 默认 10

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

190/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

191/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListSegments"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

192/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetId": "xxx",

    "DocumentId": "xxx",

    "Filter": {

        "IsTruncated": true,

        "Keyword": "xxx"

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

            "SortOrder": 0

        }

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

]

193/323

2026/1/30 22:25

    ],

    "WorkspaceID": "xxx"

}

知识库接⼜ - HiAgent Document

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (segment.ListSegmentsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[segment.SegmentItem]

true

知识库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

194/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

195/323

2026/1/30 22:25

{

知识库接⼜ - HiAgent Document

    "Items": [

        {

            "Id": "xxx",

            "Serial": 1,

            "Content": "xxx",

            "OrientationContent": {

                "Content": {

                    "Type": "aaa",

                    "Content": "xxx",

                    "Orientations": [

                        {

                            "PageNumber": 1,

                            "Rects": [

                                0,

                                0,

                                100,

                                100

                            ]

                        }

                    ]

                },

                "Height": 100,

                "Width": 200,

                "TotalPage": 1

            },

            "Disable": false,

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

196/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

            "Status": 5,

            "StatusMessage": "",

            "Hit": 10,

            "Token": 0,

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "xxx",

            "UpdatedBy": "xxx",

            "DisabledBy": "xxx",

            "IsTruncated": false,

            "Indexes": [

                "xxx"

            ]

        }

    ],

    "Total": 1

}

更新分⽚

Action: UpdateSegment Method: Post 请求 (segment.UpdateSegmentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

DatasetId

string

true

true

⼯作空间

知识库

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

197/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DocumentId

string

Id

string

true

true

Document ID

切⽚ ID

Content

string

false

内容

Disable

bool

false

禁⽤状态

IgnoreOverflow

bool

false

超⻓忽略

Indexes

list[string]

false

索引信息

Reindex

bool

false

是否重新⽣成索引

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

198/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

199/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateSegment"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

200/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Content": "xxx",

    "DatasetId": "xxx",

    "Disable": false,

    "DocumentId": "xxx",

    "Id": "xxx",

    "IgnoreOverflow": false,

    "Indexes": [

        "xxx"

    ],

    "Reindex": false,

    "WorkspaceID": "xxx"

}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

C

d

ti l ( k

k

i

i

)

201/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (segment.UpdateSegmentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

创建术语库

Action: CreateTermDataset Method: Post 请求 (term.CreateTermDatasetRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

202/323

2026/1/30 22:25

ID

string

false

术语库 ID

知识库接⼜ - HiAgent Document

WorkspaceID

string

true

⼯作空间 ID

Name

string

true

术语库名字

Description

string

false

描述

Icon

string

true

术语库头像

EmbeddingModelID

string

true

术语库名字 embedding model id

DirectoryID

string

true

⽬录id

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

203/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

204/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateTermDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

205/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Description": "desc",

    "DirectoryID": "default",

    "EmbeddingModelID": "xxxx",

    "ID": "xxxx",

    "Icon": "upload/full/aa/bb/xxyy",

    "Name": "name",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

i t(

t

t)

206/323

2026/1/30 22:25

    print(response.text)

知识库接⼜ - HiAgent Document

响应 (term.CreateTermDatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- DatasetID

string

true

术语库 ID

响应示例(仅展示 Result 中的字段):

{

    "DatasetID": "xxxx"

}

创建术语库⽂档

Action: CreateTermDocument Method: Post 请求 (term.CreateTermDocumentRequest):

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

207/323

2026/1/30 22:25

WorkspaceID

DatasetID

Description

Term

Definition

string

string

string

string

string

知识库接⼜ - HiAgent Document

true

true

false

true

true

⼯作空间 ID

术语库 ID

描述

术语

定义

DefinitionReferences

list[base.TermDefinitionReference]

false

术语定义的引⽤

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

208/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

209/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "CreateTermDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

210/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Definition": "definition",

    "Description": "desc",

    "Term": "term",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

211/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

响应 (term.CreateTermDocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

---- ID

map[string]any

false

响应内容

string

true

术语⽂档 ID

响应示例(仅展示 Result 中的字段):

{

    "ID": "xxxx"

}

删除术语库

Action: DeleteTermDataset Method: Post 请求 (term.DeleteTermDatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

212/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DatasetID

string

true

术语库 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

213/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

214/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteTermDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

215/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.DeleteTermDatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

216/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

删除术语库⽂档

Action: DeleteTermDocument Method: Post 请求 (term.DeleteTermDocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

术语库 ID

DocumentID

string

true

术语⽂档 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

217/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

218/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "DeleteTermDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

219/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.DeleteTermDocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

220/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

获取术语库详情

Action: GetTermDataset Method: Post 请求 (term.GetTermDatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

false

术语库 ID

Name

string

false

术语库名字，与 DatasetID 可以⼆选⼀传⼊

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

221/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

222/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetTermDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

223/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.GetTermDatasetResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

224/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{

    "ID": "xxxx",

    "WorkspaceID": "xxxx",

    "Name": "name",

    "Description": "desc",

    "Icon": "upload/full/aa/bb/xxyy",

    "EmbeddingModelID": "xxxx",

    "TotalDocumentCount": 10,

    "SuccessDocumentCount": 10,

    "CreatedAt": "2023-01-01T00:00:00Z",

    "UpdatedAt": "2023-01-01T00:00:00Z",

    "CreatedBy": "xxxx",

    "UpdatedBy": "xxxx",

    "DirectoryID": "default"

}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

225/323

2026/1/30 22:25

获取术语库⽂档详情

知识库接⼜ - HiAgent Document

Action: GetTermDocument Method: Post 请求 (term.GetTermDocumentRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

术语库 ID

DocumentID

string

false

术语⽂档 ID

Term

string

false

术语⽂档 Term，与 DocumentID 可以⼆选⼀传⼊

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

226/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

227/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "GetTermDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

228/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.GetTermDocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

229/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{

    "ID": "xxxx",

    "WorkspaceID": "xxxx",

    "DatasetID": "xxxx",

    "Description": "desc",

    "Term": "term",

    "Definition": "definition",

    "Disable": true,

    "Hit": 1,

    "Status": 9,

    "StatusMessage": "",

    "CreatedAt": "2023-01-01T00:00:00Z",

    "UpdatedAt": "2023-01-01T00:00:00Z",

    "CreatedBy": "user",

    "UpdatedBy": "user"

}

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

230/323

2026/1/30 22:25

获取术语库列表

知识库接⼜ - HiAgent Document

Action: ListTermDatasets Method: Post 请求 (term.ListTermDatasetsRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

Filter

Sort

term.ListTermDatasetsRequestFilter

false

过滤条件

list[term.ListTermDatasetsRequestSort]

false

排序

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号，默认 1

false

单⻚数量，默认 10

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

231/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

232/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListTermDatasets"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

233/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "Filter": {

        "CreatedBy": "xxxx",

        "DirectoryID": "default",

        "IDs": [

            "xxxx"

        ],

        "Name": "name"

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

"S

tO d

"

0

234/323

2026/1/30 22:25

            "SortOrder": 0

知识库接⼜ - HiAgent Document

        }

    ],

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.ListTermDatasetsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[term.TermDatasetItem]

true

术语库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

235/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

{

    "Items": [

        {

            "ID": "xxxx",

            "WorkspaceID": "xxxx",

            "Name": "name",

            "Description": "desc",

            "Icon": "upload/full/aa/bb/xxyy",

            "EmbeddingModelID": "xxxx",

            "TotalDocumentCount": 10,

            "SuccessDocumentCount": 10,

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "xxxx",

            "UpdatedBy": "xxxx",

            "DirectoryID": "default"

        }

    ],

    "Total": 1

}

获取术语库⽂档列表

Action: ListTermDocuments Method: Post 请求 (term.ListTermDocumentsRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

236/323

2026/1/30 22:25

参数

类型

WorkspaceID

string

DatasetID

string

知识库接⼜ - HiAgent Document

是否必填

说明

true

true

⼯作空间 ID

术语库 ID

Filter

Sort

term.ListTermDocumentsRequestFilter

false

过滤条件

list[term.ListTermDocumentsRequestSort]

false

排序

PageNumber

i64

PageSize

i64

Python 请求示例:

false

查询⻚编号，默认 1

false

单⻚数量，默认 10，最⼤ 120

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

237/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

238/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "ListTermDocuments"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

239/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Filter": {

        "Status": [

            9

        ],

        "Term": "term"

    },

    "PageNumber": 1,

    "PageSize": 10,

    "Sort": [

        {

            "SortBy": 0,

            "SortOrder": 0

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

}

240/323

2026/1/30 22:25

        }

    ],

    "WorkspaceID": "xxxx"

}

知识库接⼜ - HiAgent Document

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.ListTermDocumentsResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

---- Items

list[term.TermDocumentItem]

true

术语库列表

---- Total

i64

true

总数

响应示例(仅展示 Result 中的字段):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

241/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

{

    "Items": [

        {

            "ID": "xxxx",

            "WorkspaceID": "xxxx",

            "DatasetID": "xxxx",

            "Description": "desc",

            "Term": "term",

            "Definition": "definition",

            "Disable": true,

            "Hit": 1,

            "Status": 9,

            "StatusMessage": "",

            "CreatedAt": "2023-01-01T00:00:00Z",

            "UpdatedAt": "2023-01-01T00:00:00Z",

            "CreatedBy": "user",

            "UpdatedBy": "user"

        }

    ],

    "Total": 1

}

重试术语库⽂档

Action: RetryTermDocument Method: Post 请求 (term.RetryTermDocumentRequest):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

242/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

术语库 ID

DocumentID

string

true

术语⽂档 ID

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

243/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

244/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "RetryTermDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

245/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "DocumentID": "xxxx",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

    print(response.text)

响应 (term.RetryTermDocumentResponse):

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

246/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{

    "ID": "xxxx"

}

更新术语库

Action: UpdateTermDataset Method: Post 请求 (term.UpdateTermDatasetRequest):

参数

类型

是否必填

说明

WorkspaceID

string

true

⼯作空间 ID

DatasetID

string

true

术语库名字 ID

Icon

string

false

术语库头像

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

247/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Name

string

false

术语库名字

Description

string

false

描述

EmbeddingModelID

string

false

术语库 embedding model id

DirectoryID

string

false

⽬录id

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

248/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

249/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateTermDataset"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Content-Type": "application/json",

        "Apikey": "{{apikey}}",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

250/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Description": "desc",

    "DirectoryID": "default",

    "EmbeddingModelID": "xxxx",

    "Icon": "upload/full/aa/bb/xxyy",

    "Name": "name",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

i t(

t

t)

251/323

2026/1/30 22:25

    print(response.text)

知识库接⼜ - HiAgent Document

响应 (term.UpdateTermDatasetResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

更新术语库⽂档

Action: UpdateTermDocument Method: Post 请求 (term.UpdateTermDocumentRequest):

参数

类型

是否必

填

说明

WorkspaceID

string

true

⼯作空间 ID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

252/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DatasetID

DocumentID

Description

Term

Definition

string

string

string

string

string

true

true

术语库 ID

术语⽂档 ID

false

描述

false

术语

false

定义

DefinitionReferences

list[base.TermDefinitionReference]

false

术语定义的引⽤

Disable

bool

false

禁⽤状态

DisableNextTrigger

string

false

⽂件有效期，格式：2006-01-

02T15:04:05Z

Python 请求示例:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

253/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

254/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

import json

from volcengine.auth.SignerV4 import SignerV4

from volcengine.auth.SignParam import SignParam

from volcengine.Credentials import Credentials

from collections import OrderedDict

import requests

method = "POST"

action = "UpdateTermDocument"

version = "{VERSION}"
host = "{HOST}"  # 替换为实际的 api ⽹关地址
ak = "{AK}"  # 替换为实际的AK，到⽤户端-账号中⼼-秘钥管理⾥获取
sk = "{SK}"  # 替换为实际的SK，到⽤户端-账号中⼼-秘钥管理⾥获取

region = "cn-north-1"

service = "{SERVICE}"

if __name__ == '__main__':

    sign = SignerV4()

    headers = {

        "Apikey": "{{apikey}}",

        "Content-Type": "application/json",

    }

    param = SignParam()

    param.path = '/'

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

255/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    param.method = method

    param.host = host

    param.body = ''

    query = OrderedDict()

    query['Action'] = action

    query['Version'] = version

    param.query = query

    header = OrderedDict()

    header['Host'] = host

    param.header_list = header

    data = {

    "DatasetID": "xxxx",

    "Definition": "definition",

    "Description": "desc",

    "Disable": true,

    "DisableNextTrigger": "2023-01-01T00:00:00Z",

    "DocumentID": "xxxx",

    "Term": "term",

    "WorkspaceID": "xxxx"

}

    cren = Credentials(ak, sk, service, region)

    resulturl = sign.sign_url(param, cren)

    response = requests.request(method, url="http://" + param.host + '/?' + resulturl, headers=headers, d

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

256/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

    print(response.text)

响应 (term.UpdateTermDocumentResponse):

参数

类型

是否必填

说明

ResponseMetadata

base.ResponseMetadata

true

响应的元数据

Result

map[string]any

false

响应内容

响应示例(仅展示 Result 中的字段):

{}

结构体定义

base.DocumentOrientationContentItem

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

257/323

2026/1/30 22:25

参数

Type

类型

string

知识库接⼜ - HiAgent Document

是否必填

说明

false

定位区域类型，⽬前这个字段暂时⽤处不⼤，仅作为标记

Content

string

true

定位区域内容

Orientations

list[base.Orientation]

false

定位区域列表，每个元素为⼀个定位区域

base.DocumentType

说明: 枚举类型

参数

Local

类型

是否必填

说明

i32

false

枚举值:0

Online

i32

false

枚举值:1

Empty

i32

false

枚举值:2

API

i32

false

枚举值:3

Feishu

i32

false

枚举值:4

OpenContent

i32

false

枚举值:5

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

258/323

2026/1/30 22:25

base.LanguageCode

说明: 国际化语⾔

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

LanguageCode_En

string

false

枚举值：en。

LanguageCode_ZhHans

string

false

枚举值：zh。

LanguageCode_ZhHant

string

false

枚举值：zh-Hant。

base.Orientation

说明:

参数

类型

是否必

填

说明

PageNumber

i64

true

定位区域所在的⻚码

Rects

list[double]

true

定位区域的坐标列表，分别为左上和右下的横纵坐标，坐标原点位于左上，

单位为像素

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

259/323

2026/1/30 22:25

base.Permission

说明:

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Role

base.Role

true

权限类型

ID

string

true

ID

base.ProcessRule

说明: 枚举类型

参数

类型

是否必填

说明

Automatic

i32

false

枚举值:0

Custom

i32

false

枚举值:1

base.ProcessRuleFileType

说明: 枚举类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

260/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Normal

i32

false

枚举值:0

Structure

i32

false

枚举值:1

Json

i32

false

枚举值:2

Markdown

i32

false

枚举值:3

base.ProcessRuleStructureType

说明: 枚举类型

参数

类型

是否必填

说明

Markdown

i32

false

枚举值:0

Map

i32

false

枚举值:1

base.Role

说明: 枚举类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

261/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

User

i32

false

枚举值:1

Group

i32

false

枚举值:2

Org

i32

false

枚举值:3

base.SegmentOrientationContent

说明:

参数

类型

是否必填

说明

Content

base.DocumentOrientationContentItem

true

含有定位信息的⽂本块

Height

double

false

⽂档⾼度，单位像素，当⽂档为 PDF 时有效

Width

double

false

⽂档宽度，单位像素，当⽂档为 PDF 时有效

TotalPage

i64

false

⽂档的总⻚数，当⽂档为 PDF 时有效

base.SortOrder

说明: 枚举类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

262/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Desc

i32

false

枚举值:0

Asc

i32

false

枚举值:1

base.SpaceType

说明: 枚举类型

参数

类型

是否必填

说明

PrivateSpace

i32

false

枚举值:0

SharedSpace

i32

false

枚举值:1

base.SyncStrategy

说明: 枚举类型

参数

类型

是否必填

说明

FullSync

i32

false

枚举值:0

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

263/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

IncrementalSync

i32

false

枚举值:1

base.TermDefinitionReference

说明:

参数

ID

类型

是否必填

说明

string

true

引⽤ ID

Type

string

true

引⽤类型，可选值：Table, Field

Value

string

true

展示内容

Content

string

true

引⽤内容

Annotation

string

true

引⽤内容说明

Layer1ID

string

false

引⽤对象的 ID

Layer2ID

string

false

引⽤对象的 ID

Layer3ID

string

false

引⽤对象的 ID

base.TopParam

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

264/323

2026/1/30 22:25
说明:

参数

RequestID

TenantID

UserID

类型

string

string

string

知识库接⼜ - HiAgent Document

是否必

填

说明

true

请求的RequestId

true

主账号ID

false

⼦账号ID，能够访问主账号授权的资源

⻆⾊ID，能够访问主账号授权的资源*/// 4: optional i64

DestService

string

true

RoleId (go.tag = 'header:"X-Top-Role-Id"')/** 请求的⽬的服

务

Region

string

false

请求的源服务*/// 6: required string SourceService (go.tag

= 'header:"X-Top-Source"')/** 请求的地域

RealIp

string

false

请求的真实IP

AcceptLanguage

base.LanguageCode

false

请求的语⾔编码

dataset.APIConfiguration

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

265/323

2026/1/30 22:25

参数

类型

知识库接⼜ - HiAgent Document

是否必填

说明

APISourceID

string

true

API 数据源ID

RequestMappings

list[dataset.ReqMapping]

false

请求参数mapping

ResponseMappings

list[dataset.RespMapping]

false

响应参数mapping

dataset.CreateDatasetExternalElasticsearch

说明:

参数

类型

是否必填

说明

Endpoints

string

true

elasticsearch endpoints

Username

string

true

⽤户名

Password

string

true

密码

dataset.DatasetDocumentParse

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

266/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

FileExtension

string

true

⽂档类型

ParseService

string

true

解析服务器配置

dataset.DatasetIndexingTechnique

说明: 枚举类型

参数

类型

是否必填

说明

HighQuality

i32

false

枚举值:0

Economy

i32

false

枚举值:1

API

i32

false

枚举值:2

dataset.DatasetItem

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

267/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

Id

Name

Description

Icon

类型

string

string

string

string

是否

必填

说明

true

知识库 ID

true

知识库名字

false

描述

false

知识库头像

IndexingTechnique

dataset.DatasetIndexingTechnique

false

向量化模式选择

RetrievalSearchMethod

dataset.RetrievalSearchMethod

false

Retrieval testing search

method

RetrievalTopK

i64

false

Retrieval testing top k

RetrievalScoreThreshold

double

TotalDocumentCount

SuccessDocumentCount

TotalDocumentSize

i64

i64

i64

false

Retrieval resting score

threshold

true

总的⽂档数量

true

成功的⽂档数量

true

总的⽂档体积

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

268/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

CreatedAt

UpdatedAt

CreatedBy

UpdatedBy

Models

string

string

string

string

true

true

创建时间，格式：2006-

01-02T15:04:05Z

更新时间，格式：2006-

01-02T15:04:05Z

true

创建者

true

更新者

dataset.Models

true

dataset with model

SpaceType

base.SpaceType

true

space type

Labels

list[dataset.DatasetLabel]

false

labels

EnableLabelFilter

bool

false

启⽤标签过滤

RequestMappings

list[dataset.ReqMapping]

false

Api 知识库⼊参配置

DirectoryID

string

false

知识库⽬录id

EnableExternalElasticsearch

bool

false

定制化冗余参数：是否启

⽤外部的 elastcisearch

ExternalElasticsearch

dataset.CreateDatasetExternalElasticsearch

false

定制化冗余参数：外部

elasticsearch 配置

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

269/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

EnablePermission

bool

false

启⽤权限控制

Permissions

list[base.Permission]

false

资源权限

dataset.DatasetLabel

说明:

参数

类型

是否必填

说明

Name

string

Description

string

true

true

标签名称

标签描述

Type

Value

dataset.LabelType

true

标签类型

string

false

标签值

Overwrite

bool

false

是否覆盖

EnableFilter

bool

false

是否启⽤过滤

dataset.LabelType

说明: 枚举类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

270/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

String

i32

false

枚举值:0

Integer

i32

false

枚举值:1

Boolean

i32

false

枚举值:2

Number

i32

false

枚举值:3

dataset.ListDatasetsRequestFilter

说明:

参数

Name

Ids

类型

string

是否必填

说明

false

知识库名字

list[string]

false

知识库 id 搜索

CreatedBy

string

false

创建者搜索

SpaceTypes

list[base.SpaceType]

false

space type

DatasetIndexingTechniques

list[dataset.DatasetIndexingTechnique]

false

indexing type

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

271/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DirectoryID

string

false

知识库⽬录id

dataset.ListDatasetsRequestSort

说明:

参数

类型

是否必填

说明

SortBy

dataset.ListDatasetsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

dataset.ListDatasetsRequestSortBy

说明: 枚举类型

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

dataset.Models

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

272/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

EmbedID

string

true

embedding 模型ID

LlmID

string

false

llm 模型ID

dataset.Position

说明: 枚举类型

参数

类型

是否必填

说明

Body

i32

false

枚举值:0

Header

i32

false

枚举值:1

Query

i32

false

枚举值:2

dataset.ReqMapping

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

273/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Source

string

Target

string

true

true

系统内参数

外部系统参数

Position

dataset.Position

true

位置

dataset.RespMapping

说明:

参数

类型

是否必填

说明

Source

string

Target

string

true

true

系统内参数

外部系统参数

Position

dataset.Position

true

位置

dataset.RetrievalSearchMethod

说明: 枚举类型

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

274/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Semantic

i32

false

枚举值:0

FullText

i32

false

枚举值:1

Hybrid

i32

false

枚举值:2

WeightedHybrid

i32

false

枚举值:3

directory.Directory

说明:

参数

ID

Name

类型

string

string

是否必填

说明

true

true

⽬录ID

⽬录名称

EnglishName

string

false

⽬录英⽂名称

ParentID

string

Level

i32

CreatedAt

string

true

true

true

⽗⽬录ID，根⽬录为""

⽬录层级

创建时间

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

275/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

UpdatedAt

string

true

更新时间

Children

list[directory.Directory]

false

⼦⽬录

CreatedBy

string

UpdatedBy

string

Count

i32

true

true

true

创建者

更新者

知识库数量

directory.DirectoryFilter

说明:

参数

类型

是否必填

说明

Name

string

false

⽬录名称

document.CreateStructureDocument

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

276/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Type

base.DocumentType

ProcessRule

base.ProcessRule

true

true

⽂件类型

⽂档处理规则

Files

list[document.StructureDocumentFile]

true

⽂件信息

document.DocumentItem

说明:

参数

Id

Size

Sha256

Hit

Status

类型

string

i64

string

i64

document.DocumentStatus

是否必

填

说明

true

Document ID

false

⽂档⼤⼩

false

⽂档哈希值

true

true

命中次数

状态

StatusMessage

string

false

状态信息

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

277/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Disable

CronRule

bool

string

AvailableSegmentCount

i64

TotalSegmentCount

i64

ProcessRuleFileType

base.ProcessRuleFileType

NormalDocument

document.NormalDocument

true

禁⽤状态

false

定时任务表达式

true

true

true

true

可⽤的切⽚数量

总的切⽚数量

⽂件类型

⾮结构化类型

StructureDocument

document.StructureDocument

true

结构化类型

JsonDocument

document.JsonDocument

true

JSON 类型

MarkdownDocument

document.MarkdownDocument

true

markdown 类型

DisableNextTrigger

string

CreatedAt

string

UpdatedAt

string

false

true

true

⽂件有效期，格式：2006-01-

02T15:04:05Z

创建时间，格式：2006-01-

02T15:04:05Z

更新时间，格式：2006-01-

02T15:04:05Z

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

278/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

CreatedBy

UpdatedBy

DisabledBy

ResourceId

string

string

string

string

true

true

创建者

更新者

false

禁⽤者

false

talos doc ID

DocumentLabels

list[dataset.DatasetLabel]

false

⽂档标签值

HasTruncatedSegment

i64

false

是否存在被截断的分段

document.DocumentLabels

说明:

参数

类型

是否必填

说明

Name

string

true

标签名

Value

string

true

标签值

document.DocumentStatus

说明: 枚举类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

279/323

2026/1/30 22:25

参数

Pending

Splitting

Indexing

Deleting

Deleted

知识库接⼜ - HiAgent Document

类型

是否必填

说明

i32

false

枚举值:1

i32

false

枚举值:2

i32

false

枚举值:3

i32

false

枚举值:4

i32

false

枚举值:5

Disabling

i32

false

枚举值:6

Disabled

i32

false

枚举值:7

Failed

i32

false

枚举值:8

Completed

i32

false

枚举值:9

Cleaning

i32

false

枚举值:10

ParsePending

i32

false

枚举值:100

ParseFetching

i32

false

枚举值:101

ParseParsing

i32

false

枚举值:102

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

280/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ParseSplitting

i32

false

枚举值:103

ParseMining

i32

false

枚举值:104

ParseCleaning

i32

false

枚举值:105

ParseIndexing

i32

false

枚举值:106

ParseFailed

i32

false

枚举值:107

ParseSucceed

i32

false

枚举值:108

DeletePending

i32

false

枚举值:109

DeleteDeleting

i32

false

枚举值:110

DeleteFailed

i32

false

枚举值:111

DeleteSucceed

i32

false

枚举值:112

DisablePending

i32

false

枚举值:113

DisableDisabling

i32

false

枚举值:114

DisableFailed

i32

false

枚举值:115

DisableSucceed

i32

false

枚举值:116

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

281/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

TerminatePending

i32

false

枚举值:117

TerminateTerminating

i32

false

枚举值:118

TerminateFailed

i32

false

枚举值:119

TerminateSucceed

i32

false

枚举值:120

TripleExtracting

i32

false

枚举值:121

LabelUpdating

i32

false

枚举值:122

TripleStoring

i32

false

枚举值:123

document.JsonConfiguration

说明:

参数

类型

是否必填

说明

ProcessRuleJsonAPISourceID

string

true

API 数据源ID

CronRule

string

false

定时任务表达式

ProcessRuleJsonSyncStrategy

base.SyncStrategy

false

同步⽅式

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

282/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRuleJsonSelectedFields

list[document.ProcessRuleJsonSelectedField]

true

选择字段

ProcessRuleJsonSegmentField

string

ProcessRuleJsonIncrementField

string

true

分段字段

false

增量字段

ProcessRuleJsonSegmentPath

list[string]

false

分段字段path

document.JsonDocument

说明:

参数

类型

是否必填

说明

Filename

string

Type

base.DocumentType

true

true

⽂件名

⽂件类型

APIConfig

document.JsonConfiguration

false

API 类型配置

LocalConfig

document.LocalConfiguration

false

Local 类型配置

document.ListDocumentsRequestFilter

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

283/323

2026/1/30 22:25

参数

Filename

类型

string

知识库接⼜ - HiAgent Document

是否必填

说明

false

⽂件名

ProcessRuleFileType

base.ProcessRuleFileType

false

⽂件类型

Extensions

list[string]

false

⽂件后缀，例如 '.txt', '.pdf'

IDs

list[string]

false

⽂件 id，最多 500 个

DocumentLabels

list[document.DocumentLabels]

false

标签过滤

Status

list[document.DocumentStatus]

false

⽂件解析状态

document.ListDocumentsRequestSort

说明:

参数

类型

是否必填

说明

SortBy

document.ListDocumentsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

document.ListDocumentsRequestSortBy

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

284/323

2026/1/30 22:25

说明: 枚举类型

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

UpdatedAt

i32

false

枚举值:1

Filename

i32

false

枚举值:2

document.LocalConfiguration

说明:

参数

类型

是否

必填

说明

选择字段 对于json

ProcessRuleJsonSelectedFields

list[document.ProcessRuleJsonSelectedField]

false

⽂件是必填对于

ProcessRuleJsonSegmentField

string

jsonl⽂件是选填

分段字段 对于json

false

⽂件是必填对于

jsonl⽂件是选填

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

285/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ObsUrl

string

ProcessRuleJsonSegmentPath

list[string]

document.MarkdownDocument

true

对象存储中⽂件存

储的链接

分段字段 path 对于

false

json⽂件是必填对

于jsonl⽂件是选填

说明:

参数

Filename

ObsUrl

类型

string

string

是否必填

说明

true

true

⽂件名

对象存储中⽂件存储的链接

TitleDelimiter

list[document.Title]

false

切分标题符

ReserveTitle

bool

ProcessRuleChunkSize

i64

true

true

是否保留标题

⽂档处理的 chunk size

Type

base.DocumentType

true

⽂件类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

286/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRule

base.ProcessRule

true

⽂档处理规则

EnableSegmentIndex

bool

false

开启分段索引

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

string

false

⽣成问题的使⽤的模型

document.NormalDocument

说明:

参数

Filename

Url

ObsUrl

CronRule

Type

类型

string

string

string

string

是否必

填

说明

true

⽂件名

false

下载链接

false

对象存储中⽂件存储的链接

false

定时任务表达式

base.DocumentType

true

⽂件类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

287/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRule

base.ProcessRule

false

⽂档处理规则

ProcessRuleDelimiter

string

false

⽂档处理的分隔符

ProcessRuleChunkSize

ProcessRuleChunkOverlap

i64

i64

false

⽂档处理的 chunk size

false

⽂档处理的 chunk overlap

ProcessRuleRemoveExtraSpace

bool

false

⽂档处理是否移除空⽩字符

ProcessRuleRemoveURLEmail

bool

false

⽂档处理是否移除 url 和 email

ProcessRuleEnableOcr

bool

ProcessRuleEnableSemantic

bool

false

false

⽂档是否进⾏ OCR，⽬前参数仅针对 PDF ⽣

效

⽂档是否进⾏语义识别，然后进⾏切分，⽬前

仅针对⾮结构化数据⽣效

EnablePageAnalysis

bool

false

是否启⽤版⾯分析

ProcessRuleRemoveReferences

bool

false

是否移除参考资料

SegmentWithFilename

SegmentWithTitle

EnableSegmentIndex

bool

bool

bool

false

分段关联信息，是否关联⽂件名

false

分段关联信息，是否关联标题与⼦标题

false

开启分段索引

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

288/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

EnableImageParse

ImageParseModelId

string

bool

string

false

⽣成问题的使⽤的模型

false

开启图⽚解析

false

图⽚理解模型

document.ProcessRuleJsonSelectedField

说明:

参数

类型

是否必填

说明

Name

string

true

字段名

Annotation

string

false

字段注释 注释在检索时⽤到建议客户都填，但是不强制

Path

list[string]

false

字段路径，需要按照层级放到指定下标

document.ProcessRuleStructureHeader

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

289/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Name

string

true

表头名称

Annotation

string

false

Index

i32

true

注解

下标

document.ProcessRuleStructureSheet

说明:

参数

类型

ProcessRuleStructureSheetName

string

是否

必填

说明

excel 指定 sheet

false

加载 excel⽂件此字

段为必填

ProcessRuleStructureHeaders

list[document.ProcessRuleStructureHeader]

true

⽂件表头

HeaderRow

DataStartRow

i64

i64

false

表头所在⾏

false

数据开始⾏

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

290/323

2026/1/30 22:25

document.StructureDocument

知识库接⼜ - HiAgent Document

说明:

参数

Filename

Url

ObsUrl

CronRule

Type

类型

string

string

string

string

base.DocumentType

ProcessRuleStructureMaxRow

i64

是否必

填

说明

true

⽂件名

false

下载链接

false

对象存储中⽂件存

储的链接

false

定时任务表达式

true

true

⽂件类型

分割⾏数

ProcessRuleStructureHeaders

list[document.ProcessRuleStructureHeader]

true

⽂件表头

ProcessRuleStructureType

base.ProcessRuleStructureType

true

结构化处理类型

ProcessRuleStructureSheetName

string

false

excel 指定 sheet

加载

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

291/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRule

base.ProcessRule

true

⽂档处理规则

ProcessRuleStructureSheets

list[document.ProcessRuleStructureSheet]

true

sheet header info

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

string

false

⽣成问题的使⽤的

模型

document.StructureDocumentFile

说明:

参数

Filename

Url

ObsUrl

类型

string

string

string

是否必

填

说明

true

⽂件名

false

下载链接

false

对象存储中⽂件存储的

链接

ProcessRuleStructureType

base.ProcessRuleStructureType

true

结构化处理类型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

292/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRuleStructureMaxRow

i64

true

分割⾏数

ProcessRuleStructureSheets

list[document.ProcessRuleStructureSheet]

true

sheet header info

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

CronRule

string

string

false

⽣成问题的使⽤的模型

false

定时任务表达式

document.Title

说明: 枚举类型

参数

类型

是否必填

说明

H1

H2

H3

H4

H5

i32

false

枚举值:0

i32

false

枚举值:1

i32

false

枚举值:2

i32

false

枚举值:3

i32

false

枚举值:4

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

293/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

H6

i32

false

枚举值:5

document.UpdateJsonDocument

说明:

参数

类型

是否必填

说明

ProcessRuleJsonSelectedFields

list[document.ProcessRuleJsonSelectedField]

false

选择字段

ProcessRuleJsonSegmentField

string

false

分段字段

ProcessRuleJsonSyncStrategy

base.SyncStrategy

false

同步⽅式

ProcessRuleJsonSegmentPath

list[string]

false

分段字段

document.UpdateMarkdownDocument

说明:

参数

Filename

类型

string

是否必填

说明

true

⽂件名

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

294/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

TitleDelimiter

list[document.Title]

false

切分标题符

ReserveTitle

bool

ProcessRuleChunkSize

i64

true

true

是否保留标题

⽂档处理的 chunk size

ProcessRule

base.ProcessRule

true

⽂档处理规则

EnableSegmentIndex

bool

false

开启分段索引

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

string

false

⽣成问题的使⽤的模型

document.UpdateNormalDocument

说明:

参数

类型

是否必

填

说明

ProcessRule

base.ProcessRule

false

⽂档处理规则

ProcessRuleDelimiter

string

false

⽂档处理的分隔符

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

295/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

ProcessRuleChunkSize

ProcessRuleChunkOverlap

i64

i64

false

⽂档处理的 chunk size

false

⽂档处理的 chunk overlap

ProcessRuleRemoveExtraSpace

bool

false

⽂档处理是否移除空⽩字符

ProcessRuleRemoveURLEmail

bool

false

⽂档处理是否移除 url 和 email

ProcessRuleEnableOcr

bool

false

⽂档是否进⾏ OCR，⽬前参数仅针对 PDF ⽣效

ProcessRuleEnableSemantic

bool

false

⽂档是否进⾏语义识别，然后进⾏切分，⽬前仅

针对⾮结构化数据⽣效

EnablePageAnalysis

bool

false

是否启⽤版⾯分析

ProcessRuleRemoveReferences

bool

false

是否移除参考资料

SegmentWithFilename

SegmentWithTitle

EnableSegmentIndex

EnableSegmentQuestion

bool

bool

bool

bool

false

分段关联信息，是否关联⽂件名

false

分段关联信息，是否关联标题与⼦标题

false

开启分段索引

false

基于分段⽣成问题

LlmModelId

string

false

⽣成问题的使⽤的模型

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

296/323

2026/1/30 22:25

EnableImageParse

ImageParseModelId

bool

string

知识库接⼜ - HiAgent Document

false

开启图⽚解析

false

图⽚理解模型

document.UpdateStructureDocument

说明:

参数

类型

是否必

填

说明

ProcessRule

base.ProcessRule

false

⽂档处理规则

ProcessRuleStructureMaxRow

i64

false

分割⾏数

ProcessRuleStructureHeaders

list[document.ProcessRuleStructureHeader]

false

⽂件表头

ProcessRuleStructureType

base.ProcessRuleStructureType

false

结构化处理类型

ProcessRuleStructureSheetName

string

false

excel 指定 sheet

加载

ProcessRuleStructureSheets

list[document.ProcessRuleStructureSheet]

true

sheet header

info

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

297/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

EnableSegmentQuestion

bool

false

基于分段⽣成问题

LlmModelId

string

false

⽣成问题的使⽤的

模型

qa.ListQADatasetsRequestFilter

说明:

参数

类型

是否必填

说明

Name

string

false

问答库名字

IDs

list[string]

false

问答库 ID，最多 100 个

CreatedBy

string

false

创建者搜索

DirectoryID

string

false

⽬录id

qa.ListQADatasetsRequestSort

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

298/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

SortBy

qa.ListQADatasetsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

qa.ListQADatasetsRequestSortBy

说明: 枚举类型

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

qa.ListQADocumentsRequestFilter

说明:

参数

类型

是否必填

说明

Question

string

false

QA ⽂档问题

Status

list[document.DocumentStatus]

false

⽂件解析状态

qa.ListQADocumentsRequestSort

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

299/323

2026/1/30 22:25
说明:

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

SortBy

qa.ListQADocumentsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

qa.ListQADocumentsRequestSortBy

说明: 枚举类型

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

UpdatedAt

i32

false

枚举值:1

qa.QADatasetItem

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

300/323

2026/1/30 22:25

ID

WorkspaceID

Name

Description

Icon

string

string

string

string

string

EmbeddingModelID

string

TotalDocumentCount

i64

SuccessDocumentCount

i64

string

string

string

string

CreatedAt

UpdatedAt

CreatedBy

UpdatedBy

Labels

LlmID

知识库接⼜ - HiAgent Document

true

true

true

问答库 ID

⼯作空间 ID

问答库名字

false

问答库描述

true

true

true

true

true

true

true

true

问答库头像

问答库 embedding model id

总的⽂档数量

成功的⽂档数量

创建时间，格式：2006-01-02T15:04:05Z

更新时间，格式：2006-01-02T15:04:05Z

创建者

更新者

list[dataset.DatasetLabel]

false

labels

string

false

llm 模型id

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

301/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DirectoryID

string

false

⽬录id

Directories

list[directory.Directory]

false

⽬录树

qa.QADocumentItem

说明:

参数

ID

类型

string

WorkspaceID

string

DatasetID

Description

Question

Answer

Disable

string

string

string

string

bool

是否必填

说明

true

true

true

false

true

true

true

QA ⽂档 ID

⼯作空间 ID

问答库 ID

描述

问题

答案

禁⽤状态

DisableNextTrigger

string

false

⽂件有效期，格式：2006-01-02T15:04:05Z

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

302/323

2026/1/30 22:25

Hit

Status

i64

知识库接⼜ - HiAgent Document

true

命中次数

document.DocumentStatus

true

状态

StatusMessage

string

false

状态信息

CreatedAt

UpdatedAt

CreatedBy

UpdatedBy

string

string

string

string

true

true

true

true

创建时间，格式：2006-01-02T15:04:05Z

更新时间，格式：2006-01-02T15:04:05Z

创建者

更新者

Labels

list[dataset.DatasetLabel]

false

labels

HasTruncated

bool

false

是否存在被截断的分段

Source

qa.QADocumentSource

false

问答对来源

qa.QADocumentSource

说明: 问答对来源

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

303/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

QADocumentSourceNormal

string

false

枚举值：NORMAL。问答对来源: 常规录⼊

QADocumentSourceFeedback

string

false

枚举值：FEEDBACK。问答对来源: 反馈录⼊

query.DatasetFilterParam

说明:

参数

类型

是否必填

说明

Name

string

Value

string

true

true

参数名

参数值

Type

dataset.LabelType

true

参数类型

query.DatasetInfo

说明:

参数

DatasetID

类型

string

是否必填

说明

true

DatasetID

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

304/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

DatasetFilterParams

list[query.DatasetFilterParam]

false

Dataset Filter Params 后⾯下线

MetadataFilter

query.MetadataFilterOperation

false

检索参数

query.Index

说明:

参数

类型

是否必填

说明

Content

string

true

索引名称

Score

double

true

索引值

query.Metadata

说明:

参数

类型

是否必填

说明

OriginalKeywords

string

true

原始检索词

Keywords

string

true

改成的检索词

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

305/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

MetadataFilter

string

false

过滤参数

query.MetadataFilterComparator

说明: 枚举类型

参数

类型

是否必填

说明

OperatorEq

i32

false

枚举值:0

OperatorNe

i32

false

枚举值:1

OperatorGt

i32

false

枚举值:2

OperatorGte

i32

false

枚举值:3

OperatorLt

i32

false

枚举值:4

OperatorLte

i32

false

枚举值:5

OperatorContain

i32

false

枚举值:6

OperatorNotContain

i32

false

枚举值:7

OperatorStartWith

i32

false

枚举值:8

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

306/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

OperatorEndWith

i32

false

枚举值:9

OperatorIsEmpty

i32

false

枚举值:10

OperatorIsNotEmpty

i32

false

枚举值:11

query.MetadataFilterComparison

说明:

参数

Field

类型

string

是否必填

说明

true

过滤条件字段

Comparator

query.MetadataFilterComparator

false

过滤条件⽐较运算符

Value

query.Value

false

过滤条件值

query.MetadataFilterOperation

说明:

参数

类型

是否必填

说明

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

307/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Operator

query.MetadataFilterOperator

false

过滤条件布尔运算符

Expressions

list[query.MetadataFilterComparison]

false

过滤条件表达式

query.MetadataFilterOperator

说明: 枚举类型

参数

类型

是否必填

说明

OperatorAnd

i32

false

枚举值:0

OperatorOr

i32

false

枚举值:1

query.QaMetadata

说明:

参数

类型

是否必填

说明

Answer

string

true

问答库元信息

BindingImages

list[string]

false

回答中包含的图⽚链接内容

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

308/323

2026/1/30 22:25

query.QueryType

说明: 枚举类型

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Knowledge

i32

false

枚举值:1

QA

i32

false

枚举值:2

Term

i32

false

枚举值:3

query.RerankModel

说明:

参数

类型

是否必填

说明

Provider

string

Name

string

true

true

模型提供⽅

模型名称

Id

string

false

模型 ID

Credentials

map[string, string]

false

模型访问凭证

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

309/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

Metadata

map[string, string]

false

模型元数据

query.Segment

说明:

参数

类型

是否必

填

说明

DatasetID

string

true

DatasetID

DatasetName

string

true

DatasetName

DocumentID

string

true

documentID

DocumentName

string

true

DocumentName

DocumentFileType

base.ProcessRuleFileType

false

⽂档⽂件类型

DocumentType

base.DocumentType

false

⽂档类型

DocumentUrl

string

false

在线⽂档链接

DocumentObsUrl

string

false

⽂档在对象存储中的地址

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

310/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

SegmentID

string

true

segmentID

Serial

Content

i64

string

false

分⽚序号，分⽚在切分后在⽂档中的编号

true

检索结果

OrientationContent

base.SegmentOrientationContent

true

含有定位信息的检索结果，但是定位信息仅在

PDF ⽂档的时候才会有

Score

double

true

得分

QaMetadata

query.QaMetadata

false

问答库元信息

TermMetadata

query.TermMetadata

false

术语库元信息

Indexes

list[query.Index]

false

索引信息

query.TermMetadata

说明:

参数

Term

类型

string

是否必填

说明

true

term

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

311/323

2026/1/30 22:25

Definition

OriginalDefinition

string

string

知识库接⼜ - HiAgent Document

true

true

definition

原始定义

OriginalDefinitionReferences

list[base.TermDefinitionReference]

false

原始定义引⽤

query.User

说明:

参数

类型

是否必填

说明

UserID

string

true

⽤户 ID

UserChannel

string

true

⽤户渠道

query.Value

说明:

参数

类型

是否必填

说明

StringValue

string

false

字符串值

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

312/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

IntValue

i32

false

整数值

FloatValue

double

false

浮点数值

BoolValue

bool

false

布尔值

query.Weights

说明:

参数

类型

是否必填

说明

VectorWeight

double

true

向量检索权重

KeywordWeight

double

true

全⽂检索权重

segment.ListSegmentsRequestFilter

说明:

参数

类型

是否必填

说明

Keyword

string

false

content

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

313/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

IsTruncated

bool

false

截断状态 1 是过滤截断的分段，0 是所有的分段

segment.ListSegmentsRequestSort

说明:

参数

类型

是否必填

说明

SortBy

segment.ListSegmentsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

segment.ListSegmentsRequestSortBy

说明: 枚举类型

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

segment.SegmentItem

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

314/323

2026/1/30 22:25

参数

Id

Serial

Content

类型

string

i64

string

知识库接⼜ - HiAgent Document

是否必

填

说明

true

切⽚ ID

true

切⽚序号

true

内容

OrientationContent

base.SegmentOrientationContent

true

含有定位信息的切⽚预览效果，但是定位信息

仅在 PDF ⽂档的时候才会有

Disable

Status

bool

true

禁⽤状态

segment.SegmentStatus

true

状态

StatusMessage

string

false

状态信息

Hit

Token

CreatedAt

UpdatedAt

CreatedBy

i64

i64

string

string

string

true

命中次数

true

Token

true

创建时间，格式：2006-01-02T15:04:05Z

true

更新时间，格式：2006-01-02T15:04:05Z

true

创建者

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

315/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

UpdatedBy

DisabledBy

IsTruncated

string

string

bool

true

更新者

false

禁⽤者

false

是否截断

Indexes

list[string]

false

索引信息

segment.SegmentStatus

说明: 枚举类型

参数

类型

是否必填

说明

Pending

i32

false

枚举值:0

Indexing

i32

false

枚举值:1

Deleted

i32

false

枚举值:2

Disabled

i32

false

枚举值:3

Failed

i32

false

枚举值:4

Completed

i32

false

枚举值:5

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

316/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

term.ListTermDatasetsRequestFilter

说明:

参数

类型

是否必填

说明

Name

string

false

术语库名字

IDs

list[string]

false

术语库 ID，最多 100 个

CreatedBy

string

false

创建者搜索

DirectoryID

string

false

⽬录id

term.ListTermDatasetsRequestSort

说明:

参数

类型

是否必填

说明

SortBy

term.ListTermDatasetsRequestSortBy

true

排序字段

SortOrder

base.SortOrder

true

排序⽅式

term.ListTermDatasetsRequestSortBy

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

317/323

2026/1/30 22:25

说明: 枚举类型

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

term.ListTermDocumentsRequestFilter

说明:

参数

类型

是否必填

说明

Term

string

false

术语库术语

Status

list[document.DocumentStatus]

false

⽂件解析状态

term.ListTermDocumentsRequestSort

说明:

参数

类型

是否必填

说明

SortBy

term.ListTermDocumentsRequestSortBy

true

排序字段

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

318/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

SortOrder

base.SortOrder

true

排序⽅式

term.ListTermDocumentsRequestSortBy

说明: 枚举类型

参数

类型

是否必填

说明

CreatedAt

i32

false

枚举值:0

UpdatedAt

i32

false

枚举值:1

term.TermDatasetItem

说明:

参数

ID

WorkspaceID

Name

类型

string

string

string

是否必填

说明

true

true

true

术语库 ID

⼯作空间 ID

术语库名字

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

319/323

2026/1/30 22:25

Description

Icon

string

string

EmbeddingModelID

string

TotalDocumentCount

i64

SuccessDocumentCount

i64

CreatedAt

UpdatedAt

CreatedBy

UpdatedBy

DirectoryID

string

string

string

string

string

知识库接⼜ - HiAgent Document

false

术语库描述

true

true

true

true

true

true

true

true

术语库头像

术语库 embedding model id

总的⽂档数量

成功的⽂档数量

创建时间，格式：2006-01-02T15:04:05Z

更新时间，格式：2006-01-02T15:04:05Z

创建者

更新者

false

⽬录id

Directories

list[directory.Directory]

false

⽬录树

term.TermDocumentItem

说明:

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

320/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

参数

ID

WorkspaceID

DatasetID

Description

Term

Definition

类型

string

string

string

string

string

string

是否必

填

说明

true

true

true

false

true

true

术语⽂档 ID

⼯作空间 ID

术语库 ID

描述

术语

术语定义

DefinitionReferences

list[base.TermDefinitionReference]

false

术语定义的引⽤

Disable

Hit

Status

bool

i64

document.DocumentStatus

true

true

true

禁⽤状态

命中次数

状态

StatusMessage

string

false

状态信息

CreatedAt

string

true

创建时间，格式：2006-01-

02T15:04:05Z

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

321/323

2026/1/30 22:25

知识库接⼜ - HiAgent Document

UpdatedAt

string

CreatedBy

UpdatedBy

string

string

base.ResponseMetadata

说明：响应的元数据

true

true

true

更新时间，格式：2006-01-

02T15:04:05Z

创建者

更新者

参数

类型

是否必填

说明

RequestId

string

Action

string

Version

string

Service

string

Region

string

true

true

true

true

true

请求ID

接⼝名称

接⼝版本

服务名称

区域

Error

base.ResponseError

false

响应的错误信息

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

322/323

2026/1/30 22:25

base.ResponseError

说明：响应的错误信息

知识库接⼜ - HiAgent Document

参数

类型

是否必填

说明

Code

string

true

错误码

Message

string

true

响应的错误信息

Data

string

false

错误数据

上⼀⻚

上传⽂件服务

下⼀⻚

空间、⽤户组织管理接⼝

hiagent.deyunai.com:32300/platform/doc/api/platform-interface-call/knowledge-base-interface

323/323

