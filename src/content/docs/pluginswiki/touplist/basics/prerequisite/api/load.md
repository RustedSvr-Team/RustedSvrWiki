---
title: 申请白名单
---

本文介绍如何申请公开列表 API 白名单。

### 分支仓库

首先使用电脑浏览器打开此网址：

https://github.com/Dongdong365/ToUpList-API-Whitelist

点击 `Fork`，将仓库分支到自己的存储库中。

### 创建分支

在新打开的页面中，点击 `Create fork`。

其他内容请勿改动，否则可能无法通过 PR 审核。

### 阅读 README

接下来认真阅读仓库内的 README 文件。

README 文件中**包含本 API 的运行时间、免责声明、服务条款以及隐私协议。**

请确保你**认可 README 文件内**的**所有内容**。

### 修改白名单表

点击分支内的 `ip_rules.json` 文件，内容大致如下：

```json
[
  { "name": "服务器A", "IP": "x.x.x.x" },
  { "name": "服务器B", "IP": "x.x.x.x" }
]
```
现在在其中新增一条你的记录：

```diff
[
  { "name": "服务器A", "IP": "x.x.x.x" },
+  { "name": "我的服务器", "IP": "114.514.19.180" },
  { "name": "服务器B", "IP": "x.x.x.x" }
]
```

`我的服务器` 处填写简短的服务器描述，IP 填写**服务端所在**主机的**真实 IP 地址**。

查询本机 IP：[外部链接-我的公网IP](https://www.lddgo.net/network/getmyip)

### 保存文件

修改完成后点击 `Commit changes...`，之后会弹出修改描述的提问框。保持默认内容，再次点击弹出窗口中的 `Commit changes` 即可保存。

### 创建申请

接下来切换到 `PR (Pull requests)` 页面。

点击 `New pull request`。

核对你的修改准确无误后，创建 `PR`（Create pull request）。

在新窗口中的 `Add a title` 中写入：

```
[update ip_rules.json]新增服务器
```

在 `Add a description` 中写入：

```
新增服务器
{ "name": "我的服务器", "IP": "114.514.19.180" },
```

### 提交申请

之后，点击 `Create pull request` 创建 PR。

耐心等待申请通过。

请不要评论无关内容，以免被维护者忽略。

## 同步大约需要多久

需要维护者手动同步，时间不固定。大多数情况下同步间隔为 3 天内（依据维护者有无空闲时间而定）。

### 成功标志

当你的分支请求界面中的 `Open` 变为 `Merged` 时，即表示同步完成。

## 下一步/等待期间

在等待期间，先让我们完成插件的配置了解。