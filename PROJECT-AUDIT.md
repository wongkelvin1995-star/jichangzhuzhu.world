# PROJECT-AUDIT · 机场猪猪（jichangzhuzhu.world）项目审计

审计日期：2026-12-12　整理：凯文（站点编辑署名）；本文件由建站过程中的实际操作记录整理而成。

## 状态标记说明

| 标记 | 含义 |
| --- | --- |
| **已完成** | 已在代码或内容中实现，并能在 `dist/` 构建产物中看到 |
| **实际测试** | 在本机实际运行过脚本或浏览器，结果写在 `reports/` |
| **已核实** | 与用户提供的原始资料逐项比对一致（不等于本站独立验证了品牌事实） |
| **待核实** | 资料缺失、来源不足，或需要人工确认 |
| **需用户授权** | 需要用户的账户、域名、部署权限或明确同意才能进行 |

## 一、项目起点

| 项目 | 情况 | 状态 |
| --- | --- | --- |
| 项目目录 `C:\Users\USERR\Desktop\博客\jichangzhuzhu.world` | 开始时为空目录，不是 git 仓库 | 已核实 |
| 品牌、作者、测速、风险资料 | 本目录没有；在同级项目 `netwiki2027.wiki/source-data/`（38 个文件，最新修改 2026-12-12 18:12）找到用户提供的整套资料，复制到本项目 `source-data/`，原文件未改动 | 已完成 |
| 其他同级项目的同类资料 | 另有约 20 个同级博客项目带有资料目录；本项目只采用 `netwiki2027.wiki` 这一份（日期最新、文件最全），没有混用其他项目的资料 | 已完成 |
| 资料清单 | 见 [SOURCE-INVENTORY.md](SOURCE-INVENTORY.md) | 已完成 |

## 二、技术栈与结构

| 项目 | 内容 | 状态 |
| --- | --- | --- |
| 框架 | Astro 7.5.1，`output: 'static'`，全站纯静态 HTML，样式内联，页面不依赖前端框架 | 已完成 |
| 规范地址 | `https://jichangzhuzhu.world`，非 www，所有 URL 以 `/` 结尾（`trailingSlash: 'always'`） | 已完成 |
| 内容集合 | `src/content/topics/`（24 个专题）与 `src/content/articles/`（18 篇文章），schema 见 `src/content.config.ts` | 已完成 |
| 品牌数据 | `scripts/import-providers.mjs` 把原始 JSON 与 MD 交叉核对后生成 `src/data/providers.json` | 已完成 |
| 图片 | `scripts/build-images.mjs` 用 sharp 压缩标识与头像，用本机 Chrome 渲染 42 张文章封面与分享图 | 已完成 / 实际测试 |
| 部署形态 | 按 Cloudflare Pages 准备了 `_headers`、`_redirects`；其他静态托管同样可用 | 已完成（部署本身见“需用户授权”） |
| Node 版本 | 本机 Node v26.13.0；`package.json` 要求 ≥22 | 已核实 |

## 三、页面清单（构建产物 93 个 HTML，可索引 92 个）

| 类型 | 数量 | 地址 |
| --- | --- | --- |
| 首页 | 1 | `/` |
| 国内机场推荐中心 | 1 | `/recommend/`（承接“国内机场推荐”与 2026/2027 年度推荐；“机场推荐”本词自 2026-12-12 起由首页承接） |
| 品牌目录与档案 | 1 + 34 | `/providers/`、`/providers/{slug}/` |
| 选购方法页 | 3 | `/pricing/`、`/assessment/`、`/topics/value/` |
| 知识专题 | 24 | `/knowledge/…`、`/network/…`、`/clients/…`、`/subscription/`、`/ai/…`、`/security/…` |
| 原创文章 | 18 | `/articles/{slug}/` |
| 文章归档 | 2 | `/articles/`、`/articles/page/2/` |
| 站点信息页 | 8 | `/about/`、`/author/kelvin/`、`/editorial-policy/`、`/disclosure/`、`/sources/`、`/contact/`、`/privacy/`、`/changelog/` |
| 404 | 1 | `/404.html`（noindex，不进 sitemap） |

40 篇写作计划全部有页面承接：18 篇以文章形式上线，其余 22 个题目由知识专题页承接（对应关系见 `SEO-CONTENT-REGISTRY.json` 的 `plan` 字段）。

## 四、总指令约束的落实情况

| 约束（摘自总指令） | 落实方式 | 状态 |
| --- | --- | --- |
| 首页是文章与知识门户，不做大型排行、购买卡片、购买按钮、优惠码列表、大型价格表 | 首页只有文章、专题与分类模块；`audit:seo` 检查首页无推广链接、无表格、无 ¥ 金额、无购买按钮、无具体优惠码 | 已完成 / 实际测试 |
| /recommend/ 是“国内机场推荐”唯一承接页，导航直达，无 /ranking/ 等重复页 | `audit:seo` 与 `audit:keywords` 检查除首页与 /recommend/ 外没有页面的 title/H1 含“机场推荐”（首页 title 不得含“国内机场推荐”）、不存在 /ranking/ | 已完成 / 实际测试 |
| TOP 12 编辑顺序 | 灵动云、暮光加速、微风网络、飞猫云、大佬云、FLYV（飞V）、浪网、隐形人、梯子云、无忧（无忧连接）、Firefly、全球云；页面写明这是编辑意见、不是评分结果；`audit:providers` 校验页面顺序 | 已完成 / 实际测试 |
| 100 分制七个维度，缺资料显示“待评价”，不随机打分 | 只评了有资料支撑的价格性价比、客户端兼容、运营透明度（31 家 45 分、3 家 30 分）；其余四个维度全部“待评价”，总分全部“暂无评分” | 已完成 |
| 禁止虚构品牌资料、测速、排名、用户评价、搜索量、风险事件 | 品牌数据只来自资料库；测速只转录品牌方提供的截图数字并注明“本站未核实”；风险事件只用资料中带来源链接的记录；没有用户评价；关键词表注明无搜索量数据 | 已完成 |
| 不公开订阅 Token、账户密码、共享凭据 | 文章示例链接一律写成 `token=****`；`audit:articles` 检查未打码 token | 已完成 / 实际测试 |
| 推广链接 `rel="sponsored nofollow"` | 47 个推广链接全部带 `sponsored nofollow noopener`，只出现在 /recommend/ 与品牌档案页 | 已完成 / 实际测试 |
| 不得隐藏已核实的重大风险 | 唯一与收录品牌同名的风险记录（极连云，E4 单一社区报告）在档案页与推荐页“运营记录”中展示，并附来源 | 已完成 |
| 不得虚构技术资历、认证、独立测评经历 | 作者页只写资料库中凯文自述的内容；全站禁用“实测、亲测、资深、权威、专家、独立评测”等表述，`audit:seo` 与 `audit:articles` 检查 | 已完成 / 实际测试 |
| 不得只改年份或更新时间制造虚假更新 | 所有页面日期为实际写作日 2026-12-12；IndexNow 脚本的内容指纹去掉日期文字，只改日期不会触发提交 | 已完成 |
| 没有账户权限时不得声称外部验证成功 | Bing Webmaster、IndexNow 正式提交、部署均未进行，各报告标为“需用户授权” | 已完成 |
| 合规提示 | 全站 93 个页面页脚与每篇正文都有“请遵守所在地法律法规及相关服务条款” | 已完成 / 实际测试 |
| 站点性质声明 | “本站属于原创研究与编辑博客，不是未经授权的同名机场服务商官方网站。”出现在全部 93 个页面 | 已完成 / 实际测试 |

## 五、发现的问题与处理

| 问题 | 处理 | 状态 |
| --- | --- | --- |
| 资料库 MD 文件名写“全部已核实”，但内容是用户整理的品牌资料 | 页面上称为“用户提供的品牌资料库”，资料状态写“字段齐全 / 部分字段缺失”，不写“已核实” | 已完成 |
| 6 张测速整理图中 5 张带其他网站（jichangjiedian.blog）标识 | 不转载这 5 张图，只转录数字；只发布无标识的 4.webp | 已完成 |
| `records.json` 中有 5 条“资料库登记”的测速记录标注测试人为“凯文”，但没有任何截图或原始数据；作者资料又写明凯文没有实测资料，两者矛盾 | 这 5 条在对应品牌档案页（灵动云 2 条、飞V、浪网、隐形人各 1 条）展示，标注“资料库登记的测速记录（没有原始截图与测试环境说明，本站未核实）”，不写测试者、不归到凯文名下 | 已完成；记录真实性 **待核实**，建议用户补原始截图或决定删除 |
| 作者英文名：资料文件名为 KEVIN，另一同级项目使用 Kelvin | 作者页地址采用 `/author/kelvin/`（与总指令一致），`/author/kevin/` 301 跳转过来；英文名以哪个为准 **待用户确认** | 待核实 |
| 商业关系：资料中只有推广返利 | 披露页登记“推广返利”；其他合作形式（广告、赞助、自营）写明“尚未登记”，不宣称“无利益关系” | 已完成；其他关系 **待用户确认** |
| 极连云推广链接域名 `jlyvipaff.com` 与风险资料 identity_risk 域名清单重合 | 档案页展示风险记录；链接是否继续使用 **待用户决定** | 待核实 |
| 部分专题篇幅略超计划（DNS 2417、网络质量 2393 字，专题首页 1059–1300 字） | 内容完整、无注水，保留；`audit:articles` 的专题上限设为 2500 | 已完成 |

## 六、需用户授权或操作的事项

1. 部署到 Cloudflare Pages（或其他托管）并绑定域名 `jichangzhuzhu.world` —— 见 [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)。
2. Bing Webmaster Tools 添加站点与验证 —— 见 [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md)。
3. 站点上线后运行 `npm run indexnow -- --submit` 正式提交 —— 见 [INDEXNOW-REPORT.md](INDEXNOW-REPORT.md)。
4. 确认作者英文名（Kevin / Kelvin）、其他商业关系、极连云推广链接去留。

## 七、相关报告

[SOURCE-INVENTORY](SOURCE-INVENTORY.md) · [PROVIDER-DATA-AUDIT](PROVIDER-DATA-AUDIT.md) · [DATA-MISSING-REPORT](DATA-MISSING-REPORT.md) · [SEO-KEYWORD-MAP](SEO-KEYWORD-MAP.md) · [SEO-CANNIBALIZATION-REPORT](SEO-CANNIBALIZATION-REPORT.md) · [ARTICLE-QUALITY-REPORT](ARTICLE-QUALITY-REPORT.md) · [MOBILE-UI-AUDIT](MOBILE-UI-AUDIT.md) · [PERFORMANCE-REPORT](PERFORMANCE-REPORT.md) · [FINAL-SEO-AUDIT-REPORT](FINAL-SEO-AUDIT-REPORT.md) · [DEPLOYMENT-GUIDE](DEPLOYMENT-GUIDE.md) · [MAINTENANCE-GUIDE](MAINTENANCE-GUIDE.md)
