// 链接审计：站内链接是否指向真实页面与真实锚点；静态资源是否存在；外部链接清单。
// 加 --external 时对外部链接发 HEAD/GET 请求（需要联网，结果只代表当时）。
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST } from './lib/serve.mjs';
import { allPages, SITE } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('audit-links');
const pages = allPages();
const byUrl = new Map(pages.map((p) => [p.url, p]));
const ids = new Map(pages.map((p) => [p.url, new Set([...p.html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const external = new Map();
let internal = 0;
const inbound = new Map(pages.map((p) => [p.url, 0]));

for (const p of pages) {
  for (const l of p.links) {
    const href = l.href;
    if (!href || href.startsWith('mailto:')) continue;
    if (/^https?:\/\//.test(href) && !href.startsWith(SITE)) {
      if (!external.has(href)) external.set(href, new Set());
      external.get(href).add(p.url);
      if (l.target === '_blank' && !/noopener/.test(l.rel)) r.warn(p.url, `新窗口外链缺少 noopener：${href}`);
      continue;
    }
    internal++;
    const u = new URL(href, SITE + p.url);
    const path = decodeURI(u.pathname);
    if (path !== '/' && !path.endsWith('/') && !/\.[a-z0-9]+$/i.test(path)) r.error(p.url, `站内链接缺少结尾斜杠：${href}`);
    const target = byUrl.get(path);
    if (!target) {
      if (!existsSync(join(DIST, path))) r.error(p.url, `站内链接指向不存在的页面：${href}`);
      continue;
    }
    if (target.noindex && !path.startsWith('/404')) r.warn(p.url, `链接到 noindex 页面：${href}`);
    if (u.hash) { const id = decodeURIComponent(u.hash.slice(1)); if (id && !ids.get(path).has(id)) r.error(p.url, `锚点不存在：${href}`); }
    if (path !== p.url) inbound.set(path, (inbound.get(path) || 0) + 1);
  }
}
for (const [u, n] of inbound) if (n === 0 && !u.startsWith('/404')) r.warn(u, '没有任何站内页面链接到这里（孤立页面）');

// --http：用本地静态服务请求 sitemap 中的每个 URL 与几个特殊地址，检查 HTTP 状态码（本地服务不应用 _headers / _redirects，线上状态需部署后再查）
if (process.argv.includes('--http')) {
  const { serveDir } = await import('./lib/serve.mjs');
  const { server, origin } = await serveDir();
  const locs = [...readFileSync(join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
  const expect = [...locs.map((u) => [u, 200]), ['/robots.txt', 200], ['/sitemap.xml', 200], ['/95128223941b44101d9729c80167403b.txt', 200], ['/this-page-does-not-exist/', 404]];
  const bad = [];
  for (const [u, code] of expect) {
    const res = await fetch(origin + u, { redirect: 'manual' });
    if (res.status !== code) bad.push(`${u} → ${res.status}（应为 ${code}）`);
  }
  server.close();
  for (const b of bad) r.error('HTTP', b);
  r.stat('HTTP 状态（本地）', `${expect.length - bad.length}/${expect.length} 符合预期（sitemap ${locs.length} 个 URL 均应 200，不存在的地址应 404）`);
}

if (process.argv.includes('--external')) {
  const results = [];
  for (const href of external.keys()) {
    let status = 0;
    try {
      const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 15000);
      let res = await fetch(href, { method: 'HEAD', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'Mozilla/5.0 (link-check)' } });
      if (res.status >= 400) res = await fetch(href, { method: 'GET', redirect: 'follow', signal: ctl.signal, headers: { 'user-agent': 'Mozilla/5.0 (link-check)' } });
      clearTimeout(t); status = res.status;
    } catch (e) { status = -1; }
    results.push({ href, status });
    if (status === -1 || status >= 400) r.warn([...external.get(href)].slice(0, 2).join(' , '), `外部链接 ${status === -1 ? '无法连接' : status}：${href}`);
  }
  r.stat('外部链接检查', `${results.filter((x) => x.status > 0 && x.status < 400).length}/${results.length} 正常（${new Date().toISOString().slice(0, 10)}）`);
}
r.stat('站内链接', internal);
r.stat('外部链接（去重）', external.size);
r.finish();
