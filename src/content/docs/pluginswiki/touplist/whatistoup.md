---
title: 提交逻辑与学习流程
---

本节将带你了解向官方列表提交服务器的逻辑、ToUpList 插件对上列表的处理方式，以及 ToUpList 插件的学习流程。

## 公开列表的本质

公开列表的本质可以用下面的流程图表示。

```mermaid
%%{init: { 'handDrawn': true }}%%
flowchart LR
    A["本地"] -->|发送加密信息| B["官方API"]
    B -->|成功/错误| A
```


 1. 服务器想要登上公开列表，不能只发送明文信息，而必须向官方 Master API 发送加密签名后的报文。

 2. 官方 API 校验通过后，才会将你的房间展示在游戏公开列表中。

## ToUpList插件如何上列表

```mermaid
%%{init: { 'handDrawn': true }}%%
flowchart LR
    P["插件"]
    subgraph TGroup[" "]
        direction TB
        WarnTip["*默认API由插件作者运维<br/>谨慎替换API地址，以免被篡改加入其他不良内容"]
        T["三方签名API"]
    end
    style TGroup fill:none,stroke:none
    O["官方API"]
    subgraph OGroup[" "]
        direction TB
        O
        ErrTip["5. 验证发送IP下是否有房间开启<br/>例如错误代码(No Game Found)"]
    end
    style OGroup fill:none,stroke:none

    P --② 发送--> T
    T -.③ 返回加密后数据.-> P
    P -.①获取插件配置 .-> P
    P --④ 发送加密后数据--> O
    O -.⑥ 返回是否成功.-> P
```

### 什么是 官方API 过检(校验)

游戏只会将当前的 Connect IP（上传者 IP）视为真实 IP，并且仅验证端口的开放性。也就是说，官方 API 会检查 `[上传 IP]:[登记端口]` 的开放性，而不是 `[登记 IP]:[登记端口]` 的开放性。

因此，你的上传 IP 必须与登记 IP 一致。

如果你拥有公网 IP，那么只需配置防火墙，保持 `[公网 IP]:[登记端口]` 双向开放即可。

如果没有公网 IP，则需要使用 [Socket/HTTP] 等代理，并将代理端口设置为服务器的端口，即可满足 IP 与端口的双向开放要求。

## 下一步

前情提要结束，快速上手。