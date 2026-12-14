// 构建后处理：生成 sitemap.xml（只收录 200、可索引、规范地址等于自身的页面）与页面清单。
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DIST } from './lib/serve.mjs';
import { allPages, SITE } from './lib/dist.mjs';

const pages = allPages();
const included = [];
const excluded = [];
for (const p of pages) {
  const abs = SITE + p.url;
  let reason = null;
  if (p.url === '/404.html' || p.url.startsWith('/404')) reason = '404 页面';
  else if (p.noindex) reason = 'noindex';
  else if (!p.canonical) reason = '缺少 canonical';
  else if (p.canonical !== abs) reason = `canonical 指向 ${p.canonical}`;
  if (reason) excluded.push({ url: p.url, reason });
  else included.push({ loc: abs, lastmod: p.lastmod });
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${included.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), xml);
mkdirSync(join(ROOT, 'reports'), { recursive: true });
writeFileSync(join(ROOT, 'reports/pages.json'), JSON.stringify({ generatedAt: new Date().toISOString(), total: pages.length, sitemap: included.length, excluded, pages: pages.map((p) => ({ url: p.url, title: p.title, h1: p.h1s[0] ?? null, description: p.description, canonical: p.canonical, noindex: p.noindex, lastmod: p.lastmod })) }, null, 1));
console.log(`页面 ${pages.length} 个；sitemap 收录 ${included.length} 个；排除 ${excluded.length} 个（${excluded.map((e) => `${e.url}：${e.reason}`).join('；')}）`);
