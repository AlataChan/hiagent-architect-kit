---
title: "HiAgent OpenAPI 通用说明"
summary: "OpenAPI 通用说明"
tags: ["HiAgent", "api", "openapi"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

HiAgent OpenAPI 通⽤说明 - HiAgent Document
hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions
HiAgent 平台的 API 主要分为两⼤类，分别对应不同的使⽤场景和认证⽅式： 智能体 API(Agent API)⽤途: 主要⽤于与已创建的智能体进⾏对话交互。特点: 调⽤⽅式直接，专注于发布后的智能体对话以及周边能⼒。 平台API (Platform API)⽤途: 涵盖平台级别的所有核⼼功能，如⽤户管理(IAM)、知识库(KBS)、应⽤管理(App)等。特点: 功能全⾯，提供对平台资源的程序化管理能⼒。 # 接⼝认证 根据接⼝分类的不同，平台提供两种相应的认证⽅案。 ## 智能体API 认证：API Key 当调⽤智能体 API 时，您需要使⽤`API Key` 进⾏认证。 - 获取⽅式:`发布`智能体之后，在智能体`概览`⻚⾯，系统会为您⽣成API地址，`apikey`通过点击`API密钥`来获取。 - 使⽤⽅法: 将 `apikey` 放⼊ HTTP 请求的 `Apikey` 头中。 > TIP 请求头格式`A``pikey``: `当调⽤平台接⼝时，需要采⽤标准的⽕⼭引擎 OpenAPI 鉴权⽅案。HiAgent OpenAPI 通⽤说明本⽂档旨在为 HiAgent 平台的开发者提供⼀份清晰、统⼀的 API 通⽤说明，帮助您快速理解平台的接⼝规范并开始集成。接⼝分类平台 API 认证：⽕⼭引擎鉴权2026/1/30 22:22
HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

2/24

获取⽅式:1. 登录 HiAgent 平台。2. 通过 点击头像 -> 账号中⼼ -> 密钥管理 ⻚⾯获取您的 AccessKey 和SecretAccessKey。使⽤⽅法: 使⽤获取的密钥对您的请求进⾏签名。签名结果会附加在请求的Authorization 头中。具体的签名算法请参考⽕⼭引擎的官⽅⽂档https://www.volcengine.com/docs/6369/156029。通⽤请求参数字段位置含义ApikeyHeader智能体API key其他参考各个接⼝说明。没有通⽤返回，具体返回内容请参考各个接⼝说明。↗通⽤请求与响应结构智能体 API请求体结构通⽤返回内容2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

⽂档中⼼

搜索

⌘ K

简体中⽂

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

ON THIS PAGE

本⽂档旨在为 HiAgent 平台的开发者提供

⼀份清晰、统⼀的 API 通⽤说明，帮助您

快速理解平台的接⼝规范并开始集成。

平台 API 认证：⽕⼭引擎鉴权

智能体 API

请求体结构

通⽤返回内容

平台 API

请求体结构

返回结构

正常返回

异常返回

3/24

通⽤请求参数字段位置含义ActionQuery代表请求的Action，例如：GetUserByIDVersionQuery代表请求的Version，例如：2022-01-01RegionHeader固定值：cn-north-1AccessKeyHeader`AccessKey`SecretKeyHeader`SecretAccessKey`接⼝所需的其他参数放在 body ⾥⾯。平台 API请求体结构返回结构正常返回{    "ResponseMetadata": {        "RequestId": "2020102017223001022507", //从X-Top-Request-Id的header获        "Action": "{Action}",//从请求Action的query获取        "Version": "{Version}",//从请求Version的query获取    },    "Result":"..."}运营分析系统管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置运营分析系统管理标签管理插件管理⼲预规则管理发布管理⽤量分析操作审计显示设置第三⽅认证系统设置2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

异常返回

智能体 API

平台 API

Postman

Java 代码示例

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

4/24

ResponseMetadata 是必须返回的，Result 是具体接⼝返回的内容，格式需满⾜标准json。HTTP Code 为 200发⽣错误时不返回 Result 字段，并且 ResponseMetadata 中增加 Error 字段，包含错误的 Code 和 Message 等信息HTTP 状态码错误类型建议操作401 Unauthorized认证失败请检查您的 `API Key` 或 `⽕⼭鉴权` 签名是否正确、有效。异常返回{    "ResponseMetadata": {        "RequestId": "2020102017223001022507",        "Action": "{Action}",        "Version": "{Version}",        "Error": {            "Code": "InvalidActionOrVersion",            "Message": "Could not find operation GetUserById for version 201            "Data": {}        }    }}通⽤错误码API开发指南智能体API调⽤平台接⼝调⽤HiAgent OpenAPI 通⽤说明智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝智能体应⽤全量接⼝⾃有渠道接⼊-开发⼿册（v2.2.0 及以上版本）SSO 适配知识库替换⾃定义解析服务（v2.2.0 及后续版本）API开发指南智能体API调⽤平台接⼝调⽤HiAgent OpenAPI 通⽤说明智能体接⼝⽂档上传⽂件服务知识库接⼝空间、⽤户组织管理接⼝智能体应⽤全量接⼝⾃有渠道接⼊-开发⼿册（v2.2.0 及以上版本）SSO 适配知识库替换⾃定义解析服务（v2.2.0 及后续版本）2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

5/24

400 Bad Request参数错误请检查请求体参数的格式、类型和完整性是否符合接⼝要求。404 Not Found资源不存在请检查请求的 URL 或资源 ID 是否正确。500 Internal ServerError服务器内部错误请稍后重试，如果问题持续存在，请联系技术⽀持。NOTE 注意: 更详细的业务错误码，请参考具体接⼝的独⽴⽂档。参考各个接⼝提供的示例说明。使⽤ Postman 访问平台接⼝需要先将签名脚本拷⻉到 Scripts->Pre-request（脚本具体内容如下，复制粘贴即可）请求示例智能体 API平台 APIPostman2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

6/24

2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

7/24

2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

8/24

const crypto = require('crypto-js');const { SHA256, HmacSHA256: hmacSHA256, enc } = crypto;const util = {  crypto: {    hmac: function hmac(key, string) {      return hmacSHA256(string, key);    },    sha256: function sha256(data) {      return SHA256(data);    },  },};/** * @api private */const expiresHeader = 'presigned-expires';const unsignableHeaders = [  'authorization',  'content-type',  'content-length',  'user-agent',  expiresHeader,  'expect',  'x-amzn-trace-id',];const uriEscape = (str) => {  try {    return encodeURIComponent(str)      .replace(/[^A-Za-z0-9_.~\-%]+/g, escape)      .replace(        /[*]/g,        (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`      );  } catch (e) {    return '';}2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

9/24

  }};const queryParamsToString = (params, sort = true) =>  (sort ? Object.keys(params).sort() : Object.keys(params))    .map((key) => {      const val = params[key];      if (typeof val === 'undefined' || val === null) {        return;      }      const escapedKey = uriEscape(key);      if (!escapedKey) {        return;      }      if (Array.isArray(val)) {        return `${escapedKey}=${val          .map(uriEscape)          .sort()          .join(`&${escapedKey}=`)}`;      }      return `${escapedKey}=${uriEscape(val)}`;    })    .filter((v) => v)    .join('&');/** * @api private */class AWSSignersV4 {  constructor(request, serviceName, options) {    this.request = request;    this.request.headers = request.headers || {};    this.serviceName = serviceName;    options = options || {};    this.signatureCache =      typeof options.signatureCache === 'boolean'        ? options.signatureCache:true;2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

10/24

        : true;    this.operation = options.operation;    this.signatureVersion = options.signatureVersion;    this.constant = options.isVolcengine      ? {          algorithm: 'HMAC-SHA256',          v4Identifier: 'request',          dateHeader: 'X-Date',          tokenHeader: 'x-security-token',          contentSha256Header: 'X-Content-Sha256',          kDatePrefix: '',        }      : {          algorithm: 'AWS4-HMAC-SHA256',          v4Identifier: 'aws4_request',          dateHeader: 'X-Amz-Date',          tokenHeader: 'x-amz-security-token',          contentSha256Header: 'X-Amz-Content-Sha256',          kDatePrefix: 'AWS4',        };    this.bodySha256 = options.bodySha256;  }  addAuthorization(credentials, date) {    const datetime = this.iso8601(date).replace(/[:\-]|\.\d{3}/g, '');    this.addHeaders(credentials, datetime);    this.request.headers['Authorization'] = this.authorization(      credentials,      datetime    );  }  addHeaders(credentials, datetime) {    this.request.headers[this.constant.dateHeader] = datetime;    if (credentials.sessionToken) {      this.request.headers[this.constant.tokenHeader] =        credentials.sessionToken;    }    if (this.request.body) {      let body = this.request.body;if(typeofbody!=='string'){2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

11/24

      if (typeof body !== string) {        if (body instanceof URLSearchParams) {          body = body.toString();        } else {          body = JSON.stringify(body);        }      }      this.request.headers[this.constant.contentSha256Header] =        this.bodySha256 || util.crypto.sha256(body).toString();    }  }  authorization(credentials, datetime) {    const parts = [];    const credString = this.credentialString(datetime);    parts.push(      `${this.constant.algorithm} Credential=${credentials.accessKeyId}/${cr    );    parts.push(`SignedHeaders=${this.signedHeaders()}`);    const signature = this.signature(credentials, datetime);    console.log('signature is', signature.toString(enc.Hex));    parts.push(`Signature=${signature}`);    return parts.join(', ');  }  signature(credentials, datetime) {    const signingKey = this.getSigningKey(      credentials,      datetime.substr(0, 8),      this.request.region,      this.serviceName,      this.signatureCache    );    const signStr = this.stringToSign(datetime);    console.log('signStr is', signStr);    console.log('signingKey is', signingKey.toString(enc.Hex));    return util.crypto.hmac(signingKey, signStr, 'hex');  }  stringToSign(datetime) {constparts=[];2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

12/24

    const parts = [];    parts.push(this.constant.algorithm);    parts.push(datetime);    parts.push(this.credentialString(datetime));    const canonicalString = this.canonicalString();    console.log('canonicalString is', canonicalString);    parts.push(this.hexEncodedHash(canonicalString));    return parts.join('\n');  }  canonicalString() {    const parts = [],      pathname = this.request.pathname || '/';    parts.push(this.request.method.toUpperCase());    parts.push(pathname);    parts.push(queryParamsToString(this.request.params) || '');    parts.push(`${this.canonicalHeaders()}\n`);    parts.push(this.signedHeaders());    parts.push(this.hexEncodedBodyHash());    return parts.join('\n');  }  canonicalHeaders() {    const headers = [];    Object.keys(this.request.headers).forEach((key) => {      headers.push([key, this.request.headers[key]]);    });    headers.sort((a, b) => (a[0].toLowerCase() < b[0].toLowerCase() ? -1 : 1    const parts = [];    headers.forEach((item) => {      const key = item[0].toLowerCase();      if (this.isSignableHeader(key)) {        const value = item[1];        if (          typeof value === 'undefined' ||          value === null ||          typeof value.toString !== 'function'        ) {thrownewError(`Header${key}containsinvalidvalue`);2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

13/24

          throw new Error(Header ${key} contains invalid value);        }        parts.push(`${key}:${this.canonicalHeaderValues(value.toString())}`)      }    });    return parts.join('\n');  }  canonicalHeaderValues(values) {    return values.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');  }  signedHeaders() {    const keys = [];    Object.keys(this.request.headers).forEach((key) => {      key = key.toLowerCase();      if (this.isSignableHeader(key)) {        keys.push(key);      }    });    return keys.sort().join(';');  }  credentialString(datetime) {    return this.createScope(      datetime.substr(0, 8),      this.request.region,      this.serviceName    );  }  hexEncodedHash(string) {    return util.crypto.sha256(string);  }  hexEncodedBodyHash() {    if (this.request.headers[this.constant.contentSha256Header]) {      return this.request.headers[this.constant.contentSha256Header];    }if(this.request.body){2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

14/24

    if (this.request.body) {      return this.hexEncodedHash(queryParamsToString(this.request.body));    }    return this.hexEncodedHash('');  }  isSignableHeader(key) {    if (key.toLowerCase().indexOf('x-amz-') === 0) {      return true;    }    return unsignableHeaders.indexOf(key) < 0;  }  iso8601(date) {    if (date === undefined) {      date = new Date();    }    return date.toISOString().replace(/\.\d{3}Z$/, 'Z');  }  getSigningKey(credentials, date, region, service) {    // const credsIdentifier = crypto.hmac(credentials.secretAccessKey, cred    // const cacheKey = [credsIdentifier, date, region, service].join('_');    const kDate = util.crypto.hmac(      `${this.constant.kDatePrefix}${credentials.secretAccessKey}`,      date    );    // debugger;    const kRegion = util.crypto.hmac(kDate, region);    const kService = util.crypto.hmac(kRegion, service);    const signingKey = util.crypto.hmac(kService, this.constant.v4Identifier    return signingKey;  }  createScope(date, region, serviceName) {    return [      date.substr(0, 8),region,2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

15/24

      region,      serviceName,      this.constant.v4Identifier,    ].join('/');  }}/** * 获取值 ⽀持变量语法 * @param {string} value  * @returns  */function getValue(value = '') {  const variableKeyMatch = value.match(/^\{\{(.+?)\}\}$/);  const variableKey = variableKeyMatch && variableKeyMatch[1];  if (variableKey) {    return pm.environment.get(variableKey) || value;  } else {    return value;  }}/** * 将postman的kv list转换为map 并过滤disabled参数 * @param {*} list  * @returns  */function getMap(list) {  const map = {};  list.forEach((item) => {    if (!item.disabled) {      const value = typeof item.value === 'string' ? getValue(item.value) :       // 重复query处理      if (map[item.key]) {        map[item.key] = Array.isArray(map[item.key])          ? [...map[item.key], value]          : [map[item.key], value];      } else map[item.key] = value;    }  });  return map;2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

16/24

p;}// 获取转换后的headers和paramsconst headers = getMap(pm.request.headers.all());const params = getMap(pm.request.url.query.all());// 从headers中解析出签名所需参数const {  AccessKey,  SecretKey,  ServiceName,  Region = 'cn-north-1',  isVolcEngine = 'true',  'X-Security-Token': sessionToken,} = headers;// 经过处理的header 不再透传const handleKeys = [  'AccessKey',  'SecretKey',  'ServiceName',  'Region',  'isVolcEngine',  'X-Security-Token',];handleKeys.forEach((key) => {  delete headers[key];  pm.request.headers.remove(key);});// 构造签名对象const signObj = {  region: Region,  headers: {}, // 默认不签名⽤户传递的headers 防⽌tlb改header导致的签名错误 本代码⽤  params,  method: pm.request.method,  pathname: '/' + (pm.request.url.path ? pm.request.url.path.join('/') : '')};// 串化各种情况下的bodyif (pm.request.body) {2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

17/24

pqy  switch (pm.request.body.mode) {    case 'raw':      signObj.body = pm.request.body.raw;      break;    case 'urlencoded':      const bodys = getMap(pm.request.body.urlencoded.all());      signObj.body = queryParamsToString(bodys, false);      break;    case 'formdata': {      const enableBodys = pm.request.body.formdata.filter(        (item) => !item.disabled      );      if (enableBodys.length === 0) {        break;      }      // ⾃⼰⽣成boundary      const boundary = `--------------------------${Date.now()}`;      pm.request.headers.add({        key: 'Content-Type',        value: `multipart/form-data; boundary=${boundary}`,      });      signObj.body = `--${boundary}\r\n${enableBodys        .map(          (item) =>            `Content-Disposition: form-data; name="${              item.key            }"\r\n\r\n${getValue(item.value)}\r\n`        )        .join(`--${boundary}\r\n`)}--${boundary}--\r\n`;      break;    }    default:      break;  }}// 执⾏签名const signer = new AWSSignersV4(signObj, ServiceName, {  isVolcengine: isVolcEngine !== 'false',});2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

18/24

signer.addAuthorization({  accessKeyId: AccessKey,  secretAccessKey: SecretKey,  sessionToken,});// 将签名后的headers注⼊到请求的headers中Object.keys(signer.request.headers).forEach((key) => {  pm.request.headers.add({    key,    value: signer.request.headers[key],  });});// 对query做encode处理 同时通过queryParamsToString保证签名时的querystring与发送出请if (pm.request.url.query) {  pm.request.url.query = queryParamsToString(params);}// 构造curl命令 ⽤于⾃⾏debugtry {  function getCurlBodyString(body) {    if (!body) return '';    switch (body.mode) {      case 'raw':        return `--header 'Content-Type: application/json' \\--data-raw '${body.raw}'`;      case 'urlencoded':        const bodys = getMap(body.urlencoded.all());        const bodyString = queryParamsToString(bodys, false);        return `--header 'Content-Type: application/x-www-form-urlencoded' \${bodyString  .split('&')  .map((v) => `--data-urlencode '${v}'`)  .join(' \\\n')}`;      case 'formdata': {        // formdata怎么curl 还没想明⽩        throw new Error('can not generate curl of formdata');      }      default:2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

19/24

具体 Postman 示例参考各个接⼝提供的⽂档。推荐通过 Maven 依赖使⽤⽕⼭引擎 SDK for Java：详情⻅：⽕⼭引擎 SDK for Java        break;    }  }  const headerString = pm.request.headers    .toString()    .split('\n')    .map((line) => `--header '${line}'`)    .join(' \\\n');  const bodyString = getCurlBodyString(pm.request.body);  const url = `${pm.request.url.protocol}://${pm.request.url.host.join('.')}    pm.request.path ? pm.request.path.join('/') : '/'  }?${pm.request.url.query}`;  // 打印出curl请求  console.log(    [      `curl --location --request ${pm.request.method} '${url}'`,      headerString,      bodyString,    ]      .filter((v) => !!v)      .join(' \\\n')  );} catch (e) {  console.log(e);}Java 代码示例↗2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

20/24

<dependency>    <groupId>org.apache.httpcomponents</groupId>    <artifactId>httpclient</artifactId>    <version>4.5.8</version></dependency><dependency>    <groupId>com.volcengine</groupId>    <artifactId>volc-sdk-java</artifactId>    <version>1.0.49</version></dependency>2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

21/24

2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

22/24

package com.example;import com.volcengine.auth.ISignerV4;import com.volcengine.auth.impl.SignerV4Impl;import com.volcengine.model.Credentials;import com.volcengine.service.SignableRequest;import org.apache.http.HttpEntity;import org.apache.http.HttpResponse;import org.apache.http.client.config.RequestConfig;import org.apache.http.client.utils.URIBuilder;import org.apache.http.entity.ByteArrayEntity;import org.apache.http.entity.ContentType;import org.apache.http.client.HttpClient;import org.apache.http.impl.client.HttpClientBuilder;import org.apache.http.util.Asserts;import org.apache.http.util.EntityUtils;public class RequestHandler {    private ISignerV4 singer;    private Credentials credentials = new Credentials();    private HttpClient httpClient;    private String url;    public void GenRequest(String ak, String sk, String host, String action,        singer = new SignerV4Impl();        RequestConfig requestConfig = RequestConfig.custom().setConnectionRe                .setSocketTimeout(3000).setConnectTimeout(1000).build();        httpClient = HttpClientBuilder.create().setDefaultRequestConfig(requ        credentials.setAccessKeyID(ak);        credentials.setSecretAccessKey(sk);        credentials.setRegion("cn-north-1");        credentials.setService("app");        url = host + "/?Action=" + action + "&Version=" + version;    }    // 请求数据publicvoidsendByteData(byte[]data)throwsException{2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

23/24

    public void sendByteData(byte[] data) throws Exception {        send(data, ContentType.APPLICATION_JSON);    }    private void send(byte[] data, ContentType contentType) throws Exception        SignableRequest signableRequest;        signableRequest = new SignableRequest();        signableRequest.setMethod("POST");        URIBuilder uriBuilder = new URIBuilder(url);        signableRequest.setHeader("Content-Type", contentType.getMimeType())        signableRequest.setEntity(new ByteArrayEntity(data, contentType));        signableRequest.setUriBuilder(uriBuilder);        signableRequest.setURI(uriBuilder.build());        singer.sign(signableRequest, credentials);        Asserts.notNull(signableRequest, "signableRequest can not null");        HttpResponse response = httpClient.execute(signableRequest);        if (response.getStatusLine().getStatusCode() != 200) {            throw new Exception("http status code error");        }        HttpEntity respEntity = response.getEntity();        byte[] content = EntityUtils.toByteArray(respEntity);        String answer = new String(content, "UTF-8");        System.out.println(answer);    }    public static void main(String[] args) throws Exception {        RequestHandler h = new RequestHandler();        // TOP Host获取可以咨询交付同学        h.GenRequest("${AK}", "${SK}", "${TOP Host}", "${Action}", "${Versio        h.sendByteData("{\"TenantID\":\"1000000000\"}".getBytes());}2026/1/30 22:22

HiAgent OpenAPI 通⽤说明 - HiAgent Document

上⼀⻚

系统设置

下⼀⻚

智能体接⼝⽂档

hiagent.deyunai.com:32300/platform/doc/api/hagent-openapi-general-instructions

24/24

更多代码示例参考：HiAgent 平台 API 调⽤示例（适⽤于 V1.4.x 及以后版本）    }}↗