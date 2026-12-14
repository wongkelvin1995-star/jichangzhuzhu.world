# FINAL-SEO-AUDIT-REPORT · 最终 SEO 审计报告

审计日期：2026-12-12　站点：机场猪猪 · Piggy Network Blog（https://jichangzhuzhu.world/，尚未上线）
复现：`npm run build` → `npm run audit` → `npm run test:mobile` → `npm run test:perf`

## 状态标记

| 标记 | 含义 |
| --- | --- |
| **已完成** | 已在代码或内容中实现，并能在 `dist/` 构建产物中看到 |
| **实际测试** | 在本机实际运行过脚本或浏览器，结果写在 `reports/` |
| **已核实** | 与用户提供的原始资料逐项比对一致（不等于本站独立验证了品牌事实） |
| **待核实** | 资料缺失、来源不足，或需要人工确认 |
| **需用户授权** | 需要用户的账户、域名、部署权限或明确同意才能进行 |

## 一、审计结果汇总（实际测试，2026-12-12 最后一次构建）

| 审计 | 错误 | 警告 | 主要统计 |
| --- | --- | --- | --- |
| `audit:seo` | 0 | 0 | 93 页，可索引 92，sitemap 92；推广链接 47；禁用表述 0 |
| `audit:keywords` | 0 | 0 | 400 词 / 10 组，配额全部吻合；核心词归属无冲突 |
| `audit:anchors` | 0 | 0 | 26 个规定锚文本全部只指向各自 URL |
| `audit:articles` | 0 | 0 | 42 个内容页；40 篇计划全部承接；FAQ 65；最高正文重复度 0.061 |
| `audit:providers` | 0 | 0 | 34/34 档案；价格交叉核对差异 0；TOP 12 顺序正确 |
| `audit:links` | 0 | 0 | 站内链接全部可达，锚点全部存在；外部链接 211 个（未联网检查） |
| `test:mobile` | 0 | 0 | 8 宽度 × 19 页 = 152 组合，无溢出、无贴边、无控制台错误 |
| `test:perf` | 0 | 1 | 移动端平均性能 94、无障碍 100、最佳实践 100、SEO 100；桌面全部 100 |

## 二、技术 SEO 检查表

| 项目 | 结果 | 状态 |
| --- | --- | --- |
| 静态 HTML | 全站预渲染，正文在 HTML 源码中，不依赖脚本 | 已完成 |
| title | 每页唯一；首页与 /recommend/ 与总指令逐字一致 | 实际测试 |
| meta description | 每页唯一，长度在检查范围内 | 实际测试 |
| H1 | 每页恰好 1 个，唯一；标题层级不跳级 | 实际测试 |
| canonical | 每页 1 个，指向自身的 `https://jichangzhuzhu.world/…/` | 实际测试 |
| 尾斜杠 | 所有站内链接与 canonical 都带尾斜杠 | 实际测试 |
| robots meta | 可索引页 `index, follow, max-image-preview:large`；404 `noindex, follow` | 实际测试 |
| robots.txt | 允许全站，禁止 `?q=` 搜索结果，声明 sitemap | 已完成 |
| sitemap.xml | 只含可索引且 canonical 指向自身的 92 个 URL，带 lastmod | 实际测试 |
| 分页 | /articles/page/2/ canonical 指向自身，title 带页码 | 实际测试 |
| 重复入口 | 无 /ranking/、/best-airports/；/author/kevin/ 301 → /author/kelvin/ | 实际测试 / 已完成 |
| Open Graph / Twitter | 每页 og:title / description / url / image / locale；文章页 article:published_time / modified_time / author；42 篇文章与专题有独立 1200×630 分享图 | 实际测试 |
| 图片 | 全部有 alt、宽高，文件存在 | 实际测试 |
| 结构化数据 | WebSite、Organization、BreadcrumbList、WebPage、Person、FAQPage、Article、BlogPosting、ItemList、CollectionPage、ProfilePage；全部可解析；**没有 AggregateRating、Review** | 实际测试 |
| lang | `zh-CN` | 实际测试 |
| IndexNow | 密钥文件与脚本就绪；未提交 | 已完成；提交 **需用户授权** |
| Bing Webmaster | 验证位与 sitemap 就绪；未接入 | **需用户授权** |
| HTTPS / www 规范化 | 由托管平台配置，见部署指南 | **需用户授权** |

## 三、内容与关键词

| 项目 | 结果 | 状态 |
| --- | --- | --- |
| 首页定位 | 文章与知识门户：24 个模块，13 个分类模块；无排行、价格表、购买按钮、优惠码、推广链接；正文有到 /recommend/ 的文字链接。2026-12-12 起首页承接“机场推荐”“机场猪猪”，title、H1、副标题与 6 段介绍正文按首页 SEO 专项指令更新，见 [JICHANGZHUZHU-SEO-REPAIR-REPORT.md](JICHANGZHUZHU-SEO-REPAIR-REPORT.md) | 实际测试 |
| /recommend/ | 18 个模块；承接“国内机场推荐”与 2026/2027 年度推荐（首页承接“机场推荐”本词，其他页面的 title/H1 不含“机场推荐”）；TOP 12 按编辑顺序并写明是编辑意见；七维评分只评有资料的维度；风险记录不隐藏 | 实际测试 |
| 关键词表 | 400 词：主承接 61、页面含该词 115、含核心词 45、相关主题 179（页面未出现该词，作为后续补充对象）、规划中 0 | 实际测试 |
| 关键词蚕食 | 18 个核心词 0 冲突（[SEO-CANNIBALIZATION-REPORT.md](SEO-CANNIBALIZATION-REPORT.md)） | 实际测试 |
| 内容登记 | [SEO-CONTENT-REGISTRY.json](SEO-CONTENT-REGISTRY.json)：92 个可索引页面的类型、主词、入链、结构化数据 | 已完成 |
| 搜索量 | **没有任何搜索量数据**；优先级与竞争风险为编辑判断 | 待核实（接入 Bing Webmaster 后可获得展示数据） |
| 排名目标 | Bing 中文“国内机场推荐”前 10：**不作保证**，目前没有任何排名数据 | 需用户授权后跟踪 |

## 四、真实性与合规

| 项目 | 结果 | 状态 |
| --- | --- | --- |
| 品牌数据 | 全部来自用户提供的资料库（2026-12-14 版，更新说明见 DATA-UPDATE-2026-12-14.md），JSON 与 MD 价格差异 0 | 已核实 |
| 测速 | 6 条延迟截图 + 17 条品牌方测速 / 检测记录，均注明“品牌方提供、本站未核实”；5 条资料库登记记录注明“没有原始截图与测试环境说明” | 已完成；5 条登记 **待核实** |
| 评分 | 只评价格性价比、客户端兼容、运营透明度；其余四维“待评价”；总分全部“暂无评分” | 已完成 |
| 用户评价 | 无 | 已完成 |
| 风险事件 | 只用资料中有来源链接与证据等级的 21 条记录；极连云同名记录展示在档案页与推荐页 | 已完成 |
| 推广链接 | 47 个，全部 `sponsored nofollow noopener`，每页披露在前 | 实际测试 |
| 敏感信息 | 无订阅 token、账户密码、共享凭据；作者邮箱只出现在作者页与联系页，不在结构化数据中 | 实际测试 |
| 合规提示与站点性质声明 | 93/93 页 | 实际测试 |
| 作者 | 署名凯文，不写资质、认证或独立测评经历 | 已完成 |
| 日期 | 全部页面日期为实际写作日 2026-12-12；没有 2027 年的数据 | 已完成 |

## 五、未达标或未完成的事项

| 事项 | 说明 | 状态 |
| --- | --- | --- |
| 移动端 Lighthouse 性能 ≥ 90 | 平均 94，但长文页单次得分在 69–100 之间波动，原因与已做的改进见 [PERFORMANCE-REPORT.md](PERFORMANCE-REPORT.md) | 实际测试，未稳定达标 |
| 部署上线 | 未进行 | 需用户授权 |
| Bing Webmaster 验证与 sitemap 提交 | 未进行 | 需用户授权 |
| IndexNow 正式提交 | 未进行（预演通过，92 个 URL 待提交） | 需用户授权 |
| 外部链接可用性 | 211 个外部链接未联网检查；可运行 `node scripts/audit-links.mjs --external` | 待核实 |
| iOS Safari / 微信内置浏览器真机测试 | 未进行 | 待核实 |
| 作者英文名 Kevin / Kelvin | 页面用 /author/kelvin/ | 待用户确认 |
| 推广返利以外的商业关系 | 披露页写“尚未登记” | 待用户确认 |
| 极连云推广链接 | 域名在风险资料的 identity_risk 清单中 | 待用户决定 |
| 14 家品牌标识 | 资料中没有 | 待用户补充 |

## 六、交付文件

| 文件 | 内容 |
| --- | --- |
| [PROJECT-AUDIT.md](PROJECT-AUDIT.md) | 项目起点、技术栈、约束落实 |
| [SOURCE-INVENTORY.md](SOURCE-INVENTORY.md) | 38 个资料文件与使用规则 |
| [PROVIDER-DATA-AUDIT.md](PROVIDER-DATA-AUDIT.md) | 34 家品牌数据核对、评分、测速、风险 |
| [DATA-MISSING-REPORT.md](DATA-MISSING-REPORT.md) | 缺失字段与补资料流程 |
| [SEO-KEYWORD-MAP.md](SEO-KEYWORD-MAP.md) · [SEO-KEYWORD-CLUSTERS.csv](SEO-KEYWORD-CLUSTERS.csv) | 400 词、10 组与承接页 |
| [SEO-ANCHOR-MAP.json](SEO-ANCHOR-MAP.json) | 26 个规定锚文本 |
| [SEO-CONTENT-REGISTRY.json](SEO-CONTENT-REGISTRY.json) | 92 个可索引页面登记 |
| [SEO-CANNIBALIZATION-REPORT.md](SEO-CANNIBALIZATION-REPORT.md) | 关键词蚕食检查 |
| [ARTICLE-QUALITY-REPORT.md](ARTICLE-QUALITY-REPORT.md) | 文章与专题质量 |
| [MOBILE-UI-AUDIT.md](MOBILE-UI-AUDIT.md) | 移动端测试与修复 |
| [PERFORMANCE-REPORT.md](PERFORMANCE-REPORT.md) | Lighthouse 结果与波动分析 |
| [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md) | Bing 接入步骤 |
| [INDEXNOW-REPORT.md](INDEXNOW-REPORT.md) | IndexNow 配置与提交方法 |
| [BING-SEO-TRACKING.md](BING-SEO-TRACKING.md) | 收录与排名跟踪表（空白待填） |
| [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md) | 构建与部署 |
| [MAINTENANCE-GUIDE.md](MAINTENANCE-GUIDE.md) | 日常维护 |
