// 锚文本审计：SEO-ANCHOR-MAP.json 中的规定锚文本只能指向对应 URL；指向这些 URL 的正文链接使用规定锚文本。
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('audit-anchors');
const map = JSON.parse(readFileSync(join(ROOT, 'SEO-ANCHOR-MAP.json'), 'utf8')).anchors;
const byText = new Map(map.map((a) => [a.anchor, a.url]));
const byUrl = new Map(map.map((a) => [a.url, a.anchor]));
const norm = (s) => s.replace(/\s+/g, ' ').trim();

// 1) Markdown 正文
let mdLinks = 0;
const usage = new Map();
for (const dir of ['topics', 'articles']) {
  for (const f of readdirSync(join(ROOT, 'src/content', dir)).filter((x) => x.endsWith('.md'))) {
    const body = readFileSync(join(ROOT, 'src/content', dir, f), 'utf8').replace(/^---[\s\S]*?---/, '');
    for (const m of body.matchAll(/\[([^\]]+)\]\((\/[^)\s]*)\)/g)) {
      mdLinks++;
      const text = norm(m[1]); const href = m[2];
      usage.set(href, [...(usage.get(href) || []), text]);
      if (byText.has(text) && byText.get(text) !== href) r.error(`${dir}/${f}`, `规定锚文本「${text}」指向了 ${href}（应为 ${byText.get(text)}）`);
      if (byUrl.has(href) && byUrl.get(href) !== text) r.warn(`${dir}/${f}`, `链接 ${href} 使用了「${text}」，规定锚文本是「${byUrl.get(href)}」`);
    }
  }
}

// 2) 模板页面（dist 中 <main> 的链接）
let tplLinks = 0;
for (const p of allPages()) {
  for (const l of p.mainLinks) {
    if (!l.href || !byText.has(l.text)) continue;
    tplLinks++;
    if (l.href !== byText.get(l.text)) r.error(p.url, `规定锚文本「${l.text}」指向了 ${l.href}（应为 ${byText.get(l.text)}）`);
  }
}

// 3) “国内机场推荐”作为锚文本只能指向 /recommend/
for (const [href, texts] of usage) if (href !== '/recommend/' && texts.some((t) => /国内机场推荐|机场推荐/.test(t))) r.error(href, '「机场推荐」类锚文本指向了 /recommend/ 以外的页面');

r.stat('规定锚文本', map.length);
r.stat('Markdown 站内链接', mdLinks);
r.stat('模板中使用规定锚文本的链接', tplLinks);
r.stat('各规定 URL 的入链（Markdown）', Object.fromEntries(map.map((a) => [a.url, (usage.get(a.url) || []).length])));
r.finish();
