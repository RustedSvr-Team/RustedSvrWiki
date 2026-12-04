---
title: 连接到云
sidebar:
    order: 4
---

购买服务器之后，本节讲解如何远程连接服务器。

## VPS云服务器
<details>
  <summary>Windows系统：远程桌面连接教程</summary>

Windows远程桌面属于通用服务器运维操作，和Minecraft服务端云主机远程连接方式完全一致。
此处直接引用NitWikit开服教程，完成学习后回到本文继续部署操作：
[Windows 远程桌面连接](https://nitwikit.8aka.org/general/process/deploy/connect-to-the-cloud/#windows)
</details>

<details>
  <summary>Linux系统：SSH连接</summary>
Linux服务器请自行使用SSH工具连接操作，本教程不提供入门级Linux操作指导，需要使用者具备基础Linux运维能力。
</details>

### 端口放行配置

成功连接服务器后，需要在系统防火墙、云服务商安全组放行RW-HPS服务端使用的游戏端口。

若是家庭宽带公网环境，需要在路由器后台放行远程桌面端口，**TCP与UDP协议全部放行**。

Windows远程桌面默认端口为`3389`，需要在路由器做端口映射对外暴露。

:::danger[高危警告]
直接使用默认`3389`端口对公网开放远程桌面，极易遭到暴力破解、扫描攻击，服务器安全性极差。

服务器安全加固属于通用运维知识，参考下方教程做好防护：

[如何抵御网络攻击](https://nitwikit.8aka.org/general/advance/maintenance/how-to-defend-against-cyber-attacks/#%E7%88%86%E7%A0%B4%E6%94%BB%E5%87%BB%E9%98%B2%E5%BE%A1)
:::

### 连接地址格式说明

修改远程桌面端口后，不能直接只用公网IP连接，必须拼接端口号。

示例：服务器公网IP`114.514.19.18`，远程桌面对外映射端口`41982`

连接地址填写：`114.514.19.18:41982`

#### 游戏服务端端口配套示例

1. 远程桌面映射端口：`12345`（用于操控服务器）

2. 游戏服务端口修改为：`5123`（在`Config.json`内修改port参数）

3. 在防火墙/路由器放行`5123`端口

4. 玩家客户端连接地址：`114.514.19.18:5123`

## 家里云（本地自建服务器）
<details>
<summary>场景1：已获取公网IP</summary>
开启电脑的远程桌面（Windows）或SSH服务（Linux），参照上方VPS的操作逻辑。

如需外网访问服务器，务必在路由器配置端口映射，将本机远程端口、游戏端口暴露至公网。
</details>

<details>
<summary>场景2：无公网IP / 不清楚公网IP概念</summary>
向运营商申请公网IP属于通用宽带运维操作，参考外部教程：

[申请公网ip](https://nitwikit.8aka.org/general/process/deploy/apply-for-public-ip-address/)

:::tip[新手建议]
单纯和好友游玩联机，折腾公网IP的学习成本过高，性价比很低。

无法获取公网IP时，直接使用内网穿透方案进行联机。
:::

无公网IP环境，使用内网穿透实现外网访问本机服务端：

- [内网穿透介绍](/start/start/purchase-server/intranet-penetration)

- [FRP内网穿透搭建教程](/start/start/purchase-server/frp)
</details>