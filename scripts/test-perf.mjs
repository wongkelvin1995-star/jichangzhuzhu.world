// 本机 Lighthouse 实测：用 dist/ 起本地服务，本机 Chrome 运行 Lighthouse（移动端默认配置，含模拟限速）。
// 注意：本地服务没有 CDN、HTTP/2 与压缩，分数只代表本机环境，不等于上线后的线上分数。
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { ROOT, serveDir, findBrowser } from './lib/serve.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('perf');
const PAGES = process.argv.slice(2).filter((x) => x.startsWith('/')).length
  ? process.argv.slice(2).filter((x) => x.startsWith('/'))
  : ['/', '/recommend/', '/providers/lingdongyun/', '/articles/cost-per-gb/', '/knowledge/dns/', '/pricing/'];
const TARGET = { performance: 90, seo: 100, accessibility: 95, 'best-practices': 90 };
const exe = findBrowser();
if (!exe) { console.log('未找到本机 Chrome/Edge，无法运行 Lighthouse'); process.exit(2); }

const { server, origin } = await serveDir();
const chrome = await chromeLauncher.launch({ chromePath: exe, chromeFlags: ['--headless=new', '--no-first-run', '--disable-extensions'] });
const out = [];
for (const formFactor of ['mobile', 'desktop']) {
  for (const path of PAGES) {
    const flags = { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: Object.keys(TARGET) };
    const config = formFactor === 'desktop'
      ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } }
      : undefined;
    const res = await lighthouse(origin + path, flags, config);
    const lhr = res.lhr;
    const scores = Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
    const metrics = {
      FCP: lhr.audits['first-contentful-paint']?.displayValue,
      LCP: lhr.audits['largest-contentful-paint']?.displayValue,
      TBT: lhr.audits['total-blocking-time']?.displayValue,
      CLS: lhr.audits['cumulative-layout-shift']?.displayValue,
      SI: lhr.audits['speed-index']?.displayValue,
    };
    const failed = Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'manual')
      .map((a) => ({ id: a.id, title: a.title, score: a.score, displayValue: a.displayValue || '' }));
    const nodes = (id) => (lhr.audits[id]?.details?.items || []).map((it) => `${it.node?.selector || ''} :: ${(it.node?.explanation || '').split('\n')[0].slice(0, 160)}`).slice(0, 8);
    const detail = {
      a11y: Object.fromEntries(failed.filter((f) => lhr.categories.accessibility.auditRefs.some((x) => x.id === f.id)).map((f) => [f.id, nodes(f.id)])),
      bootup: (lhr.audits['bootup-time']?.details?.items || []).map((it) => ({ url: it.url.replace(origin, ''), total: Math.round(it.total), scripting: Math.round(it.scripting) })).slice(0, 6),
      mainthread: (lhr.audits['mainthread-work-breakdown']?.details?.items || []).map((it) => ({ group: it.group, ms: Math.round(it.duration) })),
      bfcache: (lhr.audits['bf-cache']?.details?.items || []).map((it) => it.reason),
    };
    out.push({ formFactor, path, scores, metrics, failed, detail });
    for (const [k, min] of Object.entries(TARGET)) if (scores[k] < min) r.warn(`${formFactor} ${path}`, `${k} ${scores[k]}（目标 ≥${min}）：${failed.slice(0, 4).map((f) => f.id).join('、')}`);
    console.log(formFactor.padEnd(8), path.padEnd(28), JSON.stringify(scores), JSON.stringify(metrics));
  }
}
await chrome.kill();
server.close();
writeFileSync(join(ROOT, 'reports/lighthouse.json'), JSON.stringify({ testedAt: new Date().toISOString(), browser: exe, lighthouse: '13.8.0', environment: '本机静态服务（无 CDN、无压缩、HTTP/1.1），Lighthouse 默认模拟限速', results: out }, null, 1));
const avg = (ff, k) => Math.round(out.filter((x) => x.formFactor === ff).reduce((s, x) => s + x.scores[k], 0) / out.filter((x) => x.formFactor === ff).length);
for (const ff of ['mobile', 'desktop']) r.stat(`${ff} 平均`, Object.fromEntries(Object.keys(TARGET).map((k) => [k, avg(ff, k)])));
r.finish();
