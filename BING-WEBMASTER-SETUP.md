# BING-WEBMASTER-SETUP · Bing 网站管理员工具接入步骤

编写日期：2026-12-12

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

> 本站还没有部署，也没有用任何账户登录 Bing Webmaster Tools。下面的“站点侧准备”已经做好；所有需要登录的步骤都 **需用户授权**，必须由站长本人操作。完成之前，不能说“Bing 已验证”或“已提交站点地图”。

## 一、站点侧已准备好的内容（已完成 / 实际测试）

| 项目 | 位置 | 状态 |
| --- | --- | --- |
| 站点地图 | `https://jichangzhuzhu.world/sitemap.xml`，92 个可索引页面；不含 404、noindex 页与 canonical 指向别处的页面 | 已完成 / 实际测试 |
| robots.txt | 允许全站抓取，禁止站内搜索结果 `?q=`；写明 Sitemap 地址 | 已完成 |
| canonical | 每页一个，指向自身的 https、非 www、带尾斜杠地址 | 实际测试（`audit:seo`） |
| 语言 | `<html lang="zh-CN">`，`og:locale` 为 `zh_CN` | 已完成 |
| 结构化数据 | WebSite、Organization（92 页）、BreadcrumbList（91）、WebPage（84）、Person（45）、FAQPage（33）、Article（24 个专题）、BlogPosting（18 篇文章）、ItemList（8）、CollectionPage（7）、ProfilePage（作者页）；不使用 AggregateRating / Review | 实际测试 |
| IndexNow 密钥 | `public/95128223941b44101d9729c80167403b.txt` | 已完成（线上可访问性 **待核实**） |
| meta 验证位 | `src/layouts/Base.astro` 读取环境变量 `PUBLIC_BING_SITE_VERIFICATION`，有值时在首页输出 `<meta name="msvalidate.01">` | 已完成 |

## 二、站长需要操作的步骤（需用户授权）

1. **先部署并绑定域名**（见 [DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)），确认 `https://jichangzhuzhu.world/` 能打开、`http://` 与 `www` 都 301 到规范地址。
2. 打开 Bing Webmaster Tools（bing.com/webmasters），用自己的 Microsoft 账户登录。
3. 添加站点：`https://jichangzhuzhu.world/`。如果已有 Google Search Console，也可以选择从 GSC 导入。
4. 选择一种验证方式：
   - **XML 文件**：下载 Bing 提供的 `BingSiteAuth.xml`，放进项目 `public/` 目录，重新构建并部署。
   - **meta 标签**：把 Bing 给的验证码填到托管平台的环境变量 `PUBLIC_BING_SITE_VERIFICATION`，重新构建并部署。
   - **DNS**：在域名 DNS 添加 Bing 指定的 CNAME 记录。
5. 验证通过后，在“站点地图”中提交 `https://jichangzhuzhu.world/sitemap.xml`。
6. 用“URL 检查”抽查首页、/recommend/、一个品牌档案页、一篇文章，确认 Bing 看到的 canonical 与页面一致。
7. 运行一次 IndexNow 提交（见 [INDEXNOW-REPORT.md](INDEXNOW-REPORT.md)）。
8. 把验证方式、提交日期记录到 [BING-SEO-TRACKING.md](BING-SEO-TRACKING.md)。

## 三、上线后第一周的检查（需用户授权）

| 检查 | 在哪里看 | 期望 |
| --- | --- | --- |
| 站点地图状态 | Bing Webmaster → 站点地图 | 已处理，发现 URL 数约 92 |
| 抓取错误 | 网站扫描 / 抓取信息 | 无 4xx、5xx |
| IndexNow | IndexNow 页面 | 能看到通过 API 提交的 URL |
| 搜索表现 | 搜索性能 | 有数据后再看；初期没有展示是正常的 |

## 四、注意

- 提交站点地图和 IndexNow 只是通知，不保证收录，更不保证排名。
- Bing 中国（cn.bing.com）的搜索结果与 Bing Webmaster 的数据之间的关系，以 Bing 官方说明为准，本站没有可核验的资料，不作推断。
- 验证文件或验证码属于站长账户信息，不要写进公开文章或提交到公开仓库以外的地方。
