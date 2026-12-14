---
url: /clients/shadowrocket/
title: Shadowrocket小火箭：获取渠道与订阅导入
h1: Shadowrocket（小火箭）是什么？App Store 获取、共享 Apple ID 风险与订阅规则
description: Shadowrocket（小火箭）是 App Store 上的付费 iOS 代理客户端，开发者为 Shadow Launch Technology Limited。本页整理 2026-12-12 核对的上架信息与中国大陆区可获得性，提醒共享 Apple ID 的风险，并讲清订阅导入与规则分流的概念。
keyword: Shadowrocket
secondary: [小火箭, iOS代理客户端, 小火箭订阅]
section: 客户端与订阅
kind: topic
parent: /clients/
tags: [shadowrocket]
plan: 19
published: 2026-12-12
updated: 2026-12-12
dataBlock: none
related: [/clients/, /subscription/, /articles/rule-based-routing/, /articles/official-vs-third-party-client/, /security/fake-websites/]
sources:
  - label: Shadowrocket App Store 商品页，美国区（Apple，核对日期 2026-12-12）
    url: https://apps.apple.com/us/app/shadowrocket/id932747118
  - label: Apple iTunes Lookup 接口，id932747118 中国大陆区查询（Apple，核对日期 2026-12-12）
    url: https://itunes.apple.com/lookup?id=932747118&country=cn
  - label: 安全性和 Apple 账户（Apple 支持，核对日期 2026-12-12）
    url: https://support.apple.com/zh-cn/102614
  - label: 在 Mac 上保护 Apple 账户安全（Apple 支持，核对日期 2026-12-12）
    url: https://support.apple.com/zh-cn/guide/mac-help/mchla676bd3d/mac
faq:
  - q: 中国大陆的 Apple ID 能下载 Shadowrocket 吗？
    a: 2026-12-12 核对时，中国大陆区的商品页无法打开，Apple 查询接口在该区也没有结果，即当时未在中国大陆区上架。上架情况可能变化，以 App Store 实际显示为准；不要为此借用或购买共享 Apple ID。
    group: 客户端及订阅知识
---

Shadowrocket（常被叫作“小火箭”）是 App Store 上的一款付费代理工具，开发者显示为 Shadow Launch Technology Limited，主要用在 iPhone 和 iPad 上，可以导入订阅、按规则分流。2026-12-12 核对时，它在美国区能查到，在中国大陆区查不到；能否下载以 Apple 页面为准，也不要为此使用来路不明的共享 Apple ID。

## Shadowrocket 是什么：App Store 上能核对的信息

Shadowrocket 不是开源项目，没有 GitHub 仓库，本站登记的原始渠道只有 App Store 商品页。以下信息来自 2026-12-12 的商品页与 Apple 查询接口：

| 项目 | 核对结果 |
| --- | --- |
| 名称与编号 | Shadowrocket，App Store id932747118 |
| 开发者 | Shadow Launch Technology Limited |
| 类别与价格 | 工具类，付费应用，价格以商品页为准 |
| 兼容设备 | iPhone、iPad、iPod touch；商品页也列出 Mac、Apple TV、Apple Vision，系统要求以商品页为准 |
| 中国大陆区 | 商品页返回 404，查询接口无结果 |

商品页把它描述为基于规则的代理工具：通过代理服务器转发设备流量，并提供规则配置、流量查看等功能。为什么没有在中国大陆区上架，本站无法核实，也不做猜测；上架状态随时可能变化，以 Apple 页面为准。

正因为它付费且不在中国大陆区上架，网上出现了大量“小火箭免费下载”“小火箭官网”“共享账号”之类的页面，它们都不是原始渠道。

## 为什么不要用共享 Apple ID

所谓共享 Apple ID，是有人把一个已经购买过 Shadowrocket 的境外账号和密码公开或出售，让大家登录下载。风险集中在三点：

- **账号不属于你。** 对方随时可以改密码、调整安全设置，你下载的应用可能无法更新或重新下载。
- **数据可能被同步出去。** 如果误在系统设置里用这个账号登录 iCloud，照片、通讯录、备忘录等可能同步进陌生人的账号；开启“查找”后，账号控制者还可能远程锁定设备。
- **钓鱼与连带风险。** 提供共享账号的页面常常同时引导安装描述文件、填写个人信息，或推销来源不明的订阅。

Apple 支持页面写得很明确：不要与别人共享 Apple 账户，即使是家庭成员也不例外；也不要把密码、验证码等账户安全信息提供给任何人（核对日期 2026-12-12）。如果确实需要使用其他地区的 App Store，应使用本人注册、本人掌控的账号，并遵守 Apple 的服务条款与所在地法律法规。

> **猪猪提示**：看到“免费共享小火箭账号”“小火箭官网下载安装包”这类页面，先想一想：一个只在 App Store 登记发行的付费应用，为什么会冒出别的下载入口？识别仿冒页面的思路见[假机场官网](/security/fake-websites/)。

## 订阅导入的概念步骤（以 App 界面为准）

作者没有在设备上安装运行 Shadowrocket，下面只是概念步骤，不对应任何截图：

1. **获取订阅链接。** 据品牌资料（2026-12-09），本站收录的 34 家品牌都写明支持小火箭（Shadowrocket）等兼容客户端，但订阅链接要通过客服获取或开通，例如[飞V](/providers/flyv/)写明订阅链接不在用户中心直接显示、需联系客服。获取方式与格式区别见[第三方订阅链接](/subscription/)。
2. **在 App 里添加一个订阅类型的条目**，粘贴形如 `https://example.com/sub?token=****` 的链接，保存并更新后，节点会出现在列表里。
3. **选择节点并打开连接开关。** 第一次连接时，iOS 会请求添加一个 VPN 配置，这是系统对此类网络扩展应用的统一要求。
4. **按需设置订阅自动更新**，具体选项以 App 设置为准。

还有一点容易被忽略：iOS 上同一时间通常只有一个 VPN 连接处于活动状态。据品牌资料，有 8 家品牌的 iOS 端通过 Nextin 登录，例如[灵动云](/providers/lingdongyun/)；如果手机上同时装了 Nextin 和 Shadowrocket，两者的连接会互相顶替，用哪个就开哪个。

## 规则与全局路由的概念

导入订阅只解决了“有哪些节点”，“哪些流量走节点”由规则决定。Shadowrocket 的规则思路和 Clash 相通：按域名后缀、关键词、IP 段或地理位置逐条匹配，命中后选择代理、直连或拒绝，最后由一条兜底规则（常见写法是 FINAL）处理剩下的流量。

除了按规则分流，这类 App 一般还提供“全部代理”“全部直连”一类的全局路由选项，名称以 App 内显示为准。日常用规则模式即可；排查问题时，临时切到全部代理，能快速判断是节点不通还是规则没命中。规则的匹配顺序和常见写法，可以看[规则分流](/articles/rule-based-routing/)。

## 常见问题

**订阅更新失败。** 先确认套餐和链接是否有效，再看返回内容是不是 App 能识别的格式。订阅地址在当前网络下直连不通时，更新可能需要先连上一个可用节点。

**显示已连接，但网页打不开。** 换一个节点试试；检查是否误把路由切成了全部直连；再看手机的系统时间是否准确。

**一定要在官方客户端和小火箭之间二选一吗？** 不一定。官方客户端登录即可用，Shadowrocket 适合想自己管规则、或同时管理几份订阅的人，两者的取舍见[官方客户端和第三方客户端怎么选](/articles/official-vs-third-party-client/)。

**换手机要重新购买吗？** App Store 的购买记录跟随 Apple 账户，用同一个本人账户在新设备上可以重新下载。这也是不要用别人的账号购买的原因之一：记录不在你手里。

## 凯文的整理

Shadowrocket 是 App Store 上的付费 iOS 代理工具，开发者为 Shadow Launch Technology Limited；2026-12-12 核对时未在中国大陆区上架，以 Apple 页面为准。获取只认 App Store，账号只用本人的，订阅只从品牌处拿；规则的逻辑与 Clash 相通，先理解匹配顺序再改。请遵守所在地法律法规及相关服务条款。
