---
title: SensitiveWordFilter(SWF)
---

SWF 敏感词过滤插件（SensitiveWordFilter） 

### 概述
一个从 SensitiveWordFilter 分支 的 RW-HPS 实验性敏感词 插件，支持屏蔽及惩戒系统。且增添了一些方便服主使用的功能。

作者：[`moeluoyu,Dongdong365`]（信息取自插件内 `plugin.json`，采集时间：2026‑08‑18）

**自动过滤聊天消息和玩家名称中的敏感词/政治词汇**，降低言语冲突风险，同时帮助玩家避免因一时冲动而说出不当/不良言论，减少误会与冲突的发生。

理论兼容 **RW‑HPS 本体及其各类下游衍生分支**。

插件基于`Bukkit`项目 [SensitiveWordFilter](https://github.com/MoeLuoYu/SensitiveWordFilter) 修改二次开发。

### 功能
 - 敏感词过滤：实时检测并处理玩家聊天内容及名称中的敏感词。
 - 专有名词保护：支持白名单机制，避免正常词汇被误过滤。也支持调整违禁词库。
 - 双过滤模式：(实测无法使用)
 - 豁免机制：可设置房主/管理员免检（exemptAdmins: true），也支持指定玩家豁免名单。
 - 累进惩罚系统：根据违规次数自动触发警告、禁言、踢出或封禁，支持自定义时长和提示信息。
 - 数据持久化：违规/封禁记录自动保存，支持手动查询和清理。
 - 附带plugins文件夹插件指令及配置速查
 - ⭐有配备详细的描述文件

### 项目链接
:::tip
Github：https://github.com/Dongdong365/SensitiveWordFilter-plugin
:::

### 补充说明
> Rukkit 核心兼容情况：仓库维护者提及存在 Rukkit 适配版本，但缺少充分实测，因此暂未对外发布；相关适配仍在推进中。