// 生成站点图片：品牌标识、作者头像、测速整理图、图标、分享图与文章/专题封面。
// 封面与分享图用本机 Chrome/Edge 渲染（中文字体由系统提供），再用 sharp 压缩。全部图形为本站原创。
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';
import { ROOT, findBrowser } from './lib/serve.mjs';
import { mascotSVG, iconSVG } from './lib/mascot-svg.mjs';

const SRC = join(ROOT, 'source-data');
const PUB = join(ROOT, 'public');
const dir = (p) => { mkdirSync(p, { recursive: true }); return p; };
const log = [];

// ---------- 品牌标识 ----------
const providers = JSON.parse(readFileSync(join(ROOT, 'src/data/providers.json'), 'utf8'));
dir(join(PUB, 'images/logos'));
for (const b of providers.brands) {
  if (!b.logoSource) continue;
  await sharp(join(ROOT, b.logoSource)).resize(144, 144, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } }).webp({ quality: 86 }).toFile(join(PUB, `images/logos/${b.slug}.webp`));
}
log.push(`品牌标识 ${providers.brands.filter((b) => b.logoSource).length} 个（144×144 WebP）`);

// ---------- 作者头像（不放大原图） ----------
dir(join(PUB, 'images/author'));
copyFileSync(join(SRC, 'author/kevin-avatar.png'), join(PUB, 'images/author/kevin-avatar.png'));
for (const s of [96, 160]) await sharp(join(SRC, 'author/kevin-avatar.png')).resize(s, s).webp({ quality: 88 }).toFile(join(PUB, `images/author/kevin-avatar-${s}.webp`));
log.push('作者头像：原图 460×460 PNG + 96/160 WebP');

// ---------- 测速整理图（只发布不含其他网站标识的 4.webp） ----------
dir(join(PUB, 'images/speedtests'));
await sharp(join(SRC, 'speedtests/user-2026-12-12/4.webp')).resize({ width: 900 }).webp({ quality: 84 }).toFile(join(PUB, 'images/speedtests/lingdongyun-cloudflare-4nodes.webp'));
log.push('测速整理图 1 张（900 宽）');

// ---------- 图标 ----------
writeFileSync(join(PUB, 'favicon.svg'), iconSVG(64));
await sharp(Buffer.from(iconSVG(256))).resize(32, 32).png().toFile(join(PUB, 'favicon-32.png'));
await sharp(Buffer.from(iconSVG(360, { rounded: false }))).resize(180, 180).png().toFile(join(PUB, 'apple-touch-icon.png'));
dir(join(PUB, 'images'));
await sharp(Buffer.from(iconSVG(512))).png().toFile(join(PUB, 'images/logo-512.png'));
log.push('图标：favicon.svg、favicon-32.png、apple-touch-icon.png、logo-512.png');

// ---------- 封面与分享图 ----------
const THEMES = {
  basics: ['#fde8ef', '#fff5f7', 'book'],
  nodes: ['#e8f0fb', '#fff5f7', 'signal'],
  clients: ['#f1eafb', '#fff5f7', 'wave'],
  pricing: ['#fff4dc', '#fff5f7', 'chart'],
  ai: ['#e6f4ef', '#fff5f7', 'spark'],
  security: ['#fde3e3', '#fff5f7', 'shield'],
};
const THEME_BY_CATEGORY = { 网络基础知识: 'basics', 节点及线路研究: 'nodes', 客户端及订阅知识: 'clients', 机场套餐与选购研究: 'pricing', AI工具研究: 'ai', 网络安全与防欺骗: 'security', 网络知识百科: 'basics', 节点与线路: 'nodes', 客户端与订阅: 'clients', AI工具百科: 'ai', 网络安全: 'security' };

function front(file) {
  const m = readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const get = (k) => { const r = m[1].match(new RegExp(`^${k}:\\s*(.+)$`, 'm')); return r ? r[1].trim().replace(/^['"]|['"]$/g, '') : ''; };
  return { title: get('title'), category: get('category') || get('section'), kind: get('kind') };
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function coverHTML({ title, label, theme }) {
  const [c1, c2, pose] = THEMES[theme] || THEMES.basics;
  const parts = title.split(/[：:]/);
  const main = parts[0];
  const sub = parts.slice(1).join('：');
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC",system-ui,sans-serif;background:linear-gradient(135deg,${c1},${c2});color:#382E35;position:relative}
  .dots{position:absolute;inset:0;background-image:radial-gradient(#F0E1E6 2px,transparent 2px);background-size:28px 28px;opacity:.7}
  .box{position:absolute;left:72px;top:70px;width:690px}
  .pill{display:inline-block;background:#fff;border:2px solid #F9DCE5;color:#9e4566;font-weight:700;font-size:26px;border-radius:999px;padding:6px 22px}
  h1{font-size:${main.length > 12 ? 60 : 72}px;line-height:1.2;font-weight:900;margin-top:34px;letter-spacing:1px}
  h2{font-size:34px;line-height:1.45;font-weight:600;margin-top:22px;color:#5b4a54}
  .site{position:absolute;left:72px;bottom:56px;font-size:26px;font-weight:700;color:#C76B88}
  .site span{color:#8a7480;font-weight:500;margin-left:14px}
  .pig{position:absolute;right:56px;bottom:70px;width:400px;height:370px;display:grid;place-items:center;background:#fff;border-radius:48px;box-shadow:0 20px 60px rgba(199,107,136,.18)}
  </style></head><body><div class="dots"></div>
  <div class="box"><span class="pill">${esc(label)}</span><h1>${esc(main)}</h1>${sub ? `<h2>${esc(sub)}</h2>` : ''}</div>
  <div class="site">机场猪猪<span>jichangzhuzhu.world</span></div>
  <div class="pig">${mascotSVG(pose, { width: 330, height: 305 })}</div></body></html>`;
}

const jobs = [];
for (const f of readdirSync(join(ROOT, 'src/content/articles')).filter((x) => x.endsWith('.md'))) {
  const fm = front(join(ROOT, 'src/content/articles', f));
  jobs.push({ id: f.replace(/\.md$/, ''), title: fm.title, label: `原创文章 · ${fm.category}`, theme: THEME_BY_CATEGORY[fm.category] || 'basics' });
}
for (const f of readdirSync(join(ROOT, 'src/content/topics')).filter((x) => x.endsWith('.md'))) {
  const fm = front(join(ROOT, 'src/content/topics', f));
  jobs.push({ id: f.replace(/\.md$/, ''), title: fm.title, label: `${fm.category} · ${fm.kind === 'hub' ? '专题首页' : '知识专题'}`, theme: THEME_BY_CATEGORY[fm.category] || 'basics' });
}

const exe = findBrowser();
if (!exe) {
  log.push('未找到本机 Chrome/Edge：跳过封面与分享图（页面会使用 CSS 封面兜底）');
} else {
  const browser = await chromium.launch({ executablePath: exe, headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  dir(join(PUB, 'images/covers'));
  dir(join(PUB, 'images/og'));
  for (const j of jobs) {
    await page.setContent(coverHTML(j), { waitUntil: 'load' });
    const png = await page.screenshot({ type: 'png' });
    await sharp(png).webp({ quality: 80 }).toFile(join(PUB, `images/covers/${j.id}.webp`));
    await sharp(png).jpeg({ quality: 80, mozjpeg: true }).toFile(join(PUB, `images/og/${j.id}.jpg`));
  }
  // 默认分享图
  await page.setContent(coverHTML({ title: '机场猪猪：猪猪懂网络，选购有依据', label: '网络知识百科 · 机场资讯 · 原创文章', theme: 'basics' }), { waitUntil: 'load' });
  writeFileSync(join(PUB, 'images/og/og-default.png'), await sharp(await page.screenshot({ type: 'png' })).png({ compressionLevel: 9, palette: true }).toBuffer());
  await browser.close();
  log.push(`封面 ${jobs.length} 张（1200×630 WebP）+ 分享图 ${jobs.length} 张（JPEG）+ 默认分享图 og-default.png`);
}
console.log(log.join('\n'));
