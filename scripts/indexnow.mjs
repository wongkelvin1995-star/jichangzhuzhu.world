// IndexNow 增量提交：只提交内容真实变化的、已在 sitemap 中的 URL。
//   node scripts/indexnow.mjs            预演（默认）：列出将要提交的 URL，不发任何请求
//   node scripts/indexnow.mjs --submit   正式提交：先核对线上密钥文件，再提交；成功后才更新状态
// 内容指纹去掉了“页面更新/最后更新”这类日期文字与构建产物路径，避免只改日期就被当作更新。
// IndexNow 只是通知搜索引擎，不保证收录或排名。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { ROOT, DIST } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';

const cfg = JSON.parse(readFileSync(join(ROOT, 'indexnow.config.json'), 'utf8'));
const STATE = join(ROOT, 'reports/indexnow-state.json');
const LOG = join(ROOT, 'reports/indexnow-log.json');
const submit = process.argv.includes('--submit');

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const fingerprint = (p) => createHash('sha256').update(
  [p.title, p.description, p.canonical, p.text
    .replace(/(页面更新|最后更新|更新于|更新日期|资料时间)[:：]?\s*\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日/g, '')
    .replace(/\d{4}-\d{2}-\d{2}T[\d:.]+Z?/g, '')].join('\n'),
).digest('hex').slice(0, 20);

const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : { submitted: {} };
const now = {};
const changed = [];
for (const p of allPages()) {
  const url = `https://${cfg.host}${p.url}`;
  if (!inSitemap.has(url)) continue;
  now[url] = fingerprint(p);
  if (state.submitted[url] !== now[url]) changed.push(url);
}
console.log(`sitemap URL ${inSitemap.size} 个；与上次成功提交相比内容有变化 ${changed.length} 个`);
for (const u of changed.slice(0, 20)) console.log('  ', u);
if (changed.length > 20) console.log(`   …共 ${changed.length} 个`);

if (!submit) {
  console.log('\n预演模式：没有发送任何请求。站点上线、密钥文件可访问且得到授权后，再用 --submit 提交。');
  process.exit(0);
}
if (!changed.length) { console.log('没有需要提交的 URL。'); process.exit(0); }

// 1) 核对线上密钥文件
let keyOk = false;
try {
  const res = await fetch(cfg.keyLocation, { redirect: 'follow' });
  const body = (await res.text()).trim();
  keyOk = res.ok && body === cfg.key;
  console.log(`密钥文件 ${cfg.keyLocation}：HTTP ${res.status}，内容${body === cfg.key ? '一致' : '不一致'}`);
} catch (e) {
  console.log(`密钥文件无法访问：${e.message}`);
}
if (!keyOk) { console.log('密钥文件未通过核对，停止提交。'); process.exit(1); }

// 2) 提交（每批最多 10000 个）
const log = existsSync(LOG) ? JSON.parse(readFileSync(LOG, 'utf8')) : [];
const res = await fetch(cfg.endpoint, {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: cfg.host, key: cfg.key, keyLocation: cfg.keyLocation, urlList: changed.slice(0, 10000) }),
});
const entry = { at: new Date().toISOString(), endpoint: cfg.endpoint, count: Math.min(changed.length, 10000), status: res.status, statusText: res.statusText, urls: changed.slice(0, 10000) };
log.push(entry);
writeFileSync(LOG, JSON.stringify(log, null, 1));
console.log(`IndexNow 返回 HTTP ${res.status} ${res.statusText}`);
// 200 = 已接收；202 = 已接收、密钥待验证。其余视为失败，不更新状态。
if (res.status === 200 || res.status === 202) {
  for (const u of changed.slice(0, 10000)) state.submitted[u] = now[u];
  state.lastSubmit = entry.at;
  writeFileSync(STATE, JSON.stringify(state, null, 1));
  console.log('已更新提交状态。提醒：提交成功只代表通知已送达，不代表已收录。');
} else {
  process.exitCode = 1;
}
