# DEPLOYMENT-GUIDE · 部署指南

编写日期：2026-12-12

状态标记：**已完成** / **实际测试** / **已核实** / **待核实** / **需用户授权**。

> 本地构建、审计与浏览器测试都已完成（**实际测试**）。部署到线上、绑定域名、配置 DNS **需用户授权**，至今没有进行。

## 一、本地构建（实际测试）

要求：Node.js ≥ 22（本机实测 v26.13.0）。

```powershell
npm ci
```

```powershell
npm run build
```

`npm run build` 依次执行：

1. `scripts/import-providers.mjs`：读取 `source-data/brands/`，交叉核对 JSON 与 MD，生成 `src/data/providers.json`、`speedtests.json`、`risk.json`；
2. `astro build`：输出静态站点到 `dist/`；
3. `scripts/postbuild.mjs`：生成 `dist/sitemap.xml` 与 `reports/pages.json`。

期望输出包含“价格交叉核对差异 0 条”和“页面 93 个；sitemap 收录 92 个”。

图片（封面、分享图、标识、图标）已经生成在 `public/images/`，随仓库一起部署；只有新增文章或换图时才需要运行（需要本机装有 Chrome 或 Edge）：

```powershell
npm run images
```

上线前的检查：

```powershell
npm run audit
```

```powershell
npm run test:mobile
```

## 二、Cloudflare Pages（推荐，需用户授权）

项目已按 Cloudflare Pages 准备：`public/_headers`（安全头与缓存）、`public/_redirects`（/author/kevin/ → /author/kelvin/）。

1. 把项目放进 Git 仓库（当前目录不是 git 仓库）并推送到 GitHub / GitLab；或者使用 Wrangler 直接上传 `dist/`。
2. Cloudflare 控制台 → Workers & Pages → 创建 Pages 项目 → 连接仓库。
3. 构建设置：
   - 构建命令：`npm run build`
   - 输出目录：`dist`
   - 环境变量：`NODE_VERSION` = `22`（或更高）；如用 meta 方式验证 Bing，加 `PUBLIC_BING_SITE_VERIFICATION`。
4. 自定义域：添加 `jichangzhuzhu.world`，按提示设置 DNS。
5. 规范地址：
   - 在 Cloudflare 的“重定向规则”中把 `www.jichangzhuzhu.world/*` 301 到 `https://jichangzhuzhu.world/$1`；
   - 开启“始终使用 HTTPS”；
   - 把 `*.pages.dev` 预览域名排除在搜索引擎之外（例如对 pages.dev 主机名加 `X-Robots-Tag: noindex` 的响应头规则），避免与正式域名重复。
6. 部署完成后按“四、上线验收”逐项检查。

## 三、其他静态托管（需用户授权）

任何能托管静态文件的服务都可以：上传 `dist/` 全部内容。注意：

- `_headers` 与 `_redirects` 是 Cloudflare Pages / Netlify 的格式；其他平台需要把同样的规则改写成该平台的配置（Nginx 示例：`location = /author/kevin/ { return 301 /author/kelvin/; }`）。
- 目录地址要能返回 `index.html`，例如 `/recommend/` → `dist/recommend/index.html`。
- 不存在的地址返回 `dist/404.html`，状态码 404。

## 四、上线验收（需用户授权后进行）

| 检查 | 方法 | 期望 |
| --- | --- | --- |
| 首页 | 打开 `https://jichangzhuzhu.world/` | 200，标题“机场推荐｜机场猪猪 - 好用的机场、性价比机场与原创网络知识分享”，H1“机场猪猪｜机场推荐、网络知识与优质机场选购指南” |
| 推荐页 | `/recommend/` | 200，TOP 12 顺序正确 |
| 尾斜杠 | 打开 `/recommend`（无斜杠） | 301 或直接到 `/recommend/` |
| www / http | `http://www.jichangzhuzhu.world/` | 301 到 `https://jichangzhuzhu.world/` |
| 404 | `/not-exist/` | 状态码 404，显示猪猪 404 页 |
| 作者旧地址 | `/author/kevin/` | 301 到 `/author/kelvin/` |
| robots / sitemap | `/robots.txt`、`/sitemap.xml` | 可访问，sitemap 92 个 URL |
| IndexNow 密钥 | `/95128223941b44101d9729c80167403b.txt` | 只显示密钥 |
| 响应头 | 浏览器开发者工具 → 网络 | 有 `X-Content-Type-Options: nosniff` 等安全头；`/_astro/*` 长缓存 |
| 推广链接 | 任一品牌档案页 | `rel` 含 `sponsored nofollow` |

验收通过后，接着做 [BING-WEBMASTER-SETUP.md](BING-WEBMASTER-SETUP.md) 和 [INDEXNOW-REPORT.md](INDEXNOW-REPORT.md) 中的步骤，并在 [BING-SEO-TRACKING.md](BING-SEO-TRACKING.md) 记录日期。

## 五、不要部署的内容

- `source-data/`：原始资料，只在构建时读取，不在 `dist/` 中。
- `reports/`、`node_modules/`、`.astro/`。
- 任何订阅链接、账户密码或私人凭据（本项目没有存放这类信息，也不要加进来）。
