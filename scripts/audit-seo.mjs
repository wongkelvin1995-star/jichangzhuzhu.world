// 技术 SEO 审计（基于 dist/）：Title/Description/Canonical/H1/robots/OG/结构化数据/sitemap/首页与推荐页的特殊规则。
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DIST } from './lib/serve.mjs';
import { allPages, SITE } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('audit-seo');
const pages = allPages();
const indexable = pages.filter((p) => !p.noindex && !p.url.startsWith('/404'));
const len = (s) => [...(s || '')].length;

// ---------- 每页基础检查 ----------
const dup = (key) => { const m = new Map(); for (const p of indexable) { const v = key(p); if (!v) continue; m.set(v, [...(m.get(v) || []), p.url]); } return [...m].filter(([, u]) => u.length > 1); };
for (const p of pages) {
  const isOk404 = p.url.startsWith('/404');
  if (!p.title) r.error(p.url, '缺少 <title>');
  else if (len(p.title) > 60) r.warn(p.url, `Title 偏长（${len(p.title)} 字符）：${p.title}`);
  if (!p.description) r.error(p.url, '缺少 meta description');
  else if (len(p.description) < 50 || len(p.description) > 170) r.warn(p.url, `Description 长度 ${len(p.description)}`);
  if (p.h1s.length !== 1) r.error(p.url, `H1 数量为 ${p.h1s.length}`);
  if (!isOk404) {
    if (p.canonical !== SITE + p.url) r.error(p.url, `canonical 不是自身地址：${p.canonical}`);
    if (!p.url.endsWith('/')) r.error(p.url, 'URL 不以 / 结尾');
  }
  if (!p.html.includes('lang="zh-CN"')) r.error(p.url, 'html lang 不是 zh-CN');
  if (!p.ogImage) r.error(p.url, '缺少 og:image');
  else if (p.ogImage.startsWith(SITE)) { const f = join(DIST, p.ogImage.slice(SITE.length)); if (!existsSync(f)) r.error(p.url, `og:image 文件不存在：${p.ogImage}`); }
  // 标题层级：正文不得从 H2 跳到 H4
  let prev = 1;
  for (const h of p.headings) { if (h.level > prev + 1 && h.level > 2) { r.warn(p.url, `标题跳级：H${prev} → H${h.level}（${h.text.slice(0, 20)}）`); break; } prev = h.level; }
  // 图片
  for (const img of p.imgs) {
    if (img.alt == null) r.error(p.url, `图片缺少 alt：${img.src}`);
    if (!img.width || !img.height) r.warn(p.url, `图片缺少宽高：${img.src}`);
    if (img.src?.startsWith('/') && !existsSync(join(DIST, decodeURI(img.src)))) r.error(p.url, `图片文件不存在：${img.src}`);
  }
  // 结构化数据
  for (const j of p.jsonld) {
    if (j.__error) { r.error(p.url, `JSON-LD 解析失败：${j.__error}`); continue; }
    const s = JSON.stringify(j);
    if (/AggregateRating|"Review"|ratingValue/.test(s)) r.error(p.url, 'JSON-LD 含评分/评论标记（本站禁止）');
  }
  if (!isOk404 && !p.noindex && p.jsonld.length === 0) r.warn(p.url, '没有结构化数据');
}
for (const [v, urls] of dup((p) => p.title)) r.error(urls.join(' , '), `Title 重复：${v}`);
for (const [v, urls] of dup((p) => p.description)) r.error(urls.join(' , '), `Description 重复：${v.slice(0, 30)}…`);
for (const [v, urls] of dup((p) => p.h1s[0])) r.error(urls.join(' , '), `H1 重复：${v}`);

// ---------- sitemap / robots ----------
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pageSet = new Set(pages.map((p) => SITE + p.url));
for (const l of locs) {
  if (!pageSet.has(l)) r.error('sitemap.xml', `收录了不存在的页面：${l}`);
  const p = pages.find((x) => SITE + x.url === l);
  if (p?.noindex) r.error('sitemap.xml', `收录了 noindex 页面：${l}`);
}
for (const p of indexable) if (!locs.includes(SITE + p.url)) r.error('sitemap.xml', `漏收可索引页面：${p.url}`);
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) r.error('robots.txt', '缺少 Sitemap 行');
if (/Disallow:\s*\/\s*$/m.test(robots)) r.error('robots.txt', '屏蔽了全站');
if (!existsSync(join(DIST, '_redirects'))) r.warn('_redirects', '缺少 _redirects');

// ---------- 首页：禁止大型排行、购买按钮、优惠码、价格表 ----------
const home = pages.find((p) => p.url === '/');
// 首页 SEO 专项指令（2026-12-12）：首页承接“机场推荐”“机场猪猪”
const HOME_TITLE = '机场推荐｜机场猪猪 - 好用的机场、性价比机场与原创网络知识分享';
const HOME_H1 = '机场猪猪｜机场推荐、网络知识与优质机场选购指南';
const HOME_SUB = '从读者的实际网络需求出发，探索好用的机场、发现高性价比套餐，分享值得了解的网络知识与上网工具。';
const HOME_DESC = '机场猪猪专注于机场推荐、便宜机场、高性价比机场、品牌套餐分析及科学上网知识，持续分享机场选购指南、节点线路、客户端知识与原创网络技术文章。';
if (home.title !== HOME_TITLE) r.error('/', `首页 Title 与指令不符：${home.title}`);
if (!home.title.startsWith('机场推荐')) r.error('/', '首页 Title 没有以“机场推荐”开头');
if (home.h1s.length !== 1 || home.h1s[0] !== HOME_H1) r.error('/', `首页 H1 与指令不符：${home.h1s.join(' / ')}`);
if (home.description !== HOME_DESC) r.error('/', `首页 Meta Description 与指令不符：${home.description}`);
if (!home.text.includes(HOME_SUB)) r.error('/', '首页副标题没有出现在静态 HTML 中');
const ogTitle = (home.html.match(/<meta property="og:title" content="([^"]*)"/) || [])[1];
const ogDesc = (home.html.match(/<meta property="og:description" content="([^"]*)"/) || [])[1];
if (ogTitle !== HOME_TITLE) r.error('/', `og:title 与 Title 不一致：${ogTitle}`);
if (ogDesc !== HOME_DESC) r.error('/', `og:description 与 Meta Description 不一致：${ogDesc}`);
const site = home.jsonld.flatMap((j) => j['@graph'] || [j]).find((n) => n['@type'] === 'WebSite');
if (!site || site.description !== HOME_DESC) r.error('/', 'WebSite 结构化数据的 description 与首页描述不一致');
// 介绍正文：静态 HTML 中完整存在（data-intro 段落），关键句都在
const introParas = [...home.html.matchAll(/<p[^>]*\sdata-intro[^>]*>([\s\S]*?)<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, ''));
const intro = introParas.join('');
for (const must of ['机场猪猪是一份专注于机场推荐', '在众多机场品牌中，机场猪猪重点关注', '无论您正在寻找便宜机场', '除了机场推荐，机场猪猪也持续分享', '机场猪猪不局限于特定年份', '机场猪猪，让机场推荐更简单，让网络知识更容易理解。']) {
  if (!intro.includes(must)) r.error('/', `首页介绍正文缺少：${must}`);
}
r.stat('首页介绍正文', `${introParas.length} 段，${(intro.match(/[一-鿿]/g) || []).length} 个汉字`);
// 关键词自然出现，不堆砌：“机场推荐”在首页正文出现次数与密度只做记录，超过 2% 提示
const kwCount = (home.text.match(/机场推荐/g) || []).length;
const density = kwCount * 4 / ((home.text.match(/[一-鿿]/g) || []).length || 1);
r.stat('首页“机场推荐”出现次数 / 字符占比', `${kwCount} / ${(density * 100).toFixed(2)}%`);
if (density > 0.02) r.warn('/', `“机场推荐”字符占比 ${(density * 100).toFixed(2)}%，注意不要堆砌`);
if (home.links.some((l) => /sponsored/.test(l.rel))) r.error('/', '首页出现推广链接');
if (/<table/i.test(home.main)) r.error('/', '首页出现表格（禁止大型价格表）');
if (/¥\s?\d/.test(home.text)) r.error('/', '首页出现价格数字');
// 文章标题/摘要里出现“购买”“优惠码”属于知识内容；这里检查的是购买按钮与具体优惠码
if (home.mainLinks.some((l) => /^https?:/.test(l.href || '') && !/jichangzhuzhu\.world/.test(l.href))) r.error('/', '首页正文出现外部链接（可能是品牌官网/购买链接）');
if (home.mainLinks.some((l) => !/^\/(articles|knowledge|network|clients|subscription|ai|security)\//.test(l.href || '') && /购买|下单|立即订阅|访问官网|领取/.test(l.text))) r.error('/', '首页出现购买类按钮');
if (/(优惠码|折扣码)[：:]\s*[A-Za-z0-9]{3,}/.test(home.text)) r.error('/', '首页出现具体优惠码');
const homeBrandLinks = home.mainLinks.filter((l) => /^\/providers\/[a-z0-9]+\/$/.test(l.href || ''));
if (homeBrandLinks.length > 12) r.warn('/', `首页品牌档案链接 ${homeBrandLinks.length} 个，注意不要变成品牌列表`);
if (!home.mainLinks.some((l) => l.href === '/recommend/')) r.error('/', '首页正文没有链接 /recommend/');

// ---------- /recommend/ 唯一承接 ----------
const rec = pages.find((p) => p.url === '/recommend/');
if (rec.title !== '国内机场推荐｜2026–2027机场综合排行与选购指南 - 机场猪猪') r.error('/recommend/', `Title 与指令不符：${rec.title}`);
if (rec.h1s[0] !== '国内机场推荐｜2026–2027年度主流机场综合评分、稳定节点与性价比选购指南') r.error('/recommend/', `H1 与指令不符：${rec.h1s[0]}`);
if (!/id="ranking"/.test(rec.html)) r.error('/recommend/', '缺少 #ranking 锚点');
// 分工：首页承接“机场推荐”，/recommend/ 承接“国内机场推荐”与“2026/2027 机场推荐”；其他页面不得把“机场推荐”放进 Title/H1
for (const p of indexable) {
  if (p.url === '/recommend/' || p.url === '/') continue;
  if (/国内机场推荐|机场推荐/.test(p.title) || /国内机场推荐|机场推荐/.test(p.h1s[0] || '')) r.error(p.url, `Title/H1 抢占“机场推荐”：${p.title}`);
}
if (/国内机场推荐/.test(home.title)) r.error('/', '首页 Title 使用了“国内机场推荐”（归 /recommend/）');

// ---------- 抓取与索引指令 ----------
for (const p of indexable) {
  if (/noindex|none/i.test(p.robots)) r.error(p.url, `可索引页面带 noindex：${p.robots}`);
  for (const l of p.links) {
    const internal = l.href && (l.href.startsWith('/') || l.href.startsWith(SITE)) && !l.href.startsWith('//');
    if (internal && /nofollow/.test(l.rel)) r.error(p.url, `站内链接带 nofollow：${l.href}`);
  }
}
const headers = readFileSync(join(DIST, '_headers'), 'utf8');
const xrt = [...headers.matchAll(/^(\/\S*)\s*\n(?:[ \t]+.*\n)*?[ \t]+X-Robots-Tag:\s*(.+)$/gm)].map((m) => ({ path: m[1], value: m[2].trim() }));
for (const x of xrt) if (/noindex/i.test(x.value) && !/\.(json|txt)$/.test(x.path)) r.error('_headers', `HTML 路径被 X-Robots-Tag 设为 noindex：${x.path}`);
r.stat('X-Robots-Tag 规则', xrt.map((x) => `${x.path} → ${x.value}`));
// noreferrer 不影响收录，这里只记录，不要求删除
r.stat('带 noreferrer 的链接', pages.reduce((s, p) => s + p.links.filter((l) => /noreferrer/.test(l.rel)).length, 0));
for (const bad of ['/ranking/', '/best-airports/', '/recommend/page/2/']) if (existsSync(join(DIST, bad, 'index.html'))) r.error(bad, '存在与 /recommend/ 重复的页面');
const header = (home.html.match(/<header[\s\S]*?<\/header>/i) || [''])[0];
if (!/href="\/recommend\/"/.test(header)) r.error('导航', '主导航没有直接链接 /recommend/');

// ---------- 推广链接属性 ----------
let aff = 0;
for (const p of pages) for (const l of p.links) {
  if (!/sponsored/.test(l.rel)) continue;
  aff++;
  if (!/nofollow/.test(l.rel)) r.error(p.url, `推广链接缺少 nofollow：${l.href}`);
  if (!p.url.startsWith('/recommend/') && !p.url.startsWith('/providers/')) r.error(p.url, '推广链接出现在推荐页与品牌档案以外的页面');
}

// ---------- 全站禁用表述（引号内引用规则、前面带否定词的不算） ----------
const BANNED = ['实测', '亲测', '长期使用', '我们测试', '本站测试', '独立评测', '第三方推荐', '客观中立', '资深', '权威', '专家', '最好的机场', '绝对安全', '100% 稳定', '永不跑路', '无法被检测', '保证解锁'];
let bannedHits = 0;
for (const p of pages) for (const w of BANNED) {
  let i = p.text.indexOf(w);
  while (i >= 0) {
    const before = p.text.slice(Math.max(0, i - 8), i);
    const quoted = p.text[i - 1] === '“' || p.text[i - 1] === '「';
    if (!quoted && !/不|非|没有|禁止/.test(before)) { r.error(p.url, `出现禁用表述「${w}」：…${p.text.slice(Math.max(0, i - 20), i + 20)}…`); bannedHits++; }
    i = p.text.indexOf(w, i + 1);
  }
}
r.stat('禁用表述（非引用、非否定）', bannedHits);

// ---------- 分页自引用 ----------
for (const p of pages.filter((x) => /\/page\/\d+\/$/.test(x.url))) if (p.canonical !== SITE + p.url) r.error(p.url, '分页 canonical 未自引用');

r.stat('页面总数', pages.length);
r.stat('可索引页面', indexable.length);
r.stat('sitemap 收录', locs.length);
r.stat('推广链接数量', aff);
r.finish();
