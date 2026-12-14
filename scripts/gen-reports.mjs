// 生成 SEO-CONTENT-REGISTRY.json 与 SEO-CANNIBALIZATION-REPORT.md（基于 dist、关键词表与文章统计）。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DIST } from './lib/serve.mjs';
import { allPages, cjkCount, SITE } from './lib/dist.mjs';

const pages = allPages();
const byUrl = new Map(pages.map((p) => [p.url, p]));
const sitemap = new Set([...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, '')));
const csv = readFileSync(join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv'), 'utf8').replace(/^﻿/, '').trim().split(/\r?\n/);
const head = csv[0].split(',');
const rows = csv.slice(1).map((line) => { const c = []; let cur = ''; let q = false; for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { c.push(cur); cur = ''; } else cur += ch; } c.push(cur); return Object.fromEntries(head.map((h, i) => [h, c[i]])); });
const stats = existsSync(join(ROOT, 'reports/article-stats.json')) ? JSON.parse(readFileSync(join(ROOT, 'reports/article-stats.json'), 'utf8')) : { docs: [], topPairs: [] };
const docByUrl = new Map(stats.docs.map((d) => [d.url, d]));

const typeOf = (u) => u === '/' ? '首页' : u === '/recommend/' ? '国内机场推荐中心' : /^\/providers\/[a-z0-9]+\/$/.test(u) ? '品牌档案' : u === '/providers/' ? '品牌目录'
  : /^\/articles\/(page\/\d+\/)?$/.test(u) ? '文章归档' : u.startsWith('/articles/') ? '原创文章' : ['/pricing/', '/assessment/', '/topics/value/'].includes(u) ? '选购方法页'
  : ['/about/', '/author/kelvin/', '/editorial-policy/', '/disclosure/', '/sources/', '/contact/', '/privacy/', '/changelog/'].includes(u) ? '站点信息页' : '知识专题';

// 入链
const inbound = new Map(pages.map((p) => [p.url, new Set()]));
for (const p of pages) for (const l of p.links) {
  if (!l.href || /^https?:/.test(l.href) && !l.href.startsWith(SITE)) continue;
  try { const u = new URL(l.href, SITE + p.url).pathname; if (inbound.has(u) && u !== p.url) inbound.get(u).add(p.url); } catch {}
}

const registry = pages.filter((p) => !p.noindex).map((p) => {
  const kws = rows.filter((x) => x.url.split('#')[0] === p.url);
  const d = docByUrl.get(p.url);
  return {
    url: p.url,
    type: typeOf(p.url),
    title: p.title,
    h1: p.h1s[0] || null,
    description: p.description,
    primaryKeyword: kws.find((x) => x.status === '已上线·主承接')?.keyword ?? d?.keyword ?? null,
    keywords: kws.map((x) => x.keyword),
    clusters: [...new Set(kws.map((x) => x.cluster))],
    canonical: p.canonical,
    inSitemap: sitemap.has(p.url),
    lastmod: p.lastmod || null,
    contentChars: d?.words ?? cjkCount(p.text),
    inboundPages: inbound.get(p.url)?.size ?? 0,
    ogImage: p.ogImage || null,
    schemaTypes: [...new Set(p.jsonld.flatMap((j) => (j['@graph'] || [j]).map((n) => n['@type']).flat()))].filter(Boolean),
    plan: d?.plan ?? null,
  };
});
writeFileSync(join(ROOT, 'SEO-CONTENT-REGISTRY.json'), JSON.stringify({
  site: SITE, generatedAt: new Date().toISOString(), note: '由 scripts/gen-reports.mjs 根据 dist/ 生成；contentChars 对文章与专题为正文字数（汉字 + 英文词），其他页面为 <main> 文本的汉字与英文词数。',
  count: registry.length, byType: registry.reduce((m, x) => ({ ...m, [x.type]: (m[x.type] || 0) + 1 }), {}), pages: registry,
}, null, 1));

// ---------- 蚕食报告 ----------
const CORE = [
  ['机场推荐', '/'], ['机场猪猪', '/'], ['国内机场推荐', '/recommend/'], ['2026机场推荐', '/recommend/'], ['2027机场推荐', '/recommend/'], ['机场排行榜', '/recommend/'], ['机场品牌大全', '/providers/'], ['机场测评', '/assessment/'], ['机场价格', '/pricing/'], ['性价比机场', '/topics/value/'],
  ['网络知识', '/knowledge/'], ['科学上网', '/knowledge/internet/'], ['魔法上网', '/knowledge/magic/'], ['魔法梯子', '/knowledge/magic/'], ['稳定节点', '/network/stable-nodes/'], ['Clash节点', '/clients/clash/'],
  ['订阅链接', '/subscription/'], ['IPLC', '/network/dedicated-lines/'], ['原生IP', '/network/ip/'], ['AI工具', '/ai/'], ['跑路机场', '/security/provider-risk/'],
];
const norm = (s) => s.replace(/\s+/g, '').replace(/ - 机场猪猪$/, '');
const lines = [];
lines.push('# SEO 关键词蚕食检查报告', '', `生成时间：${new Date().toISOString().slice(0, 10)}（由 \`npm run reports\` 生成，数据来自 dist/ 与 SEO-KEYWORD-CLUSTERS.csv）`, '');
lines.push('**判定口径**：同一个核心词只能有一个“主承接页”。其他页面的 title 或 H1 出现该词时，若它承接的是另一个独立长尾词（例如“翻墙出海”“订阅链接泄露”）或只是并列提及，记为“辅助页”；若它与主承接页争抢同一搜索意图（title 以该词为主语、内容范围相同），记为“冲突”。冲突必须处理。', '');
lines.push('## 一、核心词归属与其他出现位置', '', '| 核心词 | 主承接页 | 主承接页 title/H1 含该词 | 其他 title/H1 含该词的页面 | 判定 |', '| --- | --- | --- | --- | --- |');
let conflicts = 0;
for (const [kw, owner] of CORE) {
  const o = byUrl.get(owner);
  const ownHas = o && (norm(o.title).includes(kw) || norm(o.h1s[0] || '').includes(kw));
  const others = pages.filter((p) => p.url !== owner && !p.noindex && (norm(p.title).includes(kw) || norm(p.h1s[0] || '').includes(kw)));
  const leading = others.filter((p) => norm(p.title).startsWith(kw) && !['/knowledge/overseas/', '/articles/subscription-leak/'].includes(p.url));
  conflicts += leading.length;
  const verdict = !o ? '主承接页不存在' : leading.length ? `冲突 ${leading.length}` : others.length ? '有辅助页，无冲突' : '唯一';
  lines.push(`| ${kw} | ${owner} | ${ownHas ? '是' : '否（正文承接）'} | ${others.length ? others.slice(0, 6).map((p) => p.url).join('<br>') + (others.length > 6 ? `<br>…共 ${others.length} 个` : '') : '—'} | ${verdict} |`);
}
lines.push('', `冲突合计：**${conflicts}**。`, '');
lines.push('“机场推荐”类词的分工（2026-12-12 首页 SEO 专项指令）：首页承接“机场推荐”“机场猪猪”，title 以“机场推荐”开头；/recommend/ 承接“国内机场推荐”“2026/2027 机场推荐”与“机场排行榜”。两个页面的 title 都含“机场推荐”四个字，但意图不同：首页是原创内容门户，/recommend/ 是年度排行与比较；首页正文以“国内机场推荐”为锚文本链接到 /recommend/。品牌档案页的 title 用“{品牌}机场怎么样”，文章与专题不使用“机场推荐”作主词，`npm run audit:seo` 会对首页与 /recommend/ 以外含“机场推荐”的 title/H1 报错。', '');

// 标题相似度
const bigrams = (s) => { const t = norm(s); const set = new Set(); for (let i = 0; i + 2 <= t.length; i++) set.add(t.slice(i, i + 2)); return set; };
const idx = pages.filter((p) => !p.noindex && !/\/page\/\d+\/$/.test(p.url));
const tPairs = [];
for (let i = 0; i < idx.length; i++) for (let j = i + 1; j < idx.length; j++) {
  const a = bigrams(idx[i].title), b = bigrams(idx[j].title);
  let inter = 0; for (const x of a) if (b.has(x)) inter++;
  tPairs.push({ a: idx[i].url, b: idx[j].url, ta: idx[i].title, tb: idx[j].title, sim: inter / (a.size + b.size - inter) });
}
tPairs.sort((x, y) => y.sim - x.sim);
lines.push('## 二、标题相似度最高的 15 对（字符二元组 Jaccard）', '', '品牌档案页使用同一标题模板（“{品牌}机场怎么样？资料档案与套餐价格”），彼此相似度高属于模板结构，品牌名不同、搜索意图不同，不算蚕食；下表已排除“品牌档案 ↔ 品牌档案”。', '', '| 相似度 | 页面 A | 页面 B |', '| --- | --- | --- |');
for (const p of tPairs.filter((x) => !(typeOf(x.a) === '品牌档案' && typeOf(x.b) === '品牌档案')).slice(0, 15)) lines.push(`| ${p.sim.toFixed(2)} | ${p.a}<br>${p.ta} | ${p.b}<br>${p.tb} |`);
lines.push('');
lines.push('## 三、正文重复度最高的 10 对（5 字片段 Jaccard，文章与专题）', '', '| 重复度 | 页面 A | 页面 B |', '| --- | --- | --- |');
for (const p of stats.topPairs.slice(0, 10)) lines.push(`| ${p.jaccard} | ${p.a} | ${p.b} |`);
lines.push('', '阈值：0.20 以上会在 `npm run audit:articles` 中报警。当前最高值见上表第一行。', '');
lines.push('## 四、分页与重复入口', '', `- /articles/page/N/ 分页页面各自 canonical 指向自身，不指向第一页（Bing 与 Google 的通行做法），title 带“第 N 页”。`, `- 没有 /ranking/、/best-airports/、/top/ 一类与 /recommend/ 重复的入口；/author/kevin/ 301 到 /author/kelvin/。`, `- 站内搜索结果（/articles/?q=）在 robots.txt 中禁止抓取。`, '');
writeFileSync(join(ROOT, 'SEO-CANNIBALIZATION-REPORT.md'), lines.join('\n'));
console.log(`SEO-CONTENT-REGISTRY.json：${registry.length} 个可索引页面；SEO-CANNIBALIZATION-REPORT.md：核心词冲突 ${conflicts}`);
