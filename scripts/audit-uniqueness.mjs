// 差异化检查：把本站首页介绍、/recommend/ 正文与 42 篇文章 / 专题，和同级目录里的其他博客项目比对文字重合度。
// 方法：只取汉字，按 8 字滑动窗口切片，计算“本站文本的切片有多少比例出现在某个同级站点里”（包含率）。
// 同级站点取：src/pages/index.astro、src/content/**/*.md(x)、dist/index.html（若存在）。
// 用法：node scripts/audit-uniqueness.mjs            检查本站
//       node scripts/audit-uniqueness.mjs --text 文件  逐句检查一段待用文字（不写报告）
// 同级目录不存在时跳过，不报错。
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { ROOT } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';

const N = 8;
const PARENT = dirname(ROOT);
const SELF = basename(ROOT);
const cjk = (s) => (s.match(/[一-鿿]/g) || []).join('');
const shingles = (s) => { const t = cjk(s); const set = new Set(); for (let i = 0; i + N <= t.length; i++) set.add(t.slice(i, i + N)); return set; };
const walk = (d, out = []) => {
  if (!existsSync(d)) return out;
  for (const e of readdirSync(d, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
    const p = join(d, e.name);
    if (e.isDirectory()) walk(p, out); else if (/\.(md|mdx)$/.test(e.name)) out.push(p);
  }
  return out;
};
function siteText(dir) {
  const files = [join(dir, 'src/pages/index.astro'), join(dir, 'dist/index.html'), ...walk(join(dir, 'src/content'))].filter((f) => existsSync(f) && statSync(f).size < 3e6);
  return files.map((f) => readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')).join('\n');
}
const siblings = existsSync(PARENT) ? readdirSync(PARENT, { withFileTypes: true }).filter((e) => e.isDirectory() && e.name !== SELF && !e.name.startsWith('.')).map((e) => e.name) : [];

// ---------- 逐句模式 ----------
const ti = process.argv.indexOf('--text');
if (ti > -1) {
  const text = readFileSync(process.argv[ti + 1], 'utf8');
  const sentences = text.split(/(?<=[。！？])/).map((x) => x.trim()).filter((x) => cjk(x).length >= N);
  const sets = siblings.map((s) => ({ s, set: shingles(siteText(join(PARENT, s))) }));
  for (const sen of sentences) {
    const sh = shingles(sen);
    let best = { s: '-', c: 0 };
    for (const { s, set } of sets) { let k = 0; for (const x of sh) if (set.has(x)) k++; const c = k / sh.size; if (c > best.c) best = { s, c }; }
    console.log(`${(best.c * 100).toFixed(0).padStart(3)}%  ${best.s.padEnd(26)} ${sen.slice(0, 60)}`);
  }
  process.exit(0);
}

// ---------- 全站模式 ----------
const r = reporter('audit-uniqueness');
if (!siblings.length) { r.stat('同级项目', 0); r.info('-', '没有同级项目，跳过'); r.finish(); process.exit(0); }
const pages = new Map(allPages().map((p) => [p.url, p]));
const home = pages.get('/');
// 首页介绍正文 = 带 data-intro 属性的段落
const introHtml = [...home.html.matchAll(/<p[^>]*\sdata-intro[^>]*>([\s\S]*?)<\/p>/g)].map((m) => m[1]).join('\n');
const docs = [];
if (introHtml) docs.push({ id: '首页介绍正文', text: introHtml.replace(/<[^>]+>/g, '') });
else r.warn('/', '没有找到首页介绍正文（data-intro 段落）');
// 首页其余可见文字（不含介绍正文），单独比对
docs.push({ id: '首页其余文字', text: home.text.replace(introHtml.replace(/<[^>]+>/g, ''), '') });
docs.push({ id: '/recommend/', text: pages.get('/recommend/').text });
for (const dir of ['topics', 'articles']) for (const f of readdirSync(join(ROOT, 'src/content', dir)).filter((x) => x.endsWith('.md'))) {
  docs.push({ id: `${dir}/${f}`, text: readFileSync(join(ROOT, 'src/content', dir, f), 'utf8').replace(/^---[\s\S]*?---/, '') });
}
const docSh = docs.map((d) => ({ ...d, sh: shingles(d.text), best: { s: '-', c: 0 } }));
let scanned = 0;
for (const s of siblings) {
  const text = siteText(join(PARENT, s));
  if (cjk(text).length < 200) continue;
  scanned++;
  const set = shingles(text);
  for (const d of docSh) { let k = 0; for (const x of d.sh) if (set.has(x)) k++; const c = d.sh.size ? k / d.sh.size : 0; if (c > d.best.c) d.best = { s, c }; }
}
for (const d of docSh) {
  const pct = Math.round(d.best.c * 100);
  if (d.best.c >= 0.3) r.error(d.id, `与 ${d.best.s} 的文字重合 ${pct}%`);
  else if (d.best.c >= 0.15) r.warn(d.id, `与 ${d.best.s} 的文字重合 ${pct}%`);
}
docSh.sort((a, b) => b.best.c - a.best.c);
r.stat('同级项目（有中文内容）', scanned);
r.stat('比对文本', docSh.length);
r.stat('首页介绍正文最高重合', introHtml ? `${Math.round(docSh.find((d) => d.id === '首页介绍正文').best.c * 100)}%（${docSh.find((d) => d.id === '首页介绍正文').best.s}）` : '—');
r.stat('重合最高的 5 个', docSh.slice(0, 5).map((d) => `${d.id} ${Math.round(d.best.c * 100)}% ${d.best.s}`));
r.stat('口径', '8 字汉字切片包含率；≥15% 警告，≥30% 错误');
r.finish();
