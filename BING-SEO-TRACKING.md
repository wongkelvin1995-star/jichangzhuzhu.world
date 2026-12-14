# BING-SEO-TRACKING · Bing 收录与排名跟踪表

建立日期：2026-12-12

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

> 目标是“国内机场推荐”等核心词在 Bing 中文结果进入前 10，**不保证能达到**。截至建表日，站点尚未上线，本表没有任何排名或收录数据；所有数据栏留空，必须在接入 Bing Webmaster（**需用户授权**）后由站长按实际情况填写。不要填估计值。

## 一、上线与提交记录

| 日期 | 事项 | 结果 | 记录人 |
| --- | --- | --- | --- |
| 2026-12-12 | 站点构建完成，93 个页面（可索引 92） | 本地构建与审计通过 | 凯文 |
| | 部署上线、绑定域名 | | |
| | Bing Webmaster 添加站点并验证（方式：XML / meta / DNS） | | |
| | 提交 sitemap.xml | | |
| | 首次 IndexNow 提交（见 reports/indexnow-log.json） | | |

## 二、核心词跟踪（每两周记录一次）

数据来源只能是：Bing Webmaster “搜索性能 / 关键字”报表，或在无登录、无个性化的浏览器中实际搜索的结果（注明地区与日期）。

| 关键词 | 承接页 | 日期 | Bing 展示次数 | 点击 | 平均排名 | 实际搜索位置（地区） | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 机场推荐 | /（2026-12-12 起由首页承接） | | | | | | |
| 机场猪猪 | / | | | | | | |
| 国内机场推荐 | /recommend/ | | | | | | |
| 2026机场推荐 / 2027机场推荐 | /recommend/ | | | | | | |
| 机场排行榜 | /recommend/#ranking | | | | | | |
| 机场品牌大全 | /providers/ | | | | | | |
| 机场价格 | /pricing/ | | | | | | |
| 性价比机场 | /topics/value/ | | | | | | |
| 科学上网 | /knowledge/internet/ | | | | | | |
| 魔法梯子 | /knowledge/magic/ | | | | | | |
| 稳定节点 | /network/stable-nodes/ | | | | | | |
| Clash节点 | /clients/clash/ | | | | | | |
| 网络知识 | /knowledge/ | | | | | | |
| AI工具 | /ai/ | | | | | | |

完整 400 词与承接页见 [SEO-KEYWORD-CLUSTERS.csv](SEO-KEYWORD-CLUSTERS.csv)，归属规则见 [SEO-KEYWORD-MAP.md](SEO-KEYWORD-MAP.md)。

## 三、收录跟踪

| 日期 | sitemap 提交 URL | Bing 已发现 | 已收录（Bing 报告） | 抓取错误 | 备注 |
| --- | --- | --- | --- | --- | --- |
| | 92 | | | | |

## 四、怎样解读

- 新站上线后的前几周没有展示或排名是常见情况，不要据此频繁改标题。
- 排名变化先看是否有抓取错误、canonical 是否被 Bing 认可，再看内容。
- 调整内容时，记录到 `src/data/changelog.json` 并说明改了什么；只改日期不算更新。
- “机场推荐”由首页承接，“国内机场推荐 / 2026、2027 机场推荐 / 机场排行榜”由 /recommend/ 承接（2026-12-12 首页 SEO 专项指令，见 [JICHANGZHUZHU-SEO-REPAIR-REPORT.md](JICHANGZHUZHU-SEO-REPAIR-REPORT.md)）。如果 Bing 报表显示两个页面在同一个查询上互相替换排名，记在备注栏，再决定是否调整。不要为了排名新建第三个相似页面（会造成关键词蚕食，见 [SEO-CANNIBALIZATION-REPORT.md](SEO-CANNIBALIZATION-REPORT.md)）。
