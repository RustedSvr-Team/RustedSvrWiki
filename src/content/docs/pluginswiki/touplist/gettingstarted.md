---
title: 快速上手
description: 铁锈战争（Rusted Warfare）RW-HPS、Rukkit 服务端中 touplist 插件官方使用教程。touplist插件快速上手，最快速的体验本插件的方法。
---
本文介绍最快上手使用本产品的方法。

## 申请 API 白名单

跳转到 [入门篇-申请 API 白名单](/pluginswiki/touplist/basics/prerequisite/api/load/)

## 初次启动

现在，点击启动脚本启动服务器。

初次打开插件时，会生成 config.json 到根目录。

## 初次配置

初次打开插件时，会生成 config.json 到根目录，现在打开 config.json 文件。

```json
//上面是命令解释直接略过
{
  // 你的公网 IP 或域名。留空则使用内网 IP 占位符。
  "public_ip": "",
  // 公网端口，必须与端口映射/防火墙放行的端口一致。(内网穿透推荐端口和你的 rukkit.yml 中的 port 一致。)
  "public_port": 1145,
  // 服务器 MOTD (地图描述)。留空则使用空字符串。
  "motd": "",
  // 房间名称。留空则自动使用 Rukkit 的 serverName。
  "server_name": "",
  // 游戏版本字符串，可自定义 (如 1.15-AA, 1.15BB)。
  "version": "1.15-RW-HPS",
  // 游戏版本号（整数），固定为 176 即可。
  "version_int": 176,
  // 房间密码，"0" 表示无密码。
  "password": "0",
  // 游戏模式，固定为 "skirmishMap"。
  "game_mode": "skirmishMap",
  // 服务器状态，"battleroom" (等待中) 或 "ingame" (游戏中)。
  "game_status": "battleroom",
  // 最大玩家数。填 -1 则自动使用 Rukkit 的 maxPlayer 设置。
  "maxplayers": -1,
  // 是否将 MOTD 作为地图名称显示。true=同步，false=使用房间名作为地图名。
  "sync_motd_to_map": true,
  // 是否启用代理（配合云服务器可将房间状态从 L 变为 Y）
  "proxy_enabled": false,
  // 代理类型，SOCKS 或 HTTP
  "proxy_type": "SOCKS",
  // 代理服务器地址（填写你的云服务器公网 IP）
  "proxy_host": "127.0.0.1",
  // 代理服务器端口
  "proxy_port": 1080
}
```
### 修改几个关键字段

**`public_ip`：你的服务器的公网 IP**

- 有公网的或者在云服上：填写你的公网 IP。
- 用自建内网穿透并使用代理的：填写你的云服公网 IP，并且你的 FRP 穿透的 IP 要与云服公网 IP 一致。（也就是说你的代理和 FRP 全部必须要在同一个云服上！）如何搭建并链接代理见 [TouplistWiki-代理](/pluginswiki/touplist/advanced/proxy/intro/)

**`public_port`：你的服务器的端口号**

与你的服务端设置的端口 (Port) 一致，且与你的 FRP (TCP, UDP) 穿透的端口一致。

**`motd`：填写展示地图名**

填写你的 MOTD（也叫地图名 map）。

**`server_name`：填写展示房主名**

就是你的服务器名字（也叫房主名）。

**`version`：列表展示版本号**

这个是列表上展示的你的服务器版本号。

比如：一般开 RELAY 都用 R 房，R 房的版本号就是 1.15-R。但是实际上仅作为展示，你改成什么都不会影响你的正常进入。

推荐默认值，或者改成 1.15 即可。

## 使用代理

拥有公网 IP 不需要 FRP 以及代理。

如果你并无公网 IP 条件，即需要自建 FRP 及代理。

:::tip
不要使用第三方提供的内网穿透，因为你无法在第三方内网穿透的主机上搭建代理。并且**只有内网穿透不能上列表**，无法通过连通性检测。
:::

代理配置与使用 👉 [TouplistWiki-代理](/pluginswiki/touplist/advanced/proxy/intro/)