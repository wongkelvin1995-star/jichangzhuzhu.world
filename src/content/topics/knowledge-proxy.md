---
url: /knowledge/proxy/
title: 代理协议入门：从 SOCKS5 到 Hysteria2
h1: 代理协议有哪些？Shadowsocks、VMess、VLESS、Trojan 与 Hysteria2 对照
description: 代理协议决定客户端与节点之间怎样封装、认证和加密流量。本页先讲 HTTP、SOCKS5 代理与加密代理协议的区别，再用对照表梳理 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 的传输层、特点与常见内核支持，并解释协议为什么不等于速度。
keyword: 代理协议
secondary: [Shadowsocks, VMess, VLESS, Trojan, Hysteria2]
section: 网络知识百科
kind: topic
parent: /knowledge/
tags: [internet, nodes]
plan: 4
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/knowledge/internet/, /clients/, /clients/clash/, /clients/v2rayn/, /knowledge/network-quality/]
sources:
  - label: RFC 1928 SOCKS Protocol Version 5（IETF，核对日期 2026-12-12）
    url: https://www.rfc-editor.org/rfc/rfc1928.html
  - label: What is Shadowsocks?（shadowsocks.org 官方文档，核对日期 2026-12-12）
    url: https://shadowsocks.org/doc/what-is-shadowsocks.html
  - label: AEAD ciphers（shadowsocks.org 官方文档，核对日期 2026-12-12）
    url: https://shadowsocks.org/doc/aead.html
  - label: VMess Protocol 开发者文档（V2Fly 官方文档 v2fly.org，核对日期 2026-12-12）
    url: https://www.v2fly.org/en_US/developer/protocols/vmess.html
  - label: VLESS 入站配置说明（Project X 官方文档 xtls.github.io，核对日期 2026-12-12）
    url: https://xtls.github.io/en/config/inbounds/vless.html
  - label: The Trojan Protocol（trojan-gfw 官方文档，核对日期 2026-12-12）
    url: https://trojan-gfw.github.io/trojan/protocol
  - label: Hysteria 2 Protocol Specification（hysteria.network 官方文档，核对日期 2026-12-12）
    url: https://v2.hysteria.network/docs/developers/Protocol/
  - label: TUIC 协议规范仓库 tuic-protocol/tuic（GitHub，核对日期 2026-12-12）
    url: https://github.com/tuic-protocol/tuic
  - label: RFC 9000 QUIC A UDP-Based Multiplexed and Secure Transport（IETF，核对日期 2026-12-12）
    url: https://www.rfc-editor.org/rfc/rfc9000.html
  - label: sing-box 文档 Outbound 类型列表（SagerNet，核对日期 2026-12-12）
    url: https://sing-box.sagernet.org/configuration/outbound/
  - label: mihomo 文档 Proxies 协议配置（MetaCubeX，核对日期 2026-12-12）
    url: https://wiki.metacubex.one/en/config/proxies/
  - label: v2rayN 项目仓库 2dust/v2rayN（GitHub，核对日期 2026-12-12）
    url: https://github.com/2dust/v2rayN
faq:
  - q: 导入订阅时客户端提示“不支持该节点类型”，通常是什么原因？
    a: 多半是客户端内置的内核不认识这种协议，或者不认识节点里的某个新参数，较旧的内核版本最常遇到。可以先查清客户端用的是哪个内核、版本是否过旧，再问服务方有没有提供适配该客户端的订阅格式，不要为此去下载来源不明的修改版。
    group: 网络基础知识
---

代理协议是客户端和代理服务器之间约定好的“说话方式”：数据怎样打包、身份怎样认证、内容要不要加密、走 TCP 还是 UDP。机场订阅里的每个节点都会标明一种协议，客户端必须支持它才能连得上。本页先分清 HTTP、SOCKS5 这类通用代理和 Shadowsocks、VLESS 等加密代理协议，再用一张表对照常见协议家族，最后讲清“协议不等于速度”这个最常见的误会。

## 通用代理：HTTP 代理与 SOCKS5

**HTTP 代理**是最早普及的代理形式。HTTP 标准（RFC 9110）里，客户端可以把请求直接交给代理；访问 HTTPS 网站时，则先用 CONNECT 方法请代理建立一条到目标网站的隧道，之后代理只负责来回搬运已经加密的数据。

**SOCKS5**（RFC 1928）位置更靠下，介于应用和传输层之间：它不关心你传的是网页还是游戏数据，支持转发 TCP 连接（CONNECT）和 UDP 数据（UDP ASSOCIATE），并能协商用户名密码等认证方式。但 RFC 1928 本身不提供加密，安全性取决于协商出的认证和封装方式。

这两种协议今天最常见的用途，是**本机内部的那一段**：代理客户端在电脑上开一个 HTTP/SOCKS5 端口，浏览器或系统代理把请求交给这个端口；客户端再用加密代理协议把请求发往远端节点。浏览器走系统代理和客户端接管全部流量有什么区别，可以看[TUN 模式与系统代理](/articles/tun-vs-system-proxy/)。

## 加密代理协议解决了什么问题

通用代理只负责“转交”，跨越公网时内容和特征都可能暴露。加密代理协议在此基础上多做了三件事：

- **加密**：客户端和节点之间的数据被加密，路上的设备看不到内容。
- **认证**：只有持有正确密码或 UUID 的客户端才能使用节点，防止被他人滥用。
- **适配传输**：有的协议跑在 TCP 加 TLS 上，有的跑在基于 UDP 的 QUIC 上，以适应不同的网络环境。

这些协议大多来自开源社区，各自有官方文档或仓库，**协议细节一律以官方文档为准**，本页只做概念层面的整理。

## 常见协议家族对照表

| 协议 | 传输层 | 主要特点 | 常见内核支持 |
| --- | --- | --- | --- |
| Shadowsocks | TCP；UDP 按数据包转发 | 设计上参考 SOCKS5，用预共享密码；官方推荐 AEAD 加密方式，如 chacha20-ietf-poly1305、aes-128-gcm | mihomo、sing-box、Xray-core、v2fly |
| VMess | 基于 TCP，可承载 UDP 请求 | V2Ray 最早的加密协议，用 UUID 认证；官方推荐 AEAD 头部认证，旧的 MD5 认证方式要求客户端与服务器时间相差不超过 30 秒，已弃用 | v2fly、Xray-core、mihomo、sing-box |
| VLESS | TCP，可承载 UDP | 轻量、无状态；协议本身不负责加密，官方文档要求搭配外层传输安全（如 TLS），访问私有地址等例外情况除外 | Xray-core、v2fly、mihomo、sing-box |
| Trojan | TCP + TLS，支持 UDP 转发 | 所有流量包在 TLS 里；认证失败的请求会交给预设的网页服务处理，对外表现得像普通网站 | mihomo、sing-box、Xray-core、v2fly |
| Hysteria2 | QUIC（基于 UDP） | 规范要求运行在标准 QUIC 上，以 HTTP/3 请求完成认证；客户端可以告知期望的接收速率 | mihomo、sing-box、官方实现 |
| TUIC | QUIC（基于 UDP） | 主打 0-RTT 转发 TCP 与 UDP；仓库只提供协议规范，客户端和服务端由第三方实现 | mihomo、sing-box |

表格说明：内核支持一栏依据 2026-12-12 查阅的 mihomo、sing-box、Xray-core（Project X）、v2fly 官方文档中的协议列表整理，只列本站核对到的项目；各内核版本更新频繁，是否支持某个参数以官方文档为准。

### 怎样读这张表

- **TCP 系和 QUIC 系是两条路线。** Shadowsocks、VMess、VLESS、Trojan 主要跑在 TCP 上；Hysteria2 和 TUIC 跑在 QUIC 上，而 QUIC（RFC 9000）本身基于 UDP、自带加密和多路复用。
- **“协议本身不加密”不等于“不安全”。** VLESS 把加密交给外层的 TLS 等机制，这是分工设计；但如果配置时漏掉了外层加密，数据就是明文传输。
- **同一个协议，不同内核的实现细节可能不同。** 节点能否在某个客户端里使用，取决于该客户端的内核是否支持该协议以及节点用到的具体参数。

## 协议不等于速度：最常见的误区

很多人看到某个协议“更新”“更先进”，就以为换了协议网速会变快。实际上，一个节点快不快主要取决于：

1. **线路**：跨境段走的是普通公网还是专线，晚高峰是否拥堵，见[IPLC / IEPL 专线](/network/dedicated-lines/)。
2. **服务器与负载**：节点带宽多大、同时有多少人在用。
3. **你自己的网络**：本地宽带、Wi-Fi 信号、运营商到境外的出口情况。

协议影响的是握手次数、加密计算量和对丢包的适应方式。比如基于 QUIC 的协议在丢包较多的网络里可能表现不同；但如果所在网络对 UDP 流量不友好，QUIC 系协议反而可能不稳定。换句话说，协议是“车型”，线路才是“路况”。

另外几个相关误区：

- **“加密越复杂越安全。”** 实际安全性更多取决于实现质量、证书与密码的配置，以及服务商本身是否可靠。
- **“看协议就能判断机场好坏。”** 协议只说明客户端需要支持什么。举例来说，据品牌资料（2026-12-09），[飞猫云](/providers/feimaoyun/)列出的协议是 Shadowsocks 和 VLESS，[无忧连接](/providers/wuyou/)列出的是 VLESS、Trojan 和 Hysteria2；这些信息帮你确认客户端兼容性，但不构成任何速度或稳定性承诺。
- **“延迟数字能比较协议优劣。”** 客户端显示的延迟受节点位置和测试方式影响更大，不同协议的节点很难直接比较，指标含义见[延迟、丢包与抖动](/knowledge/network-quality/)。

## 客户端、内核与协议怎么对应

我们平时点开的图形界面叫**客户端**，真正处理协议的是它内置的**内核**。常见内核有 mihomo（Clash 系客户端常用）、sing-box、Xray-core 和 v2fly。同一个客户端换用不同内核，支持的协议就可能不同。

- 目前常见的 Clash 系客户端多以 mihomo 为内核，概念与常见问题见[Clash客户端知识](/clients/clash/)。
- [v2rayN](/clients/v2rayn/)的项目说明写明支持 Windows、Linux、macOS，可搭配 Xray、sing-box 等内核使用。
- 不同平台还有更多选择，整体分类见[代理客户端知识](/clients/)。

节点分享链接通常以协议名开头，例如 `ss://`、`vless://`、`trojan://`，客户端据此识别协议类型。分享或截图时注意遮挡其中的密码、UUID 和订阅 token。

## 风险与合规提示

请遵守所在地法律法规及相关服务条款。本页只介绍协议的公开设计，不涉及任何规避检测的配置方法。

使用层面的几点提醒：内核和客户端只从项目官方仓库或应用商店获取，不使用来源不明的“破解版”“汉化增强版”；自建节点时，务必确认加密和认证配置完整，尤其是依赖外层 TLS 的协议；节点链接、UUID 和密码都属于敏感信息，不要公开发布。

> **猪猪提示**：遇到“协议不支持”的提示，先查客户端的内核版本，而不是急着换客户端。很多时候更新到官方最新版就能解决。

## 凯文的整理

代理协议可以分成两层来看：HTTP 和 SOCKS5 负责本机内部的“交接”，Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 负责跨越公网的“加密运输”。前四个主要跑在 TCP 上，后两个跑在 QUIC 上。选择协议时，关键是确认自己的客户端内核支持它；至于快不快、稳不稳，主要看线路和服务器，而不是协议名字。协议细节变化较快，本页内容以 2026-12-12 查阅的官方文档为准，后续如有变化以官方为准。
