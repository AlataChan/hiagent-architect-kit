---
title: "上传文件服务"
summary: "文件上传服务"
tags: ["HiAgent", "integration", "file"]
type: documentation
source: HiAgent 官方文档
updated: 2026-04-06
---

上传⽂件服务 - HiAgent Document
⽂档中⼼
上传⽂件服务

👉  前提，需要找运维⼈员提前暴露 up 服务的地址，供您调⽤ ➜ ~ kubectl get svc -A |grep up vke-system up-download

NodePort xxx 6791:31011/TCP vke-system up-upload NodePort xxx 6791:31010/TCP

接⼝⽂档：

upload-server-api-doc.pdf

↗

调⽤说明

以四个接⼝： UploadRaw ， UploadRawCheck ， Download ， DownloadKey  为例：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

1/23

2026/1/30 22:25

上传操作

UploadRaw （上传⽂件）

上传⽂件服务 - HiAgent Document

curl --location --request POST 'http://host/up/UploadRaw?Version=2022-01-01&Id=jcjcjx' \

--header 'Content-Type: application/json' \

--header 'X-Content-Sha256: 99eb12f2ab3c4866a353e098ffa3cb7a967e617c49b98480394ec5d8ea92b094' \

--data-binary '@/path/to/response.txt'

需要的⼊参参数：

结果如下图：

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

2/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

3/23

2026/1/30 22:25

返回参数：

上传⽂件服务 - HiAgent Document

UploadRawCheck （检查某个⽂件是否已经上传） 参数获取同  UploadRaw  接⼝

curl --location --request POST 'http://host/up/UploadRawCheck?Version=2022-01-01&Id=jcjcjx' \

--header 'Content-Type: application/json' \

--header 'X-Content-Sha256: 99eb12f2ab3c4866a353e098ffa3cb7a967e617c49b98480394ec5d8ea92b094' \

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

4/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

5/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

返回参数：

下载操作

DownloadKey （获取下载⽂件的 key，下载的前置操作）

curl --location --request POST 'http://host/up/DownloadKey?Version=2022-01-01&Path=upload%2Ffull%2Fc0%2Fd

--header 'Content-Type: application/json' \

--data-raw '{}'

需要的参数

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

6/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

7/23

2026/1/30 22:25

返回参数

上传⽂件服务 - HiAgent Document

Download （下载接⼝）  Download  的 service 为 down，需要注意 query 参数 Key 的值取⾃  DownloadKey  ，由于 key 的

过期时间为 10s，所以操作要快，不然会报错： "HTTPCode": 400,"Code": "Bad Request","Message": "Key expired"

curl --location --request POST 'http://host/down/Download?Version=2022-01-01&Path=upload%2Ffull%2Fc0%2Fd4

--header 'Content-Type: application/json' \

--data-raw '{}'

需要的参数

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

8/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

9/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

返回参数：

部分代码示例

Top ⽅式调⽤（不推荐，up 接⼝流量较⼤）

java

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

10/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

<dependencies>

    <dependency>

        <groupId>org.apache.httpcomponents</groupId>

        <artifactId>httpclient</artifactId>

        <version>4.5.8</version>

    </dependency>

    <dependency>

        <groupId>com.volcengine</groupId>

        <artifactId>volc-sdk-java</artifactId>

        <version>1.0.49</version>

    </dependency>

</dependencies>

UploadRaw

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

11/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

12/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

package com.example;

import com.volcengine.auth.ISignerV4;

import com.volcengine.auth.impl.SignerV4Impl;

import com.volcengine.model.Credentials;

import com.volcengine.service.SignableRequest;

import org.apache.http.HttpEntity;

import org.apache.http.HttpResponse;

import org.apache.http.client.config.RequestConfig;

import org.apache.http.client.utils.URIBuilder;

import org.apache.http.entity.ContentType;

import org.apache.http.client.HttpClient;

import org.apache.http.impl.client.HttpClientBuilder;

import org.apache.http.util.Asserts;

import org.apache.http.util.EntityUtils;

import org.apache.http.entity.ByteArrayEntity;

import java.io.FileInputStream;

public class Main {

    private ISignerV4 singer;

    private Credentials credentials = new Credentials();

    private HttpClient httpClient;

    private String url;

    // 这⾥ak(AccessKeyID)、sk(SecretAccessKey)、host(TopHost)根据实际情况获取

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

13/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

    public void GenRequest(String ak, String sk, String host, String action, String version) {

        singer = new SignerV4Impl();

        RequestConfig requestConfig = RequestConfig.custom().setConnectionRequestTimeout(1000)

                .setSocketTimeout(3000).setConnectTimeout(1000).build();

        httpClient = HttpClientBuilder.create().setDefaultRequestConfig(requestConfig).build();

        credentials.setAccessKeyID(ak);

        credentials.setSecretAccessKey(sk);

        credentials.setRegion("cn-north-1");

        credentials.setService("up");

        url = host + "/up?Action=" + action + "&Version=" + version + "&X-Account-Id=1000000000" +"&Expi

    }

    // 请求数据

    public void sendByteData(byte[] data) throws Exception {

        send(data, ContentType.APPLICATION_JSON);

    }

    private void send(byte[] data, ContentType contentType) throws Exception {

        SignableRequest signableRequest;

        signableRequest = new SignableRequest();

        signableRequest.setMethod("POST");

        URIBuilder uriBuilder = new URIBuilder(url);

        signableRequest.setHeader("Content-Type", contentType.getMimeType());

        signableRequest.setEntity(new ByteArrayEntity(data, contentType));

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

i

bl R

t

tU iB ild

(

iB ild

)

14/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

        signableRequest.setUriBuilder(uriBuilder);

        signableRequest.setURI(uriBuilder.build());

        singer.sign(signableRequest, credentials);

        Asserts.notNull(signableRequest, "signableRequest can not null");

        HttpResponse response = httpClient.execute(signableRequest);

        if (response.getStatusLine().getStatusCode() != 200) {

            throw new Exception("http status code error");

        }

        HttpEntity respEntity = response.getEntity();

        byte[] content = EntityUtils.toByteArray(respEntity);

        // ⾃⼰处理输出
        // 将字节数组转换为字符串

        String answer = new String(content, "UTF-8");

        System.out.println(answer);

    }

    public static void main(String[] args) throws Exception {

        Main h = new Main();

        h.GenRequest({{$AK}}, {{$SK}}, {{$HOST}}, "UploadRaw", "2022-01-01");

        String filePath = "/path/to/sample.txt";

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

15/23

2026/1/30 22:25

g

p

上传⽂件服务 - HiAgent Document

        FileInputStream fileInputStream = new FileInputStream(filePath);

        h.sendByteData(fileInputStream.readAllBytes());

        fileInputStream.close();

    }

}

旁路调⽤（找 sre 开通服务的 31010 和 31011 端⼝再调⽤）

golang

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

16/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

17/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

type UpService struct {

        UpHost   string

        DownHost string

}

type UploadRawResult struct {

        Path   string `json:"Path"`

        Sha256 string `json:"Sha256"`

        Size   int    `json:"Size"`

}

type UploadRawResponse struct {

        Result UploadRawResult `json:"Result"`

}

func (u *UpService) UploadRaw(filePath, hashSum string) (path string, err error) {

        fileData, err := ioutil.ReadFile(filePath)

        if err != nil {

                return

        }

        url := fmt.Sprintf("%s/up?Action=UploadRaw&Version=2022-01-01&Id=example", u.UpHost)

        req, err := http.NewRequest("POST", url, bytes.NewBuffer(fileData))

        if err != nil {

                return

        }

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

18/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

        req.Header.Set("Content-Type", "application/json")

        req.Header.Set("X-Content-Sha256", hashSum)

        client := &http.Client{}

        resp, err := client.Do(req)

        if err != nil {

                return

        }

        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {

                return "", fmt.Errorf("Failed to UploadRaw file: status code %d", resp.StatusCode)

        }

        body, err := ioutil.ReadAll(resp.Body)

        if err != nil {

                return

        }

        var response UploadRawResponse

        err = json.Unmarshal(body, &response)

        if err != nil {

                return

        }

        return response.Result.Path, nil

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

19/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

func (u *UpService) Download(path, key string) error {

        url := fmt.Sprintf("%s/down?Action=Download&Version=2022-01-01&Path=%s&Key=%s", u.DownHost, path,

        resp, err := http.Get(url)

        if err != nil {

                return err

        }

        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {

                return fmt.Errorf("Failed to download file: status code %d", resp.StatusCode)

        }

        outFile, err := os.Create("downloaded_file.txt")

        if err != nil {

                return err

        }

        defer outFile.Close()

        _, err = io.Copy(outFile, resp.Body)

        if err != nil {

                return err

        }

        log.Println("File downloaded successfully!")

        return nil

}

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

20/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

type DownloadKeyResult struct {

        Key string `json:"Key"`

}

type DownloadKeyResponse struct {

        Result DownloadKeyResult `json:"Result"`

}

func (u *UpService) DownloadKey(path string) (key string, err error) {

        url := fmt.Sprintf("%s/up?Action=DownloadKey&Version=2022-01-01&Path=%s", u.UpHost, path)

        req, err := http.NewRequest("POST", url, nil)

        if err != nil {

                return

        }

        client := &http.Client{}

        resp, err := client.Do(req)

        if err != nil {

                return

        }

        defer resp.Body.Close()

        if resp.StatusCode != http.StatusOK {

                return "", fmt.Errorf("Failed to DownloadKey: status code %d", resp.StatusCode)

        }

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

21/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

        body, err := ioutil.ReadAll(resp.Body)

        if err != nil {

                return

        }

        var response DownloadKeyResponse

        err = json.Unmarshal(body, &response)

        if err != nil {

                return

        }

        return response.Result.Key, nil

}

func main() {

        u := &UpService{

                UpHost:   "http://upload.example.internal",

                DownHost: "http://download.example.internal",

        }
        filePath := "/path/to/example.txt"

        hashSum := "8ae035cfe1348f34d9b291e0102f405fc546ab99647e47911df8d987192e28be"

        path, err := u.UploadRaw(filePath, hashSum)

        if err != nil {

                fmt.Println("UploadRaw failed", err)

                return

        }

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

22/23

2026/1/30 22:25

上传⽂件服务 - HiAgent Document

        key, err := u.DownloadKey(path)

        if err != nil {

                fmt.Println("DownloadKey failed", err)

                return

        }

        err = u.Download(path, key)

        if err != nil {

                fmt.Println("Download failed", err)

                return

        }

}

上⼀⻚

智能体接⼝⽂档

下⼀⻚

知识库接⼝

hiagent.deyunai.com:32300/platform/doc/api/agent-api-call/upload-ﬁle-service

23/23
