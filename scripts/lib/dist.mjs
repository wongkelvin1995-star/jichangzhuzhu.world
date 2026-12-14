// 读取构建产物 dist/ 中的全部 HTML 页面，提取审计需要的字段（正则解析，只用于本站自己生成的 HTML）。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { DIST } from './serve.mjs';

export const SITE = 'https://jichangzhuzhu.world';

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
const strip = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  if (m) return decode(m[1] ?? m[2] ?? m[3] ?? '');
  return new RegExp(`\\s${name}(?=[\\s/>])`, 'i').test(tag) ? '' : null; // 无值属性（如 alt）等于空字符串
};
const meta = (html, key, val) => { const re = new RegExp(`<meta[^>]*${key}="${val}"[^>]*>`, 'i'); const m = html.match(re); return m ? attr(m[0], 'content') : null; };

export function urlFor(file) {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel;
}

export function parsePage(file) {
  const html = readFileSync(file, 'utf8');
  const url = urlFor(file);
  const title = strip((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const canonicalTag = (html.match(/<link[^>]*rel="canonical"[^>]*>/i) || [])[0];
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const headings = [...main.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({ level: +m[1], text: strip(m[2]) }));
  const noScript = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const links = [...noScript.matchAll(/<a\s[^>]*>/gi)].map((m) => ({ tag: m[0], href: attr(m[0], 'href'), rel: attr(m[0], 'rel') || '', target: attr(m[0], 'target') }));
  const mainLinks = [...main.replace(/<script[\s\S]*?<\/script>/gi, '').matchAll(/<a\s[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({ href: attr(m[0], 'href'), rel: attr(m[0], 'rel') || '', text: strip(m[1]) }));
  const imgs = [...html.matchAll(/<img\s[^>]*>/gi)].map((m) => ({ src: attr(m[0], 'src'), alt: attr(m[0], 'alt'), width: attr(m[0], 'width'), height: attr(m[0], 'height') }));
  const jsonld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => { try { return JSON.parse(m[1]); } catch (e) { return { __error: String(e) }; } });
  const text = strip(main.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, ''));
  return {
    file, url, html, title, main, text, h1s, headings, links, mainLinks, imgs, jsonld,
    description: meta(html, 'name', 'description'),
    robots: meta(html, 'name', 'robots') || '',
    canonical: canonicalTag ? attr(canonicalTag, 'href') : null,
    ogImage: meta(html, 'property', 'og:image'),
    lastmod: (html.match(/<html[^>]*data-lastmod="([^"]+)"/i) || [])[1] || null,
    noindex: /noindex/i.test(meta(html, 'name', 'robots') || ''),
  };
}

export function allPages() {
  if (!existsSync(DIST)) throw new Error('dist/ 不存在，请先运行 npm run build');
  return walk(DIST).map(parsePage).sort((a, b) => a.url.localeCompare(b.url));
}

export const cjkCount = (s) => (s.match(/[一-鿿]/g) || []).length;
