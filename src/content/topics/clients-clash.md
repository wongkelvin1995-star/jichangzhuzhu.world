---
url: /clients/clash/
title: Clash节点是什么：配置结构与订阅导入
h1: Clash 节点到底指什么？生态现状、配置文件结构与订阅导入思路
description: Clash节点指 Clash 配置文件 proxies 列表里的一条代理服务器记录。本页梳理原版停更后 mihomo、Clash Verge Rev 等项目的维护状态，讲清 proxies、proxy-groups、rules 三块的作用，并给出订阅导入的概念步骤与常见问题。
keyword: Clash节点
secondary: [Clash客户端, mihomo, Clash Verge Rev, Clash配置]
section: 客户端与订阅
kind: topic
parent: /clients/
tags: [clash]
plan: 17
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/, /subscription/, /articles/rule-based-routing/, /articles/tun-vs-system-proxy/, /knowledge/proxy/]
sources:
  - label: MetaCubeX/mihomo 仓库（GitHub，核对日期 2026-12-12）
    url: https://github.com/MetaCubeX/mihomo
  - label: mihomo 官方文档·代理组 proxy-groups（MetaCubeX，核对日期 2026-12-12）
    url: https://wiki.metacubex.one/config/proxy-groups/
  - label: mihomo 官方文档·代理集合 proxy-providers（MetaCubeX，核对日期 2026-12-12）
    url: https://wiki.metacubex.one/config/proxy-providers/
  - label: clash-verge-rev/clash-verge-rev 仓库与 README（GitHub，核对日期 2026-12-12）
    url: https://github.com/clash-verge-rev/clash-verge-rev
  - label: zzzgydi/clash-verge 仓库，已归档（GitHub，核对日期 2026-12-12）
    url: https://github.com/zzzgydi/clash-verge
  - label: Clash Verge Rev 文档·Windows 常见问题（项目文档站，核对日期 2026-12-12）
    url: https://www.clashverge.dev/faq/windows.html
faq:
  - q: Clash 原版已经停更，现在还能用 Clash 格式的配置吗？
    a: 可以。原版仓库虽然已无法访问，但 mihomo 内核沿用并扩展了这套 YAML 结构，Clash Verge Rev、FlClash 等界面都以它为内核。旧配置大多能直接读取，个别新字段只有 mihomo 认识，以官方文档为准。
    group: 客户端及订阅知识
  - q: Clash 订阅导入后为什么只有节点，没有分流规则？
    a: 订阅里装什么由服务方决定。有的链接只下发 proxies，或者只是一串分享链接，没有附带代理组和规则，客户端只能套用默认模板或全局模式。可以向品牌确认是否提供带规则的 Clash 格式订阅。
    group: 客户端及订阅知识
---

“Clash 节点”指的是 Clash 配置文件里 proxies 列表中的一条代理服务器记录，包含名称、协议类型、服务器地址、端口和认证信息。它不是一种协议，也不是某家服务的专属线路，而是“用 Clash 格式写出来的节点”。Clash 原版内核如今已无法访问，继续使用这套格式的主要是 mihomo 内核和 Clash Verge Rev 等图形客户端。

## Clash 生态现在是什么状态

“Clash”这个名字现在更像一个生态的统称：最初的内核和几款知名界面已经停止维护，配置格式却被后来的项目继承了下来。下表是 2026-12-12 通过 GitHub 核对的仓库状态：

| 项目 | 仓库 | 核对状态 | 说明 |
| --- | --- | --- | --- |
| Clash 原版内核 | Dreamacro/clash | 返回 404 | 仓库已无法访问 |
| Clash for Windows | Fndroid/clash_for_windows_pkg | 返回 404 | 仓库已无法访问 |
| Clash Verge（原版） | zzzgydi/clash-verge | 已归档 | 只读，不再接受更新 |
| mihomo | MetaCubeX/mihomo | 未归档，近期仍有提交 | GPL-3.0，曾用名 Clash.Meta |
| Clash Verge Rev | clash-verge-rev/clash-verge-rev | 未归档，近期仍有提交 | GPL-3.0，基于 Tauri，内置 mihomo |

另外，Clash Party（mihomo-party-org/clash-party）与 FlClash（concord-net/FlClash）同样以 mihomo 为内核，许可证都是 GPL-3.0，核对时也未归档。

有两点需要提醒。第一，打开 mihomo 仓库时，默认分支的简介与代理软件无关，源代码和 LICENSE 文件在 Meta 等分支上，不要因此以为找错了仓库。第二，原版仓库返回 404 之后，网上流传的“Clash for Windows 最新版”“汉化版”都无法追溯到原始发布者，本站不提供也不推荐任何替代下载。

## “Clash 节点”到底指什么

在配置文件里，一个节点就是 proxies 下的一项，通常包括：

- **name**：显示名称，比如“香港 01”。名字由服务方自行起，不代表出口一定在该地区，更不代表 IP 类型。
- **type**：协议类型，例如 ss（Shadowsocks）、vmess、vless、trojan、hysteria2。
- **server / port**：服务器地址和端口。
- **认证字段**：密码、UUID、加密方式等，因协议而异。

所以“Clash 节点”与“Shadowsocks 节点”“VLESS 节点”并不矛盾：前者说的是写法，后者说的是协议。据品牌资料（2026-12-09），[灵动云](/providers/lingdongyun/)登记的协议是 Shadowsocks，[暮光加速](/providers/muguang/)登记的是 VLESS，两家都写明“可导入 Clash：支持”——协议不同，同样可以写成 Clash 节点。本站收录的 34 家品牌在这一项上全部写的是“支持”。各协议本身的区别，可以看[代理协议入门](/knowledge/proxy/)。

> **猪猪提示**：节点数量多不等于好用。一份订阅里有几十个节点，适合你所在网络、你常用时段的可能只有几个，判断要看线路表现，不看列表长度。

## 配置文件的三块骨架：proxies、proxy-groups、rules

一份 Clash 格式的配置可以写得很长，但核心只有三块：

1. **proxies（节点）**：列出所有可用的代理服务器。
2. **proxy-groups（代理组）**：把节点装进“组”里，决定怎么选。mihomo 文档列出的类型有手动选择 select、自动选择 url-test、自动回退 fallback、负载均衡 load-balance、链式代理 relay。
3. **rules（规则）**：从上往下逐条匹配，命中哪条就交给哪个组或直连，最后一条 MATCH 兜底。

下面是一个去敏的极简示例，服务器和密码都是占位符，不能直接使用：

```yaml
mixed-port: 7890
mode: rule

proxies:
  - name: "示例-香港-01"
    type: ss
    server: example.com
    port: 443
    cipher: aes-128-gcm
    password: "****"

proxy-groups:
  - name: "手动选择"
    type: select
    proxies:
      - "示例-香港-01"
      - DIRECT

rules:
  - DOMAIN-SUFFIX,example.org,手动选择
  - GEOIP,CN,DIRECT
  - MATCH,手动选择
```

这份示例的意思是：访问 example.org 及其子域名时走“手动选择”组；目标 IP 属于中国大陆的直连；其余流量都交给“手动选择”。规则的顺序决定结果，如果把 MATCH 放在最前面，后面的规则就永远不会生效。规则写法的更多思路见[规则分流](/articles/rule-based-routing/)。

订阅还可以通过 proxy-providers（代理集合）引用，客户端按设定的间隔重新下载节点，代理组再用 use 字段把它引入：

```yaml
proxy-providers:
  my-sub:
    type: http
    url: "https://example.com/sub?token=****"
    interval: 86400
```

这种写法把“节点”和“规则”拆开：节点随订阅自动更新，规则留在自己手里，适合想长期维护一份个人配置的人。

## 订阅导入的概念流程（以客户端界面为准）

作者没有在设备上安装运行这些客户端，下面是概念步骤，按钮名称以你使用的客户端为准：

1. **拿到 Clash 格式的订阅链接。** 据品牌资料（2026-12-09），本站收录的 34 家品牌都需要通过客服获取订阅或开通第三方客户端使用，细节见[第三方订阅链接](/subscription/)。
2. **在“订阅”或“配置”页新建一项**，粘贴形如 `https://example.com/sub?token=****` 的链接并保存，客户端会把内容下载成本地配置文件。
3. **把这份配置设为当前使用**，再到代理组里选择节点。
4. **选择接管方式**：系统代理或 TUN（虚拟网卡）。Clash Verge Rev 的 README 同时列出了这两种模式，差别见 [TUN 模式与系统代理的区别](/articles/tun-vs-system-proxy/)。
5. **设置自动更新间隔**，避免服务方调整节点后列表过期。

如果服务方给的是 Base64 编码的分享链接列表，Clash 系客户端可能无法直接识别。更稳妥的做法是向品牌确认有没有 Clash 格式的链接，而不是把订阅交给来路不明的在线转换服务。

## 常见问题与误区

**导入时报解析错误。** 常见原因有三个：链接返回的不是 YAML（比如是分享链接列表或一个网页）；链接已失效或套餐已到期；复制时首尾多了空格或换行。

**节点全部超时。** 先确认套餐是否到期、流量是否用完，再看本地网络是否正常；部分协议对系统时间敏感，电脑时间偏差过大也可能导致连接失败。

**能连上，但某些网站不走代理。** 多半是规则顺序或兜底规则的问题，检查这个域名先命中了哪一条规则。

**退出客户端后上不了网。** Clash Verge Rev 的 Windows 常见问题提到，退出后系统代理可能仍处于开启状态，需要到 Windows 网络设置里手动关闭代理。

**“Clash 节点”是一种更快的节点。** 不是。它只是一种写法，速度取决于线路本身，与配置写成哪种格式无关。

## 凯文的整理

Clash 节点 = 用 Clash YAML 写出来的一条代理服务器记录；配置文件的骨架是 proxies、proxy-groups、rules 三块。2026-12-12 核对时，Clash 原版与 Clash for Windows 的仓库已无法访问，Clash Verge 原版已归档，仍在维护的是 mihomo 与 Clash Verge Rev 等项目。下载只认原始仓库的 Releases，订阅只从品牌处获取，规则先理解匹配顺序再动手改。请遵守所在地法律法规及相关服务条款。
