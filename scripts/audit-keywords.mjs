// 关键词审计：400 词与 10 组配额、承接 URL 存在且可索引、核心词归属唯一、相互竞争（蚕食）检查。
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';
import { CLUSTERS } from './lib/keywords-data.mjs';

const r = reporter('audit-keywords');
const csv = readFileSync(join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv'), 'utf8').replace(/^﻿/, '').trim().split(/\r?\n/);
const head = csv[0].split(',');
const rows = csv.slice(1).map((line) => {
  const cells = []; let cur = ''; let q = false;
  for (const ch of line) { if (ch === '"') q = !q; else if (ch === ',' && !q) { cells.push(cur); cur = ''; } else cur += ch; }
  cells.push(cur);
  return Object.fromEntries(head.map((h, i) => [h, cells[i]]));
});
const pages = new Map(allPages().map((p) => [p.url, p]));

// 数量与配额
if (rows.length !== 400) r.error('CSV', `关键词 ${rows.length} 个（应为 400）`);
const dup = rows.map((x) => x.keyword).filter((k, i, a) => a.indexOf(k) !== i);
if (dup.length) r.error('CSV', `重复关键词：${[...new Set(dup)].join('、')}`);
for (const c of CLUSTERS) {
  const n = rows.filter((x) => x.cluster === c.name).length;
  if (n !== c.quota) r.error(c.name, `关键词 ${n} 个，配额 ${c.quota}`);
}

// 承接 URL
const status = {};
for (const x of rows) {
  status[x.status] = (status[x.status] || 0) + 1;
  if (x.status === '规划中') continue;
  const p = pages.get(x.url.split('#')[0]);
  if (!p) { r.error(x.keyword, `承接 URL 不存在：${x.url}`); continue; }
  if (p.noindex) r.error(x.keyword, `承接 URL 为 noindex：${x.url}`);
}

// 核心词归属（Keyword Authority Mapping）
const AUTH = {
  国内机场推荐: '/recommend/', 机场推荐: '/', 机场猪猪: '/', '2026机场推荐': '/recommend/', '2027机场推荐': '/recommend/', 机场排行榜: '/recommend/', 机场品牌大全: '/providers/', 机场测评: '/assessment/',
  机场价格: '/pricing/', 性价比机场: '/topics/value/', 网络知识: '/knowledge/', 科学上网: '/knowledge/internet/', 翻墙: '/knowledge/internet/',
  魔法上网: '/knowledge/magic/', 稳定节点: '/network/stable-nodes/', 'Clash节点': '/clients/clash/', 订阅链接: '/subscription/',
  IPLC: '/network/dedicated-lines/', IEPL: '/network/dedicated-lines/', 原生IP: '/network/ip/', AI工具: '/ai/', 跑路机场: '/security/provider-risk/',
};
for (const [kw, url] of Object.entries(AUTH)) {
  const row = rows.find((x) => x.keyword === kw);
  if (row && row.url.split('#')[0] !== url) r.error(kw, `核心词归属 ${row.url}，规定为 ${url}`);
  // 蚕食：其他页面 title 或 H1 以该核心词开头
  for (const [u, p] of pages) {
    if (u === url || p.noindex) continue;
    const t = p.title.replace(/ - 机场猪猪$/, '');
    if (!(t.startsWith(kw) || (p.h1s[0] || '').startsWith(kw))) continue;
    // 已人工复核：以核心词开头但承接的是另一个独立长尾词，主题与归属页不同
    const REVIEWED = { '/knowledge/overseas/': '翻墙出海', '/articles/subscription-leak/': '订阅链接泄露' };
    if (REVIEWED[u] && t.startsWith(REVIEWED[u])) r.info(u, `以「${kw}」开头，承接独立长尾词「${REVIEWED[u]}」（已复核）`);
    else r.warn(u, `title/H1 以核心词「${kw}」开头（归属页 ${url}）`);
  }
}
const rec = rows.filter((x) => /机场推荐/.test(x.keyword) && x.status !== '规划中');
// 分工：“机场推荐”本词归首页；其余含“机场推荐”的长尾词归 /recommend/
for (const x of rec) if (!(x.keyword === '机场推荐' ? x.url === '/' : x.url.startsWith('/recommend/'))) r.error(x.keyword, `含“机场推荐”的词分配到了 ${x.url}`);

// 主承接页面的 title 中出现主词
const owners = rows.filter((x) => x.status === '已上线·主承接');
let inTitle = 0;
for (const x of owners) { const p = pages.get(x.url.split('#')[0]); if (p && (p.title.includes(x.keyword) || (p.h1s[0] || '').includes(x.keyword))) inTitle++; }

r.stat('关键词', rows.length);
r.stat('分组', CLUSTERS.length);
r.stat('状态分布', status);
r.stat('主承接词出现在 title/H1', `${inTitle}/${owners.length}`);
r.stat('说明', '本站没有搜索量数据；priority 与 competition_risk 是编辑判断，不是工具数据');
r.finish();
