// 文章与专题审计（基于 src/content/**/*.md）：篇幅、禁用词、结构、合规提示、链接规则、FAQ、重复度、40 篇规划覆盖。
import { readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/serve.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('audit-articles');
const BANNED = ['实测', '亲测', '长期使用', '我们测试', '本站测试', '独立评测', '第三方推荐', '客观中立', '资深', '权威', '专家', '最好的机场', '绝对安全', '100% 稳定', '100%稳定', '永不跑路', '无法被检测', '保证解锁', '据统计', '调查显示'];
const BRAND_SLUGS = new Set(JSON.parse(readFileSync(join(ROOT, 'src/data/providers.json'), 'utf8')).brands.map((b) => b.slug));

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const fm = m[1];
  const body = m[2];
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*(.+)$`, 'm')) || [])[1]?.trim().replace(/^['"]|['"]$/g, '') ?? null;
  const faqQs = [...fm.matchAll(/^\s*-\s*q:\s*(.+)$/gm)].map((x) => x[1].trim().replace(/^['"]|['"]$/g, ''));
  const faqGroups = [...fm.matchAll(/^\s*group:\s*(.+)$/gm)].map((x) => x[1].trim());
  return { raw, fm, body, get, faqQs, faqGroups };
}
const count = (s) => {
  const t = s.replace(/```[\s\S]*?```/g, '').replace(/\]\([^)]*\)/g, ']').replace(/<[^>]+>/g, '');
  return (t.match(/[\u4e00-\u9fff]/g) || []).length + (t.match(/[A-Za-z0-9]+(?:[.\-][A-Za-z0-9]+)*/g) || []).length;
};

const docs = [];
for (const dir of ['topics', 'articles']) {
  for (const f of readdirSync(join(ROOT, 'src/content', dir)).filter((x) => x.endsWith('.md'))) {
    const p = parse(join(ROOT, 'src/content', dir, f));
    const id = f.replace(/\.md$/, '');
    const url = dir === 'topics' ? p.get('url') : `/articles/${id}/`;
    docs.push({ dir, id, url, ...p, title: p.get('title'), h1: p.get('h1'), description: p.get('description'), keyword: p.get('keyword'), kind: p.get('kind'), plan: p.get('plan') ? +p.get('plan') : null, words: count(p.body) });
  }
}

for (const d of docs) {
  const where = d.url;
  // 篇幅
  const [lo, hi] = d.kind === 'hub' ? [800, 1500] : d.dir === 'topics' ? [1500, 2500] : [1200, 2000];
  if (d.words < lo || d.words > hi) r.warn(where, `篇幅 ${d.words} 字，建议 ${lo}–${hi}`);
  // 禁用词（正文与 frontmatter 都查）
  for (const w of BANNED) if (d.raw.includes(w)) r.error(where, `出现禁用表述「${w}」`);
  if (/凯文[^。！？\n]{0,20}[他她]/.test(d.body)) r.warn(where, '凯文附近出现“他/她”，请确认没有用性别代词指代作者');
  // 结构
  if (/^#\s/m.test(d.body)) r.error(where, '正文含 H1');
  const h2 = (d.body.match(/^##\s/gm) || []).length;
  if (h2 < 4 || h2 > 8) r.warn(where, `H2 章节 ${h2} 个（建议 4–8）`);
  if (!d.body.includes('请遵守所在地法律法规及相关服务条款')) r.warn(where, '缺少合规提示');
  // 敏感信息
  for (const m of d.raw.matchAll(/token=([^\s)\]"'`]+)/g)) if (!/^\*+$/.test(m[1])) r.error(where, `疑似未打码的 token：${m[0]}`);
  if (/\b[a-f0-9]{32,}\b/i.test(d.body)) r.warn(where, '正文出现长串十六进制，确认不是密钥或订阅 token');
  // 链接规则
  const links = [...d.body.matchAll(/\[([^\]]+)\]\((\/[^)\s]*)\)/g)].map((m) => ({ text: m[1], href: m[2] }));
  const seen = new Map();
  for (const l of links) seen.set(l.href, (seen.get(l.href) || 0) + 1);
  for (const [h, n] of seen) if (n > 1) r.warn(where, `同一目标链接 ${n} 次：${h}`);
  if (seen.has(d.url)) r.warn(where, '链接到自身');
  const brandLinks = [...seen.keys()].filter((h) => { const m = h.match(/^\/providers\/([a-z0-9]+)\/$/); return m && BRAND_SLUGS.has(m[1]); });
  if (brandLinks.length > 4) r.warn(where, `品牌链接 ${brandLinks.length} 个（上限 4）`);
  if (/\]\(https?:\/\/[^)]*(aff|code=|invite)/i.test(d.body)) r.error(where, '正文出现推广链接');
  // 主词规则
  if (/机场推荐/.test(`${d.title}${d.h1}${d.keyword}`)) r.error(where, 'title/h1/keyword 含“机场推荐”（只能由 /recommend/ 承接）');
  if (d.title === d.h1) r.warn(where, 'title 与 h1 完全相同');
  // 封面
  if (!existsSync(join(ROOT, 'public/images/covers', `${d.id}.webp`))) r.warn(where, '缺少封面图（运行 npm run images）');
}

// 唯一性
for (const key of ['title', 'h1', 'description', 'keyword']) {
  const m = new Map();
  for (const d of docs) { const v = d[key]; if (v) m.set(v, [...(m.get(v) || []), d.url]); }
  for (const [v, urls] of m) if (urls.length > 1) r.error(urls.join(' , '), `${key} 重复：${v}`);
}

// FAQ：内容页 + 推荐页 + 方法页
const extra = [
  ...JSON.parse(readFileSync(join(ROOT, 'src/data/recommend-faq.json'), 'utf8')).map((f) => ({ q: f.q, group: f.group || '国内机场推荐与选购', url: '/recommend/' })),
  ...Object.entries(JSON.parse(readFileSync(join(ROOT, 'src/data/page-faq.json'), 'utf8'))).flatMap(([k, list]) => list.map((f) => ({ q: f.q, group: k === 'value' ? '套餐价格与流量' : '国内机场推荐与选购', url: k === 'value' ? '/topics/value/' : '/assessment/' }))),
];
const faqs = [...docs.flatMap((d) => d.faqQs.map((q, i) => ({ q, group: d.faqGroups[i], url: d.url }))), ...extra];
const qm = new Map();
for (const f of faqs) qm.set(f.q, [...(qm.get(f.q) || []), f.url]);
for (const [q, urls] of qm) if (urls.length > 1) r.error(urls.join(' , '), `FAQ 问题重复：${q}`);
const groups = {};
for (const f of faqs) groups[f.group] = (groups[f.group] || 0) + 1;
const QUOTA = { 网络基础知识: 10, 国内机场推荐与选购: 10, 套餐价格与流量: 10, 客户端及订阅知识: 10, AI工具知识: 8, 安全风险与防欺骗: 12 };
for (const [g, q] of Object.entries(QUOTA)) if ((groups[g] || 0) < q) r.warn('FAQ', `分组「${g}」${groups[g] || 0} 题，少于配额 ${q}`);
if (faqs.length < 60) r.error('FAQ', `FAQ 合计 ${faqs.length} 题，少于 60`);

// 重复度：5 字片段 Jaccard
const shingles = (s) => { const t = s.replace(/```[\s\S]*?```/g, '').replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, ''); const set = new Set(); for (let i = 0; i + 5 <= t.length; i++) set.add(t.slice(i, i + 5)); return set; };
const sh = docs.map((d) => shingles(d.body));
const pairs = [];
for (let i = 0; i < docs.length; i++) for (let j = i + 1; j < docs.length; j++) {
  let inter = 0; for (const x of sh[i]) if (sh[j].has(x)) inter++;
  const jac = inter / (sh[i].size + sh[j].size - inter);
  pairs.push({ a: docs[i].url, b: docs[j].url, jaccard: +jac.toFixed(3) });
}
pairs.sort((a, b) => b.jaccard - a.jaccard);
for (const p of pairs.filter((x) => x.jaccard >= 0.2)) r.warn(`${p.a} ↔ ${p.b}`, `正文重复度 ${p.jaccard}`);

// 40 篇规划
const plans = new Set(docs.map((d) => d.plan).filter(Boolean));
const missing = Array.from({ length: 40 }, (_, i) => i + 1).filter((n) => !plans.has(n));
if (missing.length) r.warn('40 篇规划', `尚未上线的编号：${missing.join('、')}`);

r.stat('专题页', docs.filter((d) => d.dir === 'topics').length);
r.stat('原创文章', docs.filter((d) => d.dir === 'articles').length);
r.stat('40 篇规划已上线', `${plans.size}/40`);
r.stat('FAQ 合计', faqs.length);
r.stat('FAQ 分组', groups);
r.stat('最高正文重复度', pairs[0] ? `${pairs[0].jaccard}（${pairs[0].a} ↔ ${pairs[0].b}）` : '—');
writeFileSync(join(ROOT, 'reports/article-stats.json'), JSON.stringify({ docs: docs.map(({ raw, fm, body, get, ...x }) => x), topPairs: pairs.slice(0, 30), faqGroups: groups }, null, 1));
r.finish();
