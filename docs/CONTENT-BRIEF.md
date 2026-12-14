# 机场猪猪 · 内容写作规范（CONTENT-BRIEF）

> 适用于 `src/content/topics/*.md`（知识专题）与 `src/content/articles/*.md`（原创文章）。
> 写作前必须读完本文件。作者：凯文。今天是 2026-12-12，所有页面 `published / publishDate / updated / updatedDate` 一律写 `2026-12-12`。

## 1. 站点定位

- 站名：机场猪猪（Piggy Network Blog），域名 https://jichangzhuzhu.world/ ，简体中文，作者与编辑：凯文。
- 定位：**原创文章与网络知识专题门户**。首页是文章与知识门户，`/recommend/` 是唯一的国内机场推荐页面。
- 语气：通俗、具体、有画面感，像一位认真做功课的朋友在讲解；先给定义或结论，再讲原理、误区、风险。可以偶尔用“猪猪提示”这类小框，但不要卡通化、不要促销腔。
- 与其他博客的区别：本站不做“年度横评”“新手选购教育”“品牌履历考核”“客户端版本百科”，本站的角度是**把一个网络概念讲透，并用本站已收录的品牌资料举例说明**。禁止抄写、改写任何其他网站或其他博客的文章、标题、推荐理由与结论。

## 2. 真实性红线（违反任何一条都要重写）

1. 凯文是网络爱好者，在本站担任作者与编辑。**凯文没有任何可引用的亲自测试资料**。全文禁止出现：`实测`、`亲测`、`长期使用`、`我们测试`、`本站测试`、`独立评测`、`第三方推荐`、`客观中立`、`资深`、`权威`、`专家`、`最好的机场`、`绝对安全`、`100% 稳定`、`永不跑路`、`无法被检测`、`保证解锁`。
2. 指代凯文时只用“凯文”或“作者”，不用“他/她”。
3. 品牌资料只能来自 `source-data/brands/brands_a.json`、`brands_b.json`、`brands_c.json`（与 `机场资料库_34家_全部已核实_2026-12-09.md` 一致，资料时间 2026-12-09）。引用时写“据品牌资料（2026-12-09）”或“品牌宣称”。不得补充资料里没有的数字。
4. 测速/延迟资料只能来自 `source-data/tests/records.json`，它们全部是**品牌方提供的截图整理，本站未独立核实**；引用时必须写明“品牌方提供、本站未核实”，并写日期、时段、口径（客户端显示的延迟 ≠ 下载速度）。单次记录不得写成长期稳定性结论。
5. 风险事件只能来自 `source-data/risk/risk-research.json` 中带来源链接的记录，必须引用其来源 URL 与日期；不得把临时故障说成跑路；不得点名本站收录的 34 家品牌有风险（资料中没有这类记录）。
6. 软件、AI 模型、价格、版本：只写在官方页面能核对的事实；不写具体版本号和价格数字（会变）；写“以官方页面为准”，在 `sources` 里给官方链接。可以参考 `C:\Users\USERR\Desktop\博客\netwiki2027.wiki\reports\CLIENT-SOURCE-REGISTRY.md` 与 `AI-TOOLS-SOURCE-AUDIT.md` 里登记的**官方地址与仓库状态**（2026-12-12 核对），但不得复制其文字；能用 WebFetch 打开官方页面复核的尽量复核。
7. 不虚构用户评价、搜索量、排名、在线率、统计数字、“据统计”“调查显示”。
8. 不提供任何翻墙方法教程的“规避检测”技巧；涉及科学上网/翻墙/魔法梯子的专题必须有一段合规提示：请遵守所在地法律法规及相关服务条款。
9. 不公开任何订阅 Token、账号密码、共享账号。示例订阅链接一律写成 `https://example.com/sub?token=****`。
10. 不放任何推广链接（推广链接只出现在 `/recommend/` 与品牌档案页，由模板生成）。文章里提到品牌时，**链接到品牌档案** `/providers/{slug}/`，需要引导比较时链接到 `/recommend/`。

## 3. 文件格式

### 3.1 知识专题 `src/content/topics/{id}.md`

```yaml
---
url: /knowledge/internet/          # 必须与分配表一致
title: 科学上网是什么：原理与合规边界   # 6–34 字，不带站名（模板自动加“ - 机场猪猪”）
h1: 科学上网是什么？原理、常见方式与需要知道的合规边界   # 6–60 字，与 title 不同措辞，全站唯一
description: 70–160 字，概括本页回答的问题与读者能得到什么，自然包含主关键词一次。
keyword: 科学上网                    # 本页主关键词（见分配表，不得改）
secondary: [翻墙原理, 代理上网]       # 2–5 个次要词
section: 网络知识百科                 # 网络知识百科 | 节点与线路 | 客户端与订阅 | AI工具百科 | 网络安全
kind: topic                          # 专题首页（/knowledge/、/ai/、/clients/）写 hub
parent: /knowledge/                  # 面包屑上一级；/knowledge/ 与 /ai/ 本身不写
tags: [internet]                     # 见 3.3
plan: 1                              # 40 篇规划编号（见分配表；hub 不写）
published: 2026-12-12
updated: 2026-12-12
dataBlock: none                      # 分配表若指定则照写
related: [/knowledge/magic/, /network/stable-nodes/]   # 3–5 个站内真实 URL（见第 5 节）
sources:
  - label: 资料名称（机构，核对日期 2026-12-12）
    url: https://...
faq:                                 # 按分配表的题数写，问题全站不得重复
  - q: 问题？
    a: 40–120 字的回答，不重复正文原句。
    group: 网络基础知识               # 网络基础知识 | 国内机场推荐与选购 | 套餐价格与流量 | 客户端及订阅知识 | AI工具知识 | 安全风险与防欺骗
---
```

### 3.2 原创文章 `src/content/articles/{slug}.md`

```yaml
---
title: 晚高峰为什么会变慢           # 8–34 字
h1: 晚高峰网速为什么会变慢？国际出口拥堵的几种常见原因
description: 70–160 字
category: 节点及线路研究            # 网络基础知识 | 节点及线路研究 | 客户端及订阅知识 | 机场套餐与选购研究 | AI工具研究 | 网络安全与防欺骗
keyword: 晚高峰变慢
secondary: [国际出口, 节点拥堵]
tags: [nodes]
plan: 12
featured: false                     # 分配表标注“精选”的写 true
publishDate: 2026-12-12
updatedDate: 2026-12-12
related: [/network/stable-nodes/, /articles/node-multiplier/]
sources: [...]
faq: [...]
---
```

### 3.3 tags 可选值

`airport-research`（国内机场研究）、`internet`（科学上网）、`overseas`（翻墙出海）、`magic`（魔法梯子）、`clash`、`v2rayn`、`shadowrocket`、`subscription`（第三方订阅）、`nodes`（稳定节点及线路）、`ip`（原生IP及网络技术）、`ai`、`security`（网络安全及防欺骗）、`risk`（机场运营风险）。每页 1–3 个。

### 3.4 正文写法

- **正文不要写 H1**（模板输出 H1）。正文第一段是 80–150 字的导语，直接回答标题的问题。
- 用 `##` 分 4–8 个章节，必要时 `###`；不要跳级。章节标题要具体（“为什么晚高峰更明显”而不是“原因分析”）。
- 至少包含：概念解释、实际应用知识、常见误区、风险提示（专题页还要有“延伸阅读”由模板生成，正文不用写）。
- 可以用 Markdown 表格对照；表格不超过 5 列。
- “猪猪提示”用引用块：`> **猪猪提示**：……`，每页最多 2 个。
- 篇幅：知识专题 1500–2500 字；文章 1200–2000 字；hub 页 800–1200 字（以介绍与导航为主）。不得为凑字数重复。
- 结尾一节写“结论”或“凯文的整理”，给出有依据的结论；资料不足的写明“待核实”。
- 站内链接用相对路径 Markdown：`[Clash 客户端知识](/clients/clash/)`；同一目标每页只链接一次；只链接第 5 节列出的 URL。
- 外部链接只指向官方或原始来源（官网、GitHub 仓库、标准文档），不链接其他博客。

## 4. 锚文本与关键词归属（不得抢词）

主关键词与主承接 URL 一一对应，其他页面只能自然提及、链接过去，不能把它当自己的 title/H1 主词：

| 关键词 | 主承接 URL | 规定锚文本（指向该 URL 时使用，且只能指向该 URL） |
| --- | --- | --- |
| 机场猪猪 | / | 机场猪猪 |
| 国内机场推荐、机场推荐 | /recommend/ | 国内机场推荐 |
| 年度机场排行榜 | /recommend/#ranking | 年度机场排行榜 |
| 机场品牌大全 | /providers/ | 全部机场品牌 |
| 机场综合评分 | /assessment/ | 机场综合评分 |
| 网络知识 | /knowledge/ | 网络知识百科 |
| 科学上网 | /knowledge/internet/ | 科学上网知识 |
| 翻墙出海 | /knowledge/overseas/ | 翻墙出海 |
| 魔法梯子 | /knowledge/magic/ | 魔法梯子 |
| 稳定节点 | /network/stable-nodes/ | 稳定节点研究 |
| Clash节点 | /clients/clash/ | Clash客户端知识 |
| v2rayN | /clients/v2rayn/ | v2rayN |
| Shadowrocket、小火箭 | /clients/shadowrocket/ | Shadowrocket（小火箭） |
| 第三方订阅链接 | /subscription/ | 第三方订阅链接 |
| 机场价格 | /pricing/ | 机场价格 |
| 性价比机场 | /topics/value/ | 性价比机场 |
| IPLC、IEPL | /network/dedicated-lines/ | IPLC / IEPL 专线 |
| 原生IP | /network/ip/ | 原生 IP |
| AI工具 | /ai/ | AI工具百科 |
| ChatGPT | /ai/chatgpt/ | ChatGPT |
| Claude | /ai/claude/ | Claude |
| 跑路机场 | /security/provider-risk/ | 跑路机场 |
| 永久免费节点 | /security/free-nodes/ | 永久免费节点 |
| 假机场官网 | /security/fake-websites/ | 假机场官网 |
| 全部原创文章 | /articles/ | 全部原创文章 |

- “国内机场推荐”这个词组只能在需要引导读者去比较页时出现，并链接到 `/recommend/`；**任何专题/文章的 title、h1、keyword 都不得包含“国内机场推荐”或“机场推荐”**。
- 品牌名第一次出现时链接到 `/providers/{slug}/`（每页最多链接 4 个品牌，不要堆砌）。

## 5. 可以链接的站内 URL（上线时真实存在）

核心与数据页：`/`、`/recommend/`、`/recommend/#ranking`、`/providers/`、`/assessment/`、`/pricing/`、`/topics/value/`、`/articles/`、`/about/`、`/author/kelvin/`、`/editorial-policy/`、`/disclosure/`、`/sources/`、`/contact/`、`/privacy/`、`/changelog/`

知识专题：`/knowledge/`、`/knowledge/internet/`、`/knowledge/overseas/`、`/knowledge/magic/`、`/knowledge/proxy/`、`/knowledge/dns/`、`/knowledge/network-quality/`、`/network/stable-nodes/`、`/network/dedicated-lines/`、`/network/ip/`、`/clients/`、`/clients/clash/`、`/clients/v2rayn/`、`/clients/shadowrocket/`、`/subscription/`、`/ai/`、`/ai/chatgpt/`、`/ai/claude/`、`/ai/gemini/`、`/ai/deepseek/`、`/ai/network-issues/`、`/security/provider-risk/`、`/security/free-nodes/`、`/security/fake-websites/`

文章：`/articles/what-is-jichang/`、`/articles/rule-based-routing/`、`/articles/peak-hour-slowdown/`、`/articles/node-multiplier/`、`/articles/read-latency-screenshots/`、`/articles/node-regions-guide/`、`/articles/official-vs-third-party-client/`、`/articles/tun-vs-system-proxy/`、`/articles/how-to-read-plans/`、`/articles/cost-per-gb/`、`/articles/first-purchase-checklist/`、`/articles/subscription-leak/`

品牌档案（slug → 品牌）：lingdongyun 灵动云、muguang 暮光加速、weifeng 微风网络、feimaoyun 飞猫云、dalaoyun 大佬云、flyv 飞V（FLYV）、langwang 浪网、yinxingren 隐形人、tiziyun 梯子云、wuyou 无忧连接、firefly Firefly、quanqiuyun 全球云、weituyun 唯兔云、lingmao 灵猫网络、kuajieyun 跨界云、shanyue 闪跃、sogoyun Sogo云、xingdaomeng 星岛梦、guangsuyun 光速云、u1s1 U1S1（有一说一）、jilianyun 极连云、guangnianti 光年梯、yuzhouyun 宇宙云、ermaoyun 二猫云、yifanyun 一翻云、bianyuan 边缘节点、kexinyun 可信云、sujie 速界、kuaili 快狸、liulianyun 榴莲云、shandianyun 闪电云、huanqiuyun 环球云、shenxingyun 神行云、yunjieyun 云界云 → `/providers/{slug}/`

## 6. 40 篇规划与分配

| plan | 类型 | 文件 | URL | 主关键词 | 备注 |
| --- | --- | --- | --- | --- | --- |
| 1 | 专题 | topics/knowledge-internet.md | /knowledge/internet/ | 科学上网 | |
| 2 | 专题 | topics/knowledge-magic.md | /knowledge/magic/ | 魔法梯子 | |
| 3 | 专题 | topics/knowledge-overseas.md | /knowledge/overseas/ | 翻墙出海 | |
| 4 | 专题 | topics/knowledge-proxy.md | /knowledge/proxy/ | 代理协议 | |
| 5 | 专题 | topics/knowledge-dns.md | /knowledge/dns/ | DNS | |
| 6 | 专题 | topics/knowledge-network-quality.md | /knowledge/network-quality/ | 延迟丢包抖动 | |
| 7 | 文章 | articles/what-is-jichang.md | /articles/what-is-jichang/ | 机场是什么 | 精选 |
| 8 | 文章 | articles/rule-based-routing.md | /articles/rule-based-routing/ | 规则分流 | |
| 9 | 专题 | topics/network-stable-nodes.md | /network/stable-nodes/ | 稳定节点 | dataBlock: speedtests |
| 10 | 专题 | topics/network-dedicated-lines.md | /network/dedicated-lines/ | IPLC IEPL | dataBlock: provider-lines |
| 11 | 专题 | topics/network-ip.md | /network/ip/ | 原生IP | |
| 12 | 文章 | articles/peak-hour-slowdown.md | /articles/peak-hour-slowdown/ | 晚高峰变慢 | 精选 |
| 13 | 文章 | articles/node-multiplier.md | /articles/node-multiplier/ | 节点倍率 | |
| 14 | 文章 | articles/read-latency-screenshots.md | /articles/read-latency-screenshots/ | 节点延迟截图 | |
| 15 | 文章 | （第三阶段）中转、直连与专线的区别 | — | 中转线路 | 暂不写 |
| 16 | 文章 | articles/node-regions-guide.md | /articles/node-regions-guide/ | 节点地区选择 | |
| 17 | 专题 | topics/clients-clash.md | /clients/clash/ | Clash节点 | |
| 18 | 专题 | topics/clients-v2rayn.md | /clients/v2rayn/ | v2rayN | |
| 19 | 专题 | topics/clients-shadowrocket.md | /clients/shadowrocket/ | Shadowrocket | |
| 20 | 专题 | topics/subscription.md | /subscription/ | 第三方订阅链接 | dataBlock: provider-subscription |
| 21 | 专题 | topics/clients.md | /clients/ | 代理客户端 | kind: hub；dataBlock: provider-clients |
| 22 | 文章 | articles/official-vs-third-party-client.md | /articles/official-vs-third-party-client/ | 官方客户端 | 精选 |
| 23 | 文章 | articles/tun-vs-system-proxy.md | /articles/tun-vs-system-proxy/ | TUN模式 | |
| 24 | 文章 | （第三阶段）订阅更新失败排查 | — | 订阅更新失败 | 暂不写 |
| 25 | 文章 | articles/how-to-read-plans.md | /articles/how-to-read-plans/ | 机场套餐怎么选 | |
| 26 | 文章 | articles/cost-per-gb.md | /articles/cost-per-gb/ | 每GB成本 | 精选 |
| 27 | 文章 | articles/first-purchase-checklist.md | /articles/first-purchase-checklist/ | 第一次买机场 | |
| 28–30 | 文章 | （第三阶段）优惠码与长周期 / 流量包对比 / 设备数限制 | — | — | 暂不写 |
| 31 | 专题 | topics/ai-chatgpt.md | /ai/chatgpt/ | ChatGPT | |
| 32 | 专题 | topics/ai-claude.md | /ai/claude/ | Claude | |
| 33 | 专题 | topics/ai-gemini.md | /ai/gemini/ | Gemini | |
| 34 | 专题 | topics/ai-deepseek.md | /ai/deepseek/ | DeepSeek | |
| 35 | 专题 | topics/ai-network-issues.md | /ai/network-issues/ | AI网络问题 | |
| 36 | 专题 | topics/security-provider-risk.md | /security/provider-risk/ | 跑路机场 | dataBlock: risk-records |
| 37 | 专题 | topics/security-free-nodes.md | /security/free-nodes/ | 永久免费节点 | |
| 38 | 专题 | topics/security-fake-websites.md | /security/fake-websites/ | 假机场官网 | |
| 39 | 文章 | articles/subscription-leak.md | /articles/subscription-leak/ | 订阅链接泄露 | |
| 40 | 文章 | （第三阶段）来源不明客户端的风险 | — | — | 暂不写 |
| hub | 专题首页 | topics/knowledge.md | /knowledge/ | 网络知识 | kind: hub，无 plan |
| hub | 专题首页 | topics/ai.md | /ai/ | AI工具 | kind: hub，无 plan |

## 7. FAQ 配额（全站 60 题，另 10 题“国内机场推荐与选购”由 /recommend/ 承担）

| group | 题数 | 放在哪里 |
| --- | --- | --- |
| 网络基础知识 | 10 | /knowledge/ 系列 6 题 + 节点线路专题/文章 4 题 |
| 客户端及订阅知识 | 10 | /clients/ 系列、/subscription/、客户端文章 |
| 套餐价格与流量 | 10 | 选购类文章（how-to-read-plans、cost-per-gb、first-purchase-checklist、node-multiplier） |
| AI工具知识 | 8 | /ai/ 系列 |
| 安全风险与防欺骗 | 12 | /security/ 系列与 subscription-leak |
| 国内机场推荐与选购 | 10 | /recommend/（不由写作者负责） |

同一问题不在多页重复；FAQ 的回答不要照抄正文句子。

## 8. 自检清单

- [ ] frontmatter 字段齐全、长度合规、URL 与分配表一致
- [ ] 没有第 2 节禁止的措辞；凯文没有被写成测试者或品牌运营者
- [ ] 所有品牌数字可以在 brands_*.json 里找到，并注明资料时间
- [ ] 所有站内链接都在第 5 节列表中；同一目标只链接一次
- [ ] 有合规提示（科学上网/翻墙/魔法梯子相关）
- [ ] 正文无 H1，无推广链接，无订阅 Token
