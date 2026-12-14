---
url: /clients/v2rayn/
title: v2rayN是什么：订阅分组与常见问题
h1: v2rayN 是什么？支持的平台与内核、订阅分组更新与三类常见故障
description: v2rayN 是 2dust 在 GitHub 维护的开源桌面代理客户端，许可证为 GPL-3.0。本页按仓库 README 与 wiki 整理它支持的平台和内核，解释订阅分组与更新的概念，并给出系统代理未生效、内核未找到、订阅解析失败的排查思路。
keyword: v2rayN
secondary: [v2rayN订阅, v2rayN内核, v2rayNG]
section: 客户端与订阅
kind: topic
parent: /clients/
tags: [v2rayn]
plan: 18
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/, /subscription/, /articles/tun-vs-system-proxy/, /clients/clash/, /knowledge/proxy/]
sources:
  - label: 2dust/v2rayN 仓库与 README（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN
  - label: v2rayN Wiki·订阅功能说明（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN/wiki/Description-of-subscription
  - label: v2rayN Wiki·支持的内核列表（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN/wiki/List-of-supported-cores
  - label: v2rayN Wiki·发布文件说明（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN/wiki/Release-files-introduction
  - label: v2rayN Wiki·常见问题（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN/wiki/Faq
  - label: 2dust/v2rayNG 仓库（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayNG
faq:
  - q: v2rayN 只能在 Windows 上用吗？
    a: 不是。据 2026-12-12 核对的仓库 README，v2rayN 提供 Windows、Linux、macOS 三个平台的版本。Android 用的是同一作者的另一个项目 v2rayNG，仓库没有提供 iOS 版本。
    group: 客户端及订阅知识
  - q: v2rayN 提示找不到内核文件怎么办？
    a: 先确认下载的是哪种发布包。按项目 wiki 的说明，部分发布包只附带 Xray、sing-box、mihomo 等常用内核，其余内核要从对应项目的原始仓库单独获取，放进程序的 bin 目录；也要检查杀毒软件是否隔离了内核文件。
    group: 客户端及订阅知识
---

v2rayN 是开发者 2dust 在 GitHub 上维护的开源桌面代理客户端，许可证为 GPL-3.0，提供 Windows、Linux、macOS 版本，可以调用 Xray、sing-box、mihomo 等多种内核。它本身是图形界面，真正转发流量的是内核。新手最常卡住的是订阅、系统代理和内核文件这三个环节，本页沿着这三条线讲清楚。

## v2rayN 是什么：仓库里能核对的事实

下表只记录 2026-12-12 在仓库 README 与 wiki 上能核对的内容，不记录版本号，功能变化以仓库为准：

| 项目 | 核对结果 |
| --- | --- |
| 原始仓库 | github.com/2dust/v2rayN，个人账号维护，未归档 |
| 许可证 | GPL-3.0 |
| 平台 | Windows（x64、x86、arm64）、Linux（x64、arm64 等多种架构）、macOS（Intel 与 Apple 芯片） |
| 内核 | 以 Xray、sing-box 为主；wiki 的支持列表还包括 v2fly、mihomo、hysteria2、naiveproxy、tuic 等 |
| 移动端 | 另一个项目 2dust/v2rayNG，面向 Android，同为 GPL-3.0 |
| 获取方式 | 仓库 Releases；README 说明发布文件带 GPG 签名，并给出公钥指纹供校验 |

名字里的“v2ray”是历史原因，如今它并不绑定某一个内核。按 wiki 的发布文件说明，发布文件分两类：解压即用的便携压缩包，以及安装到系统标准目录的安装包；有的发布包附带常用内核，有的不含全部内核，需要另行获取。

## 界面、内核和配置是怎样串起来的

可以把 v2rayN 的工作过程想成四步：你在界面里选中一个节点；v2rayN 根据节点类型，为对应内核生成一份配置；它启动内核进程，内核在本机监听一个代理端口；最后 v2rayN 按你的选择修改系统代理，让浏览器等程序把请求交给这个端口。

这条链路上任何一环断开，表现都可能只是一句“连不上”。所以排错要沿着链路走：界面有没有成功生成配置，内核有没有启动，端口有没有被占用，系统代理有没有指向正确的端口。不同节点类型可能需要不同的内核，某些协议只有特定内核支持，这时缺少内核就会直接报错。

## 订阅分组与更新是什么意思

在 v2rayN 里，每添加一条订阅链接，就相当于建了一个“订阅分组”。更新订阅时，客户端重新下载这条链接的内容，用新节点替换该分组下的旧节点，其他分组不受影响。同时用两家服务时，分组能让节点各归各位，不会混成一锅。

订阅的内容格式很关键。按 v2rayN wiki 的订阅说明，它读取的是标准分享链接，例如 vmess:// 后面跟一段 Base64 编码的配置、vless:// 开头的 URI 等，协议覆盖 VMess、Shadowsocks、VLESS、Trojan、Hysteria2、TUIC、WireGuard 等；另有一种 v2rayn:// 开头的内部格式，主要用于备份。分组还可以用正则表达式按名称筛选节点。

wiki 的这一页没有写明能否直接解析 Clash YAML 或 sing-box JSON 格式的订阅。据品牌资料（2026-12-09），本站收录的品牌在客户端一栏写的是“支持导入 Clash、小火箭等兼容客户端”，没有单独点名 v2rayN；[梯子云](/providers/tiziyun/)写明订阅链接可用于 Clash、Clash Verge、Shadowrocket、sing-box 等。打算用 v2rayN 的读者，向客服索取订阅时最好直接问清是否提供通用分享链接格式。几种订阅格式的区别见[第三方订阅链接](/subscription/)。

> **猪猪提示**：订阅分组不是越多越好。分组多了，更新时间变长、节点列表变乱，只留真正在用的那几条即可，停用的服务记得把订阅一并删除。

## 三类常见故障的排查思路

以下是根据仓库 wiki 整理的思路，作者没有在设备上安装运行 v2rayN，选项名称以界面为准。

### 系统代理没有生效

- 先看界面上的系统代理选项是否处于“自动配置”一类的状态。
- 项目 wiki 的常见问题提到：Windows 下自动配置系统代理支持 HTTP 与 SOCKS4，不支持 SOCKS5；macOS 下通过脚本设置，失败时要查看 guiLogs 目录里的日志。
- 另一个代理软件也在修改系统代理时，两者会互相覆盖，同一时间只留一个。
- 命令行工具、部分游戏本来就不读系统代理，这不是 v2rayN 的故障，需要改用 TUN 或单独设置，原理见 [TUN 模式与系统代理的区别](/articles/tun-vs-system-proxy/)。
- wiki 还提醒，关机或退出时系统代理通常会被关闭，但不保证每次都能；退出后上不了网，就到系统网络设置里手动关掉代理。

### 内核未找到或启动失败

- 确认下载的发布包是否附带了当前节点需要的内核；缺少的内核按 wiki 说明单独获取，放进程序的 bin 目录。
- 内核文件只从对应项目的原始仓库获取，例如 Xray 内核来自 XTLS/Xray-core。
- 检查杀毒软件是否隔离了内核文件；程序放在含空格或非英文字符的路径下，也是 wiki 常见问题里单独列出的情况。
- 能找到内核却启动失败，wiki 提到的常见原因是配置错误、内核已不支持某项配置，或本地端口被虚拟机等程序占用；把日志级别调到 Debug 再看报错。

### 订阅解析失败或更新后没有节点

- 在自己的电脑上用浏览器打开订阅链接，看返回的是一段 Base64 文本、一份 YAML，还是错误页。返回网页或报错，通常说明链接失效或套餐到期。
- 返回的是 YAML，说明这是 Clash 专用格式，向服务方索取通用格式的链接。
- 更新订阅本身也需要联网。订阅地址在当前网络下直连不通时，检查更新是否经过代理，相关选项以界面为准。

## 常见误区

**v2rayN 就是 V2Ray。** 不是。v2rayN 是界面，V2Ray（v2fly）只是它能调用的内核之一，日常更多搭配 Xray 或 sing-box。

**下载“中文版”“绿色版”更省事。** 原始发布渠道只有仓库 Releases，并且有 GPG 签名可以校验；网盘和二次打包的文件无法确认是否被改动过。

**节点连不上就换客户端。** 换客户端解决不了套餐到期、订阅失效或线路故障。先按上面的链路定位问题，再决定是否需要换工具。

## 凯文的整理

v2rayN 是一个支持多内核的桌面客户端：界面负责订阅分组、生成配置和设置系统代理，内核负责转发流量。遇到问题，按“订阅格式 → 内核文件 → 端口与系统代理”的顺序排查，大多能定位到具体环节。以上事实来自 2dust/v2rayN 仓库 README 与 wiki（核对日期 2026-12-12），操作细节以界面为准。请遵守所在地法律法规及相关服务条款。
