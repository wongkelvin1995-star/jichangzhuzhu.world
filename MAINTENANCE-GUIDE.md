# MAINTENANCE-GUIDE · 维护指南

编写日期：2026-12-12

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

## 一、常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发预览 |
| `npm run build` | 导入品牌资料 + 构建 + 生成 sitemap |
| `npm run preview` | 预览 `dist/`（端口 4330） |
| `npm run images` | 生成标识、头像、图标、文章封面与分享图（需要本机 Chrome / Edge） |
| `npm run keywords` | 根据页面内容重新生成 `SEO-KEYWORD-CLUSTERS.csv` 与 `SEO-KEYWORD-MAP.md` |
| `npm run reports` | 生成 `SEO-CONTENT-REGISTRY.json` 与 `SEO-CANNIBALIZATION-REPORT.md` |
| `npm run audit` | 依次运行 6 个静态审计，汇总到 `reports/audit-summary.json` |
| `npm run audit:seo` / `:keywords` / `:anchors` / `:articles` / `:providers` / `:links` | 单项审计 |
| `npm run test:mobile` | 8 种宽度 × 19 个页面的移动端检查与截图 |
| `npm run test:perf` | 本机 Lighthouse（移动端与桌面） |
| `npm run indexnow` | IndexNow 预演；加 `-- --submit` 正式提交 |

除 `audit:links` 默认不访问外部网站外（加 `--external` 才检查外链），审计脚本都只读本地文件。

## 二、更新品牌资料

1. 同时更新 `source-data/brands/` 下的 MD 与 `brands_a/b/c.json`（两份要一致）。
2. 如果资料时间变了，修改 `scripts/import-providers.mjs` 中的 MD 文件名与 `DATA_DATE` 常量；页面通过 `src/lib/providers.ts` 的 `DATA_DATE` 自动读取。
3. `npm run build`，确认“价格交叉核对差异 0 条”。
4. `npm run audit:providers`。
5. 在 `src/data/changelog.json` 写清楚改了哪些品牌、哪些字段。

**规则**：资料没有写的不补；品牌自述一律标“品牌宣称”；新的测速记录必须有原始截图，并注明日期、时段、地点、运营商、客户端、指标；单次记录不能用来给稳定性打分。

## 三、调整 TOP 12 编辑推荐

- 顺序在 `scripts/import-providers.mjs` 的 `EDITOR_TOP` 常量（生成到 providers.json 的 `editorTop`），`scripts/audit-providers.mjs` 的 `EXPECTED_TOP` 用来防止误改，两处要一起改。
- 推荐顺序是编辑意见，页面上必须继续写明这一点；已核实的重大风险不能因为排名靠前而隐藏。
- 推广关系有变化时，同步更新 /disclosure/。

## 四、新增文章

1. 在 `src/content/articles/` 新建 `{slug}.md`，frontmatter 按 `src/content.config.ts` 的 schema 填写；`title`、`h1`、`description`、`keyword` 不得与现有页面重复，不得以“机场推荐”作主词（“机场推荐”归首页，“国内机场推荐 / 年度机场推荐”归 /recommend/）。
2. 正文 1200–2000 字，4–8 个 H2，结尾附合规提示“请遵守所在地法律法规及相关服务条款”。
3. 站内链接使用 `SEO-ANCHOR-MAP.json` 规定的锚文本；同一目标只链接一次；品牌档案链接不超过 4 个；不放推广链接。
4. 依次运行：

```powershell
npm run images
```

```powershell
npm run build
```

```powershell
npm run keywords
```

```powershell
npm run audit
```

5. 部署后运行 `npm run indexnow`（预演）与 `npm run indexnow -- --submit`。

## 五、定期检查

| 频率 | 事项 |
| --- | --- |
| 每次发布 | `npm run audit` 全部 0 错误；`npm run test:mobile` 0 错误 |
| 每两周 | 在 [BING-SEO-TRACKING.md](BING-SEO-TRACKING.md) 记录 Bing Webmaster 数据 |
| 每月 | `node scripts/audit-links.mjs --external` 检查外部链接；核对风险资料有无新事件 |
| 品牌资料更新时 | 第二节流程；页面“资料时间”随之更新 |
| 每季度 | 复查 AI 工具、客户端相关专题中“截至某日”的说法是否仍然成立 |

## 六、不要做的事

- 只改年份或“最后更新”日期制造更新。
- 新建与 /recommend/ 意图相同的页面（/ranking/、/best-airports/、“2027 机场推荐”等）。
- 在首页加入排行榜、价格表、购买按钮或优惠码。
- 使用“实测、亲测、长期使用、独立评测、权威、专家、最好的机场、绝对安全、永不跑路”等表述（`audit:seo` 与 `audit:articles` 会报错）。
- 公开任何订阅链接 token、账户密码或共享账户。
- 在没有登录 Bing Webmaster 的情况下声称“已验证 / 已收录”。

## 七、排查工具

- `scripts/lib/layout-probe.mjs`：在 4 倍 CPU 降速下比较页面在不同 CSS 下的布局耗时。
- `scripts/lib/lh-variants.mjs`：同一页面注入不同 CSS 后分别跑 Lighthouse，测完自动删除临时文件。
