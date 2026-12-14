# ARTICLE-QUALITY-REPORT · 文章与专题质量报告

检查日期：2026-12-12　复现：`npm run audit:articles`（结果写入 `reports/audit-articles.json`、`reports/article-stats.json`）

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

## 一、总体结果（实际测试）

| 项目 | 结果 |
| --- | --- |
| 内容页 | 42 个：知识专题 24（含 3 个专题首页 /knowledge/、/clients/、/ai/）+ 原创文章 18 |
| 40 篇写作计划 | 40/40 有页面承接（18 篇文章 + 22 个专题，编号见 `SEO-CONTENT-REGISTRY.json` 的 `plan`） |
| `audit:articles` | 错误 0 · 警告 0 |
| 禁用表述 | 0 处（实测、亲测、长期使用、我们测试、独立评测、权威、专家、最好的机场、绝对安全、永不跑路、保证解锁、据统计等）；全站 dist 扫描只在编辑政策等页面以引号引用规则或否定句出现 |
| 正文 H1 | 0（每页只有模板输出的 1 个 H1） |
| title / H1 / description / 主关键词 | 全部唯一 |
| 合规提示 | 42/42 篇正文含“请遵守所在地法律法规及相关服务条款” |
| 未打码的订阅 token | 0；示例一律 `token=****` |
| 正文推广链接 | 0 |
| 同一目标重复链接 | 0；每篇品牌档案链接 ≤ 4 |
| 规定锚文本 | `audit:anchors` 错误 0 · 警告 0（26 个规定锚文本，Markdown 站内链接 252+ 个） |
| 封面图 | 42/42（1200×630 WebP + 分享用 JPEG） |
| 最高正文重复度 | 0.061（/clients/ ↔ /articles/official-vs-third-party-client/，5 字片段 Jaccard；报警阈值 0.20） |

## 二、篇幅（正文汉字 + 英文词，不含标点、链接地址与代码）

| 类型 | 计划 | 实际范围 | 说明 |
| --- | --- | --- | --- |
| 原创文章（18） | 1200–2000 | 1564–1964 | 全部在范围内 |
| 知识专题（21） | 1500–2500 | 1589–2417 | /knowledge/dns/ 2417、/knowledge/network-quality/ 2393 接近上限，内容为必要的步骤与对照，未注水 |
| 专题首页（3） | 800–1200 | 1059–1300 | /clients/ 1300 略超，含分区导航说明，保留 |

逐篇数据见 `reports/article-stats.json`。

## 三、FAQ（实际测试）

| 分组 | 配额 | 实际 |
| --- | --- | --- |
| 网络基础知识 | 10 | 10 |
| 国内机场推荐与选购 | 10 | 13（/recommend/ 10 + /assessment/ 3） |
| 套餐价格与流量 | 10 | 12（内容页 10 + /topics/value/ 2） |
| 客户端及订阅知识 | 10 | 10 |
| AI工具知识 | 8 | 8 |
| 安全风险与防欺骗 | 12 | 12 |
| 合计 | 60 | **65**，问题全部不重复；每页 FAQ 同时输出 FAQPage 结构化数据 |

## 四、写作规则的执行

| 规则 | 执行方式 | 状态 |
| --- | --- | --- |
| 品牌数据只用资料库，注明资料时间 | 每篇涉及品牌数据的文章写“据品牌资料（日期）”，统计口径写在正文；2026-12-14 资料更新后，统计受影响的 12 篇改为 2026-12-14 并重算数字，其余文章的结论在新版下不变，保留原引用日期 | 已完成 |
| 品牌宣称与事实分开 | 线路类型、节点数、带宽一律写“品牌宣称” | 已完成 |
| 外部事实给出处 | 协议、客户端、AI 服务、DNS 等引用官方文档或 RFC，写在 frontmatter `sources`，/sources/ 页面汇总 | 已完成 |
| 不提供规避地区限制、风控的方法 | AI 与 IP 相关页面明确写出 | 已完成 |
| 作者署名“凯文”，不用性别代词 | `audit:articles` 检查“凯文”附近的他/她 | 实际测试 |
| 首页、文章不做购买引导 | 文章内不放推广链接与优惠码；涉及“机场推荐”只链接 /recommend/ | 实际测试 |

## 五、写作时记录的待核实点

以下内容在正文中已用保守写法（“以官方页面为准”“截至 2026-12-12”），建议上线前人工再看一次：

| 页面 | 待核实点 |
| --- | --- |
| /ai/gemini/ | Gemini 在中国大陆的可用范围（正文提到 Workspace 相关条款），以 Google 官方支持地区页为准 |
| /ai/claude/ | Claude 隐私设置中开关的具体名称可能随版本变化 |
| /clients/shadowrocket/ | 截至 2026-12-12 中国区 App Store 未上架；美区商品页开发者为 Shadow Launch Technology Limited |
| /articles/read-latency-screenshots/ 等 | 部分品牌截图中新加坡节点 9–18 ms，低于国内到新加坡的物理往返下限，推测测量终点是入口服务器；正文用推测语气 |
| /security/free-nodes/ | 提到速界 ¥15 的试用价格，来源为品牌资料 |
| /articles/unknown-client-risk/ | Fndroid/clash_for_windows_pkg 仓库返回 404，来源只写说明、不放链接 |
| /articles/subscription-update-failed/ | mihomo 文档未写 proxy 字段为空时的默认行为、未说明 global-ua 是否用于订阅下载，正文照实说明 |
| /articles/coupon-and-long-term/ | 优惠码“新客专享”类限制：MD 与 JSON 字段不一致，正文未给数量 |
| /articles/device-limits/ | 环球云部分套餐与飞V 年付 / 流量包 / 专线的设备数未写，正文标“待核实” |
| /articles/traffic-pack-vs-monthly/ | 环球云 365 天流量包的起算点与剩余流量处理未写，正文标“待核实” |

## 六、复查方式

```powershell
npm run audit:articles
```

```powershell
npm run audit:anchors
```

新增或修改文章后，还需要 `npm run images`（生成封面）与 `npm run keywords`（刷新关键词表的“页面含该词”状态）。
