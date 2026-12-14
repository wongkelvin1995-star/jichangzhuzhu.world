# SEO 关键词蚕食检查报告

生成时间：2026-12-14（由 `npm run reports` 生成，数据来自 dist/ 与 SEO-KEYWORD-CLUSTERS.csv）

**判定口径**：同一个核心词只能有一个“主承接页”。其他页面的 title 或 H1 出现该词时，若它承接的是另一个独立长尾词（例如“翻墙出海”“订阅链接泄露”）或只是并列提及，记为“辅助页”；若它与主承接页争抢同一搜索意图（title 以该词为主语、内容范围相同），记为“冲突”。冲突必须处理。

## 一、核心词归属与其他出现位置

| 核心词 | 主承接页 | 主承接页 title/H1 含该词 | 其他 title/H1 含该词的页面 | 判定 |
| --- | --- | --- | --- | --- |
| 机场推荐 | / | 是 | /recommend/ | 有辅助页，无冲突 |
| 机场猪猪 | / | 是 | /about/<br>/ai/<br>/ai/chatgpt/<br>/ai/claude/<br>/ai/deepseek/<br>/ai/gemini/<br>…共 91 个 | 有辅助页，无冲突 |
| 国内机场推荐 | /recommend/ | 是 | — | 唯一 |
| 2026机场推荐 | /recommend/ | 否（正文承接） | — | 唯一 |
| 2027机场推荐 | /recommend/ | 否（正文承接） | — | 唯一 |
| 机场排行榜 | /recommend/ | 否（正文承接） | — | 唯一 |
| 机场品牌大全 | /providers/ | 是 | — | 唯一 |
| 机场测评 | /assessment/ | 否（正文承接） | — | 唯一 |
| 机场价格 | /pricing/ | 是 | — | 唯一 |
| 性价比机场 | /topics/value/ | 是 | / | 有辅助页，无冲突 |
| 网络知识 | /knowledge/ | 是 | /<br>/about/<br>/articles/<br>/author/kelvin/ | 有辅助页，无冲突 |
| 科学上网 | /knowledge/internet/ | 是 | — | 唯一 |
| 魔法上网 | /knowledge/magic/ | 否（正文承接） | — | 唯一 |
| 魔法梯子 | /knowledge/magic/ | 是 | — | 唯一 |
| 稳定节点 | /network/stable-nodes/ | 是 | /recommend/ | 有辅助页，无冲突 |
| Clash节点 | /clients/clash/ | 是 | — | 唯一 |
| 订阅链接 | /subscription/ | 是 | /articles/first-purchase-checklist/<br>/articles/subscription-leak/ | 有辅助页，无冲突 |
| IPLC | /network/dedicated-lines/ | 是 | — | 唯一 |
| 原生IP | /network/ip/ | 是 | — | 唯一 |
| AI工具 | /ai/ | 是 | — | 唯一 |
| 跑路机场 | /security/provider-risk/ | 是 | — | 唯一 |

冲突合计：**0**。

“机场推荐”类词的分工（2026-12-12 首页 SEO 专项指令）：首页承接“机场推荐”“机场猪猪”，title 以“机场推荐”开头；/recommend/ 承接“国内机场推荐”“2026/2027 机场推荐”与“机场排行榜”。两个页面的 title 都含“机场推荐”四个字，但意图不同：首页是原创内容门户，/recommend/ 是年度排行与比较；首页正文以“国内机场推荐”为锚文本链接到 /recommend/。品牌档案页的 title 用“{品牌}机场怎么样”，文章与专题不使用“机场推荐”作主词，`npm run audit:seo` 会对首页与 /recommend/ 以外含“机场推荐”的 title/H1 报错。

## 二、标题相似度最高的 15 对（字符二元组 Jaccard）

品牌档案页使用同一标题模板（“{品牌}机场怎么样？资料档案与套餐价格”），彼此相似度高属于模板结构，品牌名不同、搜索意图不同，不算蚕食；下表已排除“品牌档案 ↔ 品牌档案”。

| 相似度 | 页面 A | 页面 B |
| --- | --- | --- |
| 0.41 | /about/<br>关于机场猪猪：原创网络知识与机场资料博客 - 机场猪猪 | /author/kelvin/<br>关于凯文｜网络知识与机场资料研究作者 - 机场猪猪 |
| 0.34 | /ai/chatgpt/<br>ChatGPT 是什么：官方入口与账号须知 - 机场猪猪 | /ai/claude/<br>Claude 是什么：官方入口与隐私设置 - 机场猪猪 |
| 0.32 | /articles/official-vs-third-party-client/<br>官方客户端和第三方客户端怎么选 - 机场猪猪 | /clients/<br>代理客户端怎么选：内核、界面与平台 - 机场猪猪 |
| 0.31 | /about/<br>关于机场猪猪：原创网络知识与机场资料博客 - 机场猪猪 | /articles/<br>全部原创文章：网络知识与机场研究文章索引 - 机场猪猪 |
| 0.31 | /articles/relay-direct-dedicated/<br>中转线路、直连与专线有什么区别 - 机场猪猪 | /articles/tun-vs-system-proxy/<br>TUN模式和系统代理有什么区别 - 机场猪猪 |
| 0.31 | /ai/claude/<br>Claude 是什么：官方入口与隐私设置 - 机场猪猪 | /ai/deepseek/<br>DeepSeek 是什么：官方渠道与数据设置 - 机场猪猪 |
| 0.30 | /articles/<br>全部原创文章：网络知识与机场研究文章索引 - 机场猪猪 | /author/kelvin/<br>关于凯文｜网络知识与机场资料研究作者 - 机场猪猪 |
| 0.28 | /ai/<br>AI工具百科：官方入口、地区政策与隐私 - 机场猪猪 | /ai/claude/<br>Claude 是什么：官方入口与隐私设置 - 机场猪猪 |
| 0.28 | /articles/how-to-read-plans/<br>机场套餐怎么选：五类套餐与关键条款 - 机场猪猪 | /articles/traffic-pack-vs-monthly/<br>不限时流量包和按月套餐怎么选 - 机场猪猪 |
| 0.27 | /ai/<br>AI工具百科：官方入口、地区政策与隐私 - 机场猪猪 | /ai/gemini/<br>Gemini 是什么：入口、地区与隐私要点 - 机场猪猪 |
| 0.27 | /ai/claude/<br>Claude 是什么：官方入口与隐私设置 - 机场猪猪 | /ai/gemini/<br>Gemini 是什么：入口、地区与隐私要点 - 机场猪猪 |
| 0.26 | /articles/cost-per-gb/<br>每GB成本怎么算：周期套餐与流量包分开比 - 机场猪猪 | /topics/value/<br>性价比机场怎么选：按流量档位比较每GB成本 - 机场猪猪 |
| 0.26 | /articles/official-vs-third-party-client/<br>官方客户端和第三方客户端怎么选 - 机场猪猪 | /articles/traffic-pack-vs-monthly/<br>不限时流量包和按月套餐怎么选 - 机场猪猪 |
| 0.26 | /articles/device-limits/<br>设备数限制是什么意思：同时在线与共用流量 - 机场猪猪 | /knowledge/magic/<br>魔法梯子是什么意思：上网俚语对照 - 机场猪猪 |
| 0.25 | /network/dedicated-lines/<br>IPLC 与 IEPL 是什么：跨境专线的区别与核对 - 机场猪猪 | /network/ip/<br>原生IP是什么：住宅、广播与独享IP的区别 - 机场猪猪 |

## 三、正文重复度最高的 10 对（5 字片段 Jaccard，文章与专题）

| 重复度 | 页面 A | 页面 B |
| --- | --- | --- |
| 0.059 | /ai/chatgpt/ | /ai/claude/ |
| 0.058 | /clients/ | /articles/official-vs-third-party-client/ |
| 0.058 | /subscription/ | /articles/official-vs-third-party-client/ |
| 0.053 | /ai/deepseek/ | /ai/ |
| 0.053 | /clients/clash/ | /clients/ |
| 0.052 | /ai/chatgpt/ | /ai/gemini/ |
| 0.051 | /ai/claude/ | /ai/deepseek/ |
| 0.051 | /articles/how-to-read-plans/ | /articles/traffic-pack-vs-monthly/ |
| 0.05 | /knowledge/magic/ | /knowledge/ |
| 0.05 | /subscription/ | /articles/subscription-leak/ |

阈值：0.20 以上会在 `npm run audit:articles` 中报警。当前最高值见上表第一行。

## 四、分页与重复入口

- /articles/page/N/ 分页页面各自 canonical 指向自身，不指向第一页（Bing 与 Google 的通行做法），title 带“第 N 页”。
- 没有 /ranking/、/best-airports/、/top/ 一类与 /recommend/ 重复的入口；/author/kevin/ 301 到 /author/kelvin/。
- 站内搜索结果（/articles/?q=）在 robots.txt 中禁止抓取。
