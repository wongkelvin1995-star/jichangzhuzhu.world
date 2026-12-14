# INDEXNOW-REPORT · IndexNow 配置与提交记录

编写日期：2026-12-12

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

## 一、配置（已完成）

| 项目 | 值 |
| --- | --- |
| 配置文件 | `indexnow.config.json` |
| host | `jichangzhuzhu.world` |
| 密钥 | `95128223941b44101d9729c80167403b`（32 位十六进制） |
| 密钥文件 | `public/95128223941b44101d9729c80167403b.txt`，内容只有密钥本身；`_headers` 为它设置 `X-Robots-Tag: noindex` |
| keyLocation | `https://jichangzhuzhu.world/95128223941b44101d9729c80167403b.txt` |
| 提交端点 | `https://api.indexnow.org/indexnow`（IndexNow 通用端点，参与的搜索引擎之间共享提交） |
| 脚本 | `scripts/indexnow.mjs`（`npm run indexnow`） |

## 二、脚本行为

| 行为 | 说明 |
| --- | --- |
| 默认预演 | `npm run indexnow` 只列出将要提交的 URL，**不发送任何请求** |
| 只提交 sitemap 中的 URL | 不提交 404、noindex 页面与非规范地址 |
| 只提交内容真实变化的 URL | 对每个页面的标题、描述、canonical 与正文计算指纹；指纹去掉“页面更新 / 最后更新 / 资料时间”等日期文字，只改日期不会被当作更新 |
| 提交前核对线上密钥文件 | `--submit` 时先请求 keyLocation，HTTP 200 且内容与密钥一致才继续 |
| 成功才记账 | 返回 200 或 202 才把指纹写入 `reports/indexnow-state.json`；每次请求都记录到 `reports/indexnow-log.json` |

## 三、当前状态

| 项目 | 结果 | 状态 |
| --- | --- | --- |
| 预演 | 2026-12-12 运行 `node scripts/indexnow.mjs`：sitemap URL 92 个，与上次成功提交相比有变化 92 个（从未提交过，所以全部算新） | 实际测试 |
| 正式提交 | **没有进行**。站点尚未上线，密钥文件在线上不可访问；提交需要站长授权 | 需用户授权 |
| 线上密钥文件 | 未部署，无法核对 | 待核实 |
| `reports/indexnow-log.json` | 尚未生成（没有发生过真实请求） | — |

## 四、上线后的提交步骤（需用户授权）

1. 部署完成后，在浏览器打开 `https://jichangzhuzhu.world/95128223941b44101d9729c80167403b.txt`，确认只显示这串密钥。
2. 在项目目录运行预演，检查列表：

```powershell
npm run indexnow
```

3. 确认无误后正式提交：

```powershell
npm run indexnow -- --submit
```

4. 查看 `reports/indexnow-log.json` 中的 HTTP 状态：200 = 已接收；202 = 已接收、密钥待验证；400 / 403 / 422 / 429 表示请求格式、密钥、URL 归属或频率有问题，需要按返回码排查。
5. 之后每次发布新内容或实质修改，重新构建、部署，再运行第 2–3 步；脚本只会提交真正变化的页面。

## 五、注意

- IndexNow 只是通知搜索引擎“这些 URL 有变化”，**不保证收录，也不保证排名**。
- 不要为了触发提交而只改日期；脚本的指纹已排除日期文字。
- 不要频繁重复提交同一批未变化的 URL。
