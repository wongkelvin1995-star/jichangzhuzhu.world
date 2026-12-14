// 生成 SEO-KEYWORD-CLUSTERS.csv 与 SEO-KEYWORD-MAP.md。
// 承接状态按构建产物实际检查：页面是否存在、是否可索引、页面文字是否出现该词。不含任何搜索量数据。
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';
import { CLUSTERS } from './lib/keywords-data.mjs';

const pages = new Map(allPages().map((p) => [p.url, p]));
const norm = (s) => (s || '').toLowerCase().replace(/[\s·・\-_]/g, '');

// 每个 URL 的主关键词：Markdown frontmatter 的 keyword + 模板页的固定主词
const OWNER = new Map([
  ['/', '机场猪猪'], ['/recommend/', '国内机场推荐'], ['/providers/', '机场品牌大全'], ['/assessment/', '机场综合评分'],
  ['/pricing/', '机场价格'], ['/topics/value/', '性价比机场'], ['/articles/', '全部原创文章'],
]);
for (const dir of ['topics', 'articles']) {
  for (const f of readdirSync(join(ROOT, 'src/content', dir)).filter((x) => x.endsWith('.md'))) {
    const fm = readFileSync(join(ROOT, 'src/content', dir, f), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1];
    const kw = (fm.match(/^keyword:\s*(.+)$/m) || [])[1]?.trim().replace(/^['"]|['"]$/g, '');
    const url = dir === 'topics' ? (fm.match(/^url:\s*(.+)$/m) || [])[1].trim() : `/articles/${f.replace(/\.md$/, '')}/`;
    if (kw) OWNER.set(url, kw);
  }
}
const providers = JSON.parse(readFileSync(join(ROOT, 'src/data/providers.json'), 'utf8'));
for (const b of providers.brands) OWNER.set(`/providers/${b.slug}/`, `${b.name}机场`);

function intentOf(k) {
  if (/官网|入口|下载|官方/.test(k)) return '导航型';
  if (/推荐|排行|排名|榜|哪家|哪个|怎么选|对比|便宜|性价比|划算|怎么样|好用/.test(k)) return '商业调查型';
  return '信息型';
}
const HEAD = new Set(['国内机场推荐', '机场推荐', '科学上网', '魔法梯子', 'ChatGPT', 'Claude', 'Gemini', 'DeepSeek', 'AI工具', 'Clash', '梯子', '网络知识', '原生IP', '机场排行榜', '免费节点', '免费机场']);
function riskOf(k, cluster) {
  if (HEAD.has(k)) return '高';
  if (cluster === '品牌长尾' || k.length >= 9) return '低';
  return '中';
}

const rows = [];
const seen = new Map();
const problems = [];
for (const c of CLUSTERS) {
  if (c.items.length !== c.quota) problems.push(`分组「${c.name}」有 ${c.items.length} 个词，应为 ${c.quota} 个`);
  for (const [keyword, url, src] of c.items) {
    if (seen.has(keyword)) problems.push(`关键词重复：${keyword}（${seen.get(keyword)} / ${c.name}）`);
    seen.set(keyword, c.name);
    const path = url.split('#')[0];
    const page = pages.get(path);
    const owner = OWNER.get(path) === keyword || (url.includes('#') && keyword === '年度机场排行榜');
    let status;
    if (!page) status = '规划中（页面未上线）';
    else if (page.noindex) status = '页面不可索引';
    else {
      const hay = norm([page.title, page.h1s.join(' '), page.description, page.text].join(' '));
      const k1 = norm(keyword);
      const covered = hay.includes(k1) || hay.includes(k1.replace(/机场/g, ''));
      // 去掉问法后缀，再按“和/与”拆开，检查核心成分是否都出现在页面上
      const core = k1.replace(/(是什么意思|是什么|怎么样|怎么选|怎么办|怎么看|怎么算|怎么获取|怎么下载|怎么开|怎么判断|有哪些|的区别|区别|推荐|吗|靠谱的|好用的|稳定的)/g, ' ');
      const parts = core.split(/[ 和与]+/).filter((x) => x.length >= 2);
      const coreCovered = parts.length > 0 && parts.every((x) => hay.includes(x));
      status = owner ? '已上线·主承接' : covered ? '已上线·页面含该词' : coreCovered ? '已上线·页面含核心词' : '已上线·相关主题（页面未出现该词）';
    }
    rows.push({
      keyword, cluster: c.name, intent: intentOf(keyword), url,
      priority: owner || HEAD.has(keyword) ? 'P1' : c.name === '品牌长尾' || keyword.length >= 9 ? 'P3' : 'P2',
      source: src || '页面主题扩展', risk: riskOf(keyword, c.name), status,
    });
  }
}
const total = rows.length;
if (total !== 400) problems.push(`关键词总数 ${total}，应为 400`);

const csvCell = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const header = ['keyword', 'cluster', 'intent', 'url', 'priority', 'source', 'competition_risk', 'status'];
const csv = '﻿' + [header.join(','), ...rows.map((r) => [r.keyword, r.cluster, r.intent, r.url, r.priority, r.source, r.risk, r.status].map(csvCell).join(','))].join('\n') + '\n';
writeFileSync(join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv'), csv);

// ---------- SEO-KEYWORD-MAP.md ----------
const byUrl = new Map();
for (const r of rows) { const u = r.url.split('#')[0]; if (!byUrl.has(u)) byUrl.set(u, []); byUrl.get(u).push(r); }
const count = (s) => rows.filter((r) => r.status === s).length;
const md = [];
md.push('# SEO-KEYWORD-MAP · 关键词与承接页面对照', '');
md.push(`生成时间：${new Date().toISOString().slice(0, 10)}（由 \`npm run keywords\` 根据构建产物生成）`, '');
md.push('> 本表不含搜索量：本站没有 Bing Webmaster Tools 或关键词工具的账户数据。“竞争风险”是编辑估计（词越短、越通用越高），不是工具测量值。排名目标（前十）不作保证。', '');
md.push('## 汇总', '');
md.push(`| 项目 | 数量 |`, `| --- | --- |`);
md.push(`| 关键词总数 | ${total} |`, `| 分组数 | ${CLUSTERS.length} |`, `| 承接 URL 数 | ${byUrl.size} |`);
for (const s of ['已上线·主承接', '已上线·页面含该词', '已上线·页面含核心词', '已上线·相关主题（页面未出现该词）', '规划中（页面未上线）', '页面不可索引']) md.push(`| ${s} | ${count(s)} |`);
md.push('', '口径：“页面含该词”= 页面标题、H1、描述或正文出现完整词组；“页面含核心词”= 去掉“是什么/怎么选/推荐”等问法后，核心词都出现在页面上；“相关主题”= 页面主题相关但没有出现该词，列为后续补充对象。');
md.push('');
md.push('## 分组配额', '', '| 分组 | 关键词数 | 主要承接页面 |', '| --- | --- | --- |');
for (const c of CLUSTERS) {
  const urls = [...new Set(c.items.map((i) => i[1].split('#')[0]))];
  md.push(`| ${c.name} | ${c.items.length} | ${urls.slice(0, 6).join('、')}${urls.length > 6 ? ` 等 ${urls.length} 个` : ''} |`);
}
md.push('', '## 核心词归属（Keyword Authority Mapping）', '', '| 主关键词 | 唯一主承接 URL | 页面 Title |', '| --- | --- | --- |');
for (const [u, k] of OWNER) { if (!pages.has(u) || u.startsWith('/providers/') && u !== '/providers/') continue; md.push(`| ${k} | ${u} | ${pages.get(u).title} |`); }
md.push('', '品牌档案页的主词为“品牌名 + 机场”，共 34 个，见 /providers/{slug}/。', '');
md.push('## 按承接页面列出', '');
for (const [u, list] of [...byUrl].sort((a, b) => b[1].length - a[1].length)) {
  md.push(`### ${u}（${list.length} 个）`, '', list.map((r) => `${r.keyword}${r.status.includes('未出现') ? '（待补充）' : r.status.includes('规划中') ? '（规划中）' : ''}`).join('、'), '');
}
if (problems.length) md.push('## 生成时发现的问题', '', ...problems.map((p) => `- ${p}`), '');
writeFileSync(join(ROOT, 'SEO-KEYWORD-MAP.md'), md.join('\n'));
console.log(`关键词 ${total} 个，${CLUSTERS.length} 组；主承接 ${count('已上线·主承接')}，页面含该词 ${count('已上线·页面含该词')}，含核心词 ${count('已上线·页面含核心词')}，相关主题 ${count('已上线·相关主题（页面未出现该词）')}，规划中 ${count('规划中（页面未上线）')}`);
if (problems.length) { console.log('问题：\n' + problems.join('\n')); process.exitCode = 1; }
