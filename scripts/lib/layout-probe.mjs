// 排查工具：在 4 倍 CPU 降速下测量页面首次加载的布局耗时与长任务，对比不同 CSS 覆盖（交错运行取中位数）。
// 用法：node scripts/lib/layout-probe.mjs /articles/cost-per-gb/
import { chromium } from 'playwright-core';
import { serveDir, findBrowser } from './serve.mjs';

const path = process.argv[2] || '/articles/cost-per-gb/';
const VARIANTS = {
  default: '',
  'layout block': '.layout{display:block!important}',
  'no rail': '.rail{display:none!important}',
  'no tables': '.prose table,.table-wrap{display:none!important}',
  'no pagehead': '.pagehead{display:none!important}',
  'no footer': '.footer{display:none!important}',
  'yahei only': 'body,button,input{font-family:"Microsoft YaHei",sans-serif!important}',
};
const RUNS = 5;
const { server, origin } = await serveDir();
const browser = await chromium.launch({ executablePath: findBrowser(), headless: true });
const res = Object.fromEntries(Object.keys(VARIANTS).map((k) => [k, []]));
for (let i = 0; i < RUNS; i++) {
  for (const [name, css] of Object.entries(VARIANTS)) {
    const ctx = await browser.newContext({ viewport: { width: 412, height: 823 }, isMobile: true, deviceScaleFactor: 1.75 });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Performance.enable');
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.addInitScript(() => {
      window.__long = [];
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true });
    });
    if (css) await page.route('**/*', async (route) => {
      const r = await route.fetch();
      if ((r.headers()['content-type'] || '').includes('text/html')) return route.fulfill({ response: r, body: (await r.text()).replace('</head>', `<style>${css}</style></head>`) });
      return route.fulfill({ response: r });
    });
    await page.goto(origin + path, { waitUntil: 'load' });
    await page.waitForTimeout(400);
    const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
    const long = await page.evaluate(() => window.__long);
    res[name].push({ layout: Math.round(m.LayoutDuration * 1000), tbt: long.reduce((s, d) => s + Math.max(0, d - 50), 0) });
    await ctx.close();
  }
}
const med = (arr, k) => arr.map((r) => r[k]).sort((a, b) => a - b)[Math.floor(arr.length / 2)];
for (const [name, arr] of Object.entries(res)) console.log(name.padEnd(16), `layout ${String(med(arr, 'layout')).padStart(5)}ms   tbt≈${String(med(arr, 'tbt')).padStart(5)}ms`);
await browser.close();
server.close();
