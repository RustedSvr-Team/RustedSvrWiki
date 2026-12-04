---
title: 配置文件详解
---
插件的 `config.json` 配置文件解析。

## 起步

在第一次运行插件后，会在服务端的**根目录**生成 `config.json` 文件。

## 文件总览

打开 `config.json` 文件会显示如下内容：

```json
//上面是命令解释直接略过
{
  // 你的公网 IP 或域名。留空则使用内网 IP 占位符。
  "public_ip": "",
  // 公网端口，必须与端口映射/防火墙放行的端口一致。(内网穿透推荐端口和你的 rukkit.yml 中的 port 一致。)
  "public_port": 1145,
  // 服务器 MOTD (地图描述)。留空则使用空字符串。
  "motd": "",
  // 房间名称。留空则自动使用 服务端 的 serverName。
  "server_name": "",
  // 游戏版本字符串，可自定义 (如 1.15-AA, 1.15BB)。
  "version": "1.15-ToUpList",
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

## 配置解释（通用）

### public_ip

指你想向官方报告你的列表服的 IP 是什么（不含端口），与公网 IP 一致。

- 本地有公网的，或者服务器运行在云服上：填写你的公网 IP。
- 端在本地用自建内网穿透并使用代理转发的：填写你的云服公网 IP，并且你的 FRP 穿透的 IP 以及后面的代理 IP 要与云服公网 IP 一致。（也就是说你的代理服务端和 FRP 服务端全部必须要在同一个云服上！）[代理/Frp实操一条龙](/pluginswiki/touplist/advanced/proxy/intro/)。

指令控制也可：`publish ip <你的 IP>`

### public_port

与你的服务端设置的端口 (Port) 一致，且与你的 FRP (TCP, UDP) 穿透的端口一致。

指令：`publish port <你的端口>`

### motd

填写你的 MOTD（也叫地图名 map）。

指令：`publish motd <你的 motd>`

### server_name

填写你的服务器名字（也叫房主名）。

指令：`publish name <服务器名字>`

### version

这个是列表上展示的你的服务器版本号。

比如：一般开 RELAY 都用 R 房，R 房的版本号就是 1.15-R。但是实际上仅作为展示，你改成什么都不会影响你的正常进入。

推荐默认值，或者改成 1.15 即可。

命令：`publish version <版本号>`

### version_int

不要乱改，默认值即可。此为游戏的协议号，1.15 版本默认的协议号为 176。

错误设置会导致“服务端过旧/客户端过旧”问题。

### game_mode

不要乱改，默认值即可。

### game_status

可选值为 `"battleroom"`（等待中/战役室）或 `"ingame"`（游戏中）。

由于当前插件还是测试版，所以没能同步游戏内的游戏进度，后续会逐步优化。

### maxplayers

对外公开你的最大人数是多少，`-1` 表示跟随服务端的设置。

命令：`publish maxplayers <数量>`

### sync_motd_to_map

插件中该功能的实现目前存在异常，请勿使用，手动改为 `false`。设计意图为同步房间的地图名，目前无法使用。

命令：`publish syncmap`（输入即可直接切换）

---

## 配置解释（代理类）

[代理/Frp实操一条龙](/pluginswiki/touplist/advanced/proxy/intro/)

### proxy_enabled

将其设置为 `true` 开启代理模式。

如果你本地已经有了公网 IP，就完全不要开启代理。

```json
"proxy_enabled": true,
```

### proxy_type

将其设置为 `"HTTP"` 开启 HTTP 代理即可，SOCKS 代理目前无法使用。

```json
"proxy_type": "HTTP",
```

### proxy_host

将其设置为你的云服 IP 即可（例如云服公网 IP 为 `164.157.465.14`）。

```json
"proxy_host": "164.157.465.14",
```

### proxy_port

将其设置为 `8888`。

你前面云服的代理端口 (port) 是多少，这里就填多少。

```json
"proxy_port": 8888
```

## 配置热重载

配置热重载指令：`publish reload`

## 开启插件

在完成所有配置后，于服务器控制台输入以下命令即可开放列表：

```
publish start
```

:::caution[重要提醒]

为了维护良好的服务器列表环境，请您务必阅读并遵守以下约定：

1. 未确认服务端稳定性时，请勿开放列表。如果您尚不确定服务端能否正常运行或顺利开启游戏，请暂时不要公开列表。
2. 严禁用于广告服或任何恶意用途。本插件不欢迎任何形式的滥用。如果您需要此插件或 API 来开设广告服，请停止使用。
3. 不建议大规模批量开放列表。本插件主要服务于个人服主（腐竹）。大规模集中使用可能导致 API 通道堵塞，引发连接超时，影响所有人的体验。

:::

## ❤️ 写在最后

感谢您选择 touplist-plugins！希望它能帮助您的服务器被更多玩家发现。祝您游戏愉快！