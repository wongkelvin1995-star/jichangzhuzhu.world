---
url: /knowledge/
title: 网络知识百科：五个分区与新手阅读路线
h1: 网络知识从哪里读起？本站百科的分区说明与推荐阅读顺序
description: 本站的网络知识百科把常见上网概念分成网络基础、节点与线路、客户端与订阅、AI 工具、网络安全五个分区。本页说明每个分区回答什么问题、对应哪些专题，并给新手一条从概念到排障、再到防骗的阅读路线。
keyword: 网络知识
secondary: [网络知识百科, 上网基础概念, 新手阅读路线]
section: 网络知识百科
kind: hub
tags: [internet]
published: 2026-12-12
updated: 2026-12-13
dataBlock: none
related: [/knowledge/internet/, /network/stable-nodes/, /clients/, /ai/, /security/fake-websites/]
sources:
  - label: RFC 9110 HTTP Semantics（IETF，核对日期 2026-12-12）
    url: https://www.rfc-editor.org/rfc/rfc9110.html
  - label: RFC 1034 Domain Names - Concepts and Facilities（IETF，核对日期 2026-12-12）
    url: https://www.rfc-editor.org/rfc/rfc1034.html
---

本站的网络知识百科把零散的上网概念整理成五个分区：网络基础、节点与线路、客户端与订阅、AI 工具、网络安全。每个分区回答一类问题——从“代理到底在替我做什么”，到“为什么一到晚上就变慢”，再到“怎样分辨仿冒官网”。刚接触这些名词的话，可以先看本页后半部分的阅读路线，按顺序把概念、指标和排障思路串起来。想把这里当作机场知识百科来查也可以：机场、节点、订阅、专线这些常见说法，都能从下面的分区找到对应的解释。

## 网络基础：先把名词和原理弄清楚

这一分区解决“是什么、为什么”。[科学上网知识](/knowledge/internet/)从概念层面解释代理、加密隧道和规则分流怎样配合；[魔法梯子](/knowledge/magic/)把魔法、梯子、机场、节点、订阅这些口语说法逐一对上号；[翻墙出海](/knowledge/overseas/)按跨境电商、远程办公、留学和海外社媒运营几个场景，讲它们对线路和 IP 的不同要求。

再往下是三篇偏技术的专题：[代理协议对照](/knowledge/proxy/)梳理 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等协议家族；[DNS 解析与排障](/knowledge/dns/)讲域名解析过程、加密 DNS 以及客户端里的 fake-ip；[延迟、丢包与抖动](/knowledge/network-quality/)讲四个网络质量指标分别该怎么看。

## 节点与线路：速度和稳定性从哪里来

[稳定节点研究](/network/stable-nodes/)讨论节点稳定性受哪些因素影响，以及阅读测速资料时要注意的口径；[IPLC / IEPL 专线](/network/dedicated-lines/)解释专线和普通中转线路的差别；[原生 IP](/network/ip/)讲 IP 归属地、IP 类型与平台风控之间的关系。读这一组前，最好先看网络质量指标那篇，免得把延迟数字当成网速。

## 客户端与订阅：把节点真正用起来

[代理客户端知识](/clients/)是这一分区的入口，说明客户端与内核的关系；[Clash客户端知识](/clients/clash/)、[v2rayN](/clients/v2rayn/)和[Shadowrocket（小火箭）](/clients/shadowrocket/)分别对应三类常用客户端的概念与常见问题；[第三方订阅链接](/subscription/)解释订阅链接的作用，以及它为什么等同于账号钥匙、不能外传。本站不提供任何客户端安装包，下载请认准各项目的官方发布渠道。

## AI 工具：访问和使用中的网络问题

[AI工具百科](/ai/)汇总 [ChatGPT](/ai/chatgpt/)、[Claude](/ai/claude/)、[Gemini](/ai/gemini/)、[DeepSeek](/ai/deepseek/) 等工具的基本介绍与官方入口；[AI 访问常见网络问题](/ai/network-issues/)从网络角度分析登录失败、页面转圈、对话中断的可能原因。产品功能、价格和可用地区变化快，一律以官方页面为准。

## 网络安全：识别风险，少踩坑

[跑路机场](/security/provider-risk/)讲服务商停止运营前常见的风险信号和应对思路；[永久免费节点](/security/free-nodes/)分析“免费”背后可能付出的代价；[假机场官网](/security/fake-websites/)讲仿冒网站与钓鱼页面的辨认方法。订阅安全可以搭配[订阅链接泄露](/articles/subscription-leak/)一文阅读。

## 给新手的阅读路线

如果你从零开始，可以按下面的顺序读，每一步只解决一个问题：

1. **先认名词**：读“科学上网”和“魔法梯子”两篇，知道代理、节点、订阅分别指什么。
2. **再懂结构**：读[机场是什么](/articles/what-is-jichang/)和[规则分流怎么工作](/articles/rule-based-routing/)，理解服务商、节点和规则之间的关系。
3. **学会看指标**：读“延迟、丢包与抖动”和“DNS 解析与排障”，分清“打不开”和“很慢”出在哪一层。
4. **再挑工具**：读代理客户端专题入口和订阅链接专题，按自己的设备找对应的客户端页面。
5. **最后补安全**：读完网络安全分区，再看具体品牌资料；需要横向比较时，可以看[国内机场推荐](/recommend/)。

> **猪猪提示**：路线只是建议顺序，不必一次读完；遇到生词，回“魔法梯子”那篇的对照表查一下即可。

## 凯文的整理

百科每篇都在页面底部列出来源：技术事实以 RFC 标准文档和项目官方文档为准；版本、价格、可用地区等会变的信息以官方页面为准；品牌数字只引用本站品牌资料（2026-12-09），测速资料均为品牌方提供、本站未核实。发现过时或有误之处，欢迎通过[联系页面](/contact/)反馈。使用任何网络服务都请遵守所在地法律法规及相关服务条款。
