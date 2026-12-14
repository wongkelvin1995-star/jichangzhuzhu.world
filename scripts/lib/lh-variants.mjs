// 排查工具：把同一页面复制成几个注入不同 CSS 的变体，用 Lighthouse（移动端）逐个测 TBT，测完删除变体文件。
// 用法：node scripts/lib/lh-variants.mjs /articles/cost-per-gb/
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { DIST, serveDir, findBrowser } from './serve.mjs';

const path = process.argv[2] || '/articles/cost-per-gb/';
const html = readFileSync(join(DIST, path, 'index.html'), 'utf8');
const STACK_WIN_FIRST = "'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans SC',system-ui,sans-serif";
const VARIANTS = {
  default: '',
  'yahei-before-noto': `body,button,input{font-family:${STACK_WIN_FIRST}!important}`,
  'weights-400-700': '*{font-weight:400}b,strong,h1,h2,h3,h4,th,.btn,.brand,.sitenav a,.chip,.chips a,.tag,.eyebrow,dt,summary{font-weight:700!important}',
  'cv-footer-rail': '.footer,.rail{content-visibility:auto;contain-intrinsic-size:auto 900px}',
  'cv-prose': '.prose>*:nth-child(n+6),.footer,.rail,.related{content-visibility:auto;contain-intrinsic-size:auto 200px}',
};
const dir = join(DIST, '__probe');
mkdirSync(dir, { recursive: true });
for (const [name, css] of Object.entries(VARIANTS)) {
  mkdirSync(join(dir, name), { recursive: true });
  writeFileSync(join(dir, name, 'index.html'), css ? html.replace('</head>', `<style>${css}</style></head>`) : html);
}
const { server, origin } = await serveDir();
const chrome = await chromeLauncher.launch({ chromePath: findBrowser(), chromeFlags: ['--headless=new'] });
const res = Object.fromEntries(Object.keys(VARIANTS).map((k) => [k, []]));
for (let i = 0; i < 3; i++) for (const name of Object.keys(VARIANTS)) {
  const r = await lighthouse(`${origin}/__probe/${name}/`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance'] });
  const a = r.lhr.audits;
  res[name].push({ score: Math.round(r.lhr.categories.performance.score * 100), tbt: Math.round(a['total-blocking-time'].numericValue), layout: Math.round((a['mainthread-work-breakdown'].details.items.find((x) => x.group === 'styleLayout') || {}).duration || 0) });
}
await chrome.kill();
server.close();
rmSync(dir, { recursive: true, force: true });
for (const [name, arr] of Object.entries(res)) console.log(name.padEnd(20), arr.map((x) => `perf ${x.score} tbt ${x.tbt} layout ${x.layout}`).join('  |  '));
