// 多宽度实测（本机 Chrome/Edge + playwright-core）：横向溢出、H1 数量、控制台错误、触控目标尺寸、截图。
// 宽度：360 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440。结果写入 reports/mobile.json 与 reports/screenshots/。
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT, serveDir, findBrowser } from './lib/serve.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('mobile');
const WIDTHS = [360, 375, 390, 430, 768, 1024, 1280, 1440];
const PAGES = ['/', '/recommend/', '/providers/', '/providers/lingdongyun/', '/providers/kexinyun/', '/pricing/', '/assessment/', '/topics/value/', '/articles/', '/articles/cost-per-gb/', '/knowledge/', '/knowledge/dns/', '/clients/clash/', '/ai/chatgpt/', '/security/provider-risk/', '/network/stable-nodes/', '/author/kelvin/', '/disclosure/', '/404.html'];
const SHOTS = new Set(['/', '/recommend/', '/providers/lingdongyun/', '/articles/cost-per-gb/']);
const exe = findBrowser();
if (!exe) { console.log('未找到本机 Chrome/Edge，无法进行移动端实测'); process.exit(2); }

const { server, origin } = await serveDir();
const browser = await chromium.launch({ executablePath: exe, headless: true });
const results = [];
const shotDir = join(ROOT, 'reports/screenshots');
mkdirSync(shotDir, { recursive: true });

for (const w of WIDTHS) {
  const mobile = w < 768;
  const ctx = await browser.newContext({ viewport: { width: w, height: mobile ? 800 : 900 }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  for (const path of PAGES) {
    errors.length = 0;
    const res = await page.goto(origin + path, { waitUntil: 'load' });
    const m = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const overflow = document.documentElement.scrollWidth - vw;
      // 找出超出视口、且不在可横向滚动容器里的元素
      const offenders = [];
      for (const el of document.querySelectorAll('body *')) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.right <= vw + 1) continue;
        let p = el.parentElement, scrollable = false;
        while (p) { const s = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(s.overflowX) && p.scrollWidth > p.clientWidth - 1) { scrollable = true; break; } p = p.parentElement; }
        if (!scrollable) offenders.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} (${Math.round(rect.right)}px)`);
        if (offenders.length > 4) break;
      }
      // 触控目标：可点击元素小于 24×24（WCAG 2.2 最低要求）
      const small = [];
      for (const el of document.querySelectorAll('a, button, summary, [role=button]')) {
        const rect = el.getBoundingClientRect();
        if (!rect.width || getComputedStyle(el).display === 'inline' || el.closest('.prose, p, li, td, figcaption, dd')) continue;
        if (rect.width < 24 || rect.height < 24) small.push(`${el.tagName.toLowerCase()}「${(el.textContent || '').trim().slice(0, 12)}」${Math.round(rect.width)}×${Math.round(rect.height)}`);
      }
      // 正文左右留白：段落与标题不能贴边（横向滚动容器内的除外）
      const edge = [];
      for (const el of document.querySelectorAll('main h1, main h2, main p, main li')) {
        const rect = el.getBoundingClientRect();
        if (!rect.width || el.closest('.table-wrap, .filterbar, .chips, nav')) continue;
        if (rect.left < 8 || vw - rect.right < 8 && rect.width > vw * 0.9) edge.push(`${el.tagName.toLowerCase()}「${(el.textContent || '').trim().slice(0, 10)}」left=${Math.round(rect.left)}`);
        if (edge.length > 3) break;
      }
      return { overflow, offenders, edge, h1: document.querySelectorAll('h1').length, small: small.slice(0, 5), fontSize: parseFloat(getComputedStyle(document.body).fontSize) };
    });
    const item = { width: w, path, status: res.status(), ...m, errors: [...errors] };
    results.push(item);
    const where = `${w}px ${path}`;
    if (m.overflow > 1) r.error(where, `横向溢出 ${m.overflow}px：${m.offenders.join('、')}`);
    if (m.h1 !== 1) r.error(where, `H1 数量 ${m.h1}`);
    if (m.edge.length) r.error(where, `内容贴边（左右留白不足 8px）：${m.edge.join('、')}`);
    if (errors.length) r.error(where, `控制台错误：${errors.join(' | ').slice(0, 200)}`);
    if (m.small.length) r.warn(where, `触控目标偏小：${m.small.join('、')}`);
    if (m.fontSize < 15) r.warn(where, `正文字号 ${m.fontSize}px`);
    if (SHOTS.has(path) && [360, 390, 768, 1440].includes(w)) {
      await page.screenshot({ path: join(shotDir, `${w}-${path === '/' ? 'home' : path.replace(/\//g, '_').replace(/^_|_$/g, '')}.png`), fullPage: false });
    }
  }
  // 交互：首页搜索与归档筛选（渐进增强）
  if (w === 390) {
    await page.goto(origin + '/articles/', { waitUntil: 'load' });
    const before = await page.locator('article.card:visible').count();
    const chip = page.locator('button.chip').nth(1);
    if (await chip.count()) { await chip.click(); await page.waitForTimeout(200); }
    const after = await page.locator('article.card:visible').count();
    r.stat('归档筛选（390px）', `点击第一个分类后可见卡片 ${before} → ${after}`);
    await page.goto(origin + '/', { waitUntil: 'load' });
    const input = page.locator('input[type="search"]').first();
    if (await input.count()) {
      await input.fill('Clash');
      await input.press('Enter');
      await page.waitForTimeout(600);
      r.stat('首页搜索（390px，“Clash”）', `跳转到 ${new URL(page.url()).pathname}${new URL(page.url()).search}，结果项 ${await page.locator('.results li, .results article').count()}`);
    }
  }
  await ctx.close();
}
await browser.close();
server.close();
const { writeFileSync } = await import('node:fs');
writeFileSync(join(ROOT, 'reports/mobile-results.json'), JSON.stringify({ browser: exe, testedAt: new Date().toISOString(), widths: WIDTHS, pages: PAGES, results }, null, 1));
r.stat('浏览器', exe);
r.stat('检测组合', `${WIDTHS.length} 种宽度 × ${PAGES.length} 个页面 = ${results.length}`);
r.stat('横向溢出', results.filter((x) => x.overflow > 1).length);
r.finish();
