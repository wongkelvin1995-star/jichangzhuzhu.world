---
url: /clients/
title: 代理客户端怎么选：内核、界面与平台
h1: 代理客户端入门：内核与图形界面的区别、各平台常见客户端与选择思路
description: 代理客户端由内核和图形界面两层组成。本页讲清 mihomo、Xray-core、sing-box 三个主流内核的分工，按 Windows、macOS、Android、iOS 整理常见客户端与原始获取渠道，并给出按设备和需求挑选的思路。
keyword: 代理客户端
secondary: [客户端内核, mihomo, sing-box, Xray-core]
section: 客户端与订阅
kind: hub
parent: /knowledge/
tags: [clash, v2rayn, shadowrocket]
plan: 21
published: 2026-12-12
updated: 2026-12-13
dataBlock: provider-clients
related: [/clients/clash/, /clients/v2rayn/, /clients/shadowrocket/, /subscription/, /knowledge/proxy/]
sources:
  - label: MetaCubeX/mihomo 仓库与 Meta 分支 LICENSE（GitHub，核对日期 2026-12-12）
    url: https://github.com/MetaCubeX/mihomo
  - label: XTLS/Xray-core 仓库（GitHub，核对日期 2026-12-12）
    url: https://github.com/XTLS/Xray-core
  - label: SagerNet/sing-box 仓库（GitHub，核对日期 2026-12-12）
    url: https://github.com/SagerNet/sing-box
  - label: sing-box 官方文档·配置结构（SagerNet，核对日期 2026-12-12）
    url: https://sing-box.sagernet.org/configuration/
faq:
  - q: 代理客户端里的“内核”和“客户端”是一回事吗？
    a: 不是一回事。内核是在后台真正解析协议、转发流量的程序，平时说的客户端多指套在外面的图形界面，负责导入订阅、切换节点和开关代理。一个界面可能支持多种内核，排错时先分清是界面设置还是内核报错。
    group: 客户端及订阅知识
---

代理客户端是把订阅里的节点信息变成可用连接的软件，大多由两层组成：底层的“内核”负责解析协议、加密传输，并按规则决定每条连接走代理还是直连；上层的“图形界面”负责导入订阅、显示节点、开关系统代理或 TUN。挑客户端时，先看设备平台，再看它用哪个内核、能读哪种订阅格式，最后才是界面顺不顺手。

## 内核和图形界面各管什么

内核通常是一个没有窗口的程序。它读取一份配置文件，在本机开一个代理端口（例如同时接受 HTTP 与 SOCKS 的混合端口），收到连接后按规则转发给节点或直接放行。协议支不支持、规则怎么匹配、DNS 怎么解析，都由内核决定。

图形界面做的是“翻译”工作：把订阅链接下载成配置文件，把节点画成可点击的列表，把“开启系统代理”这样的按钮变成对操作系统设置的修改。同一个内核可以被不同的界面使用，一个界面也可能同时支持几种内核。

所以“换了个客户端”不一定意味着换了内核。排错时先分清两层：订阅没更新、系统代理没打开，多半是界面层的问题；配置解析失败、协议不支持，多半出在内核层。

## 三个主流内核：mihomo、Xray-core、sing-box

下表按 2026-12-12 在 GitHub 上核对的仓库信息整理，本页不记录版本号，功能与许可证变化以各仓库为准。

| 内核 | 原始仓库 | 配置格式 | 常见搭配的界面 |
| --- | --- | --- | --- |
| mihomo | MetaCubeX/mihomo（GPL-3.0，见 Meta 分支 LICENSE） | YAML，沿用 Clash 配置结构 | Clash Verge Rev、Clash Party、FlClash |
| Xray-core | XTLS/Xray-core（MPL-2.0） | JSON | v2rayN、v2rayNG |
| sing-box | SagerNet/sing-box（以仓库 LICENSE 文件为准） | JSON | v2rayN（可选内核）、Hiddify 等 |

mihomo 曾用名 Clash.Meta。Clash 原版内核的仓库 Dreamacro/clash 在核对当天已返回 404，mihomo 成了仍在维护、兼容 Clash 配置的主要内核。Xray-core 与 sing-box 各有一套 JSON 配置，写法与 Clash 的 YAML 互不通用，这也是同一家服务可能要为不同客户端准备不同格式订阅的原因。

## 各平台常见的客户端与原始渠道

| 平台 | 常见客户端 | 原始获取渠道 |
| --- | --- | --- |
| Windows、macOS、Linux | Clash Verge Rev、Clash Party、FlClash、v2rayN | 各项目 GitHub 仓库的 Releases |
| Android | v2rayNG、FlClash、Hiddify | 各项目 GitHub 仓库的 Releases |
| iPhone、iPad | Shadowrocket、Stash、Quantumult X、Loon、Surge | App Store 商品页（付费或含内购，以商品页为准） |

以上 GitHub 项目在 2026-12-12 核对时均未归档。本站不提供任何安装包下载，也不收录网盘、“中文官网”或二次打包的版本，这些渠道无法确认文件是否被改动过。

通用客户端之外，机场客户端（也就是品牌自己的官方客户端）也是一条路。据品牌资料（2026-12-09），本站收录的 34 家品牌都把“官方客户端，账号登录即可连接”写作默认使用方式，同时都写明支持导入 Clash、小火箭等兼容客户端。各品牌官方客户端覆盖哪些平台，见本页下方的数据表。

## 按设备和需求怎么选

网上常见的“上网工具推荐”多是一份软件清单。本页不给客户端排名次，而是按下面几种需求对号入座：

- **只想登录就能用**：优先用品牌的官方客户端，两者的取舍见[官方客户端和第三方客户端怎么选](/articles/official-vs-third-party-client/)。
- **电脑上想自己管分流规则**：mihomo 系界面最常见，配置结构见 [Clash客户端知识](/clients/clash/)。
- **桌面端节点协议多、想切换内核**：可以了解 [v2rayN](/clients/v2rayn/)。
- **iPhone 或 iPad**：只能从 App Store 获取，常被提到的是 [Shadowrocket（小火箭）](/clients/shadowrocket/)。
- **订阅拿到了却导入失败**：先确认链接格式，见[第三方订阅链接](/subscription/)。
- **浏览器正常，命令行或游戏不走代理**：问题通常出在接管方式，见 [TUN 模式与系统代理的区别](/articles/tun-vs-system-proxy/)。

## 选客户端时的三个误区

**换客户端能提速。** 速度主要取决于节点线路和本地网络，客户端影响的是能否正确解析协议、规则是否合理。同一个节点在两个客户端里显示的延迟不同，往往只是测延迟的方式不同。

**功能越多越好。** 对新手来说，能读懂手上订阅格式、界面清楚的客户端，比功能齐全但配置复杂的更合适。

**网上的“汉化版”“破解版”更方便。** 上面列出的开源客户端本身免费，iOS 应用的原始渠道是 App Store，所谓破解版只会多出来源不明的风险。

## 凯文的整理

代理客户端 = 内核 + 界面。先按设备平台缩小范围，再确认它能读哪种订阅格式，最后才看界面。本页信息来自各项目仓库与 App Store 商品页（核对日期 2026-12-12），作者没有在设备上安装运行这些软件，具体按钮名称与步骤以客户端界面为准。使用任何代理工具，请遵守所在地法律法规及相关服务条款。
