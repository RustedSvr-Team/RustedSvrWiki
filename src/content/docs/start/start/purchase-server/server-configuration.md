---
title: 服务器配置要求
sidebar:
    order: 2
---

搭建 RTS 服务器对服务器的 CPU 性能、内存大小、硬盘 I/O 速度和网络质量要求不高。

:::danger
本段内容摘自 [RW-HPS 非官方备份仓库 - README-CN.md](https://github.com/RW-HPS/RW-HPS/blob/master/README-CN.md?plain=1)，仅作存档用途，为不便访问 GitHub 的服主提供参考。

如涉及许可证问题需要整改或下架，请联系 `dongserver@126.com`，请勿直接举报，非常感谢！
:::

## 运行配置

#### 不支持使用的系统 :

+ Windows ARM
+ Windows LoongArch (龙芯)

**如果在 Windows 无法运行, 试试 Linux 可能有奇效**

#### 标准

| 配置 		  | CPU                     | 内存 	  | 系统 			 | 硬盘大小 	    | Java    |
|:-------|:------------------------|:------|:-------|:----------|:--------|
| 推荐配置 	    | AMD 3990X | 4G | Linux      | 1G SSD | Java 21 (Azul JDK)      |
| 最低配置 	        | E5-2695 V2 (4C +)  | 1G  | Linux      | 512M SSD | Java 21 (Azul JDK)      |
| 测试环境 	        | i7-13700HX          | 32G  | Windows      | 2T SSD | Java 21 (Azul JDK)    |