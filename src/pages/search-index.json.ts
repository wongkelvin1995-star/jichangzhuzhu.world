import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { allArticles, allTopics } from '../lib/content';

// 站内搜索索引（robots.txt 已禁止抓取）。只含标题、摘要、分类与少量正文片段。
export const GET: APIRoute = async () => {
  const [arts, tops, rawA, rawT] = await Promise.all([allArticles(), allTopics(), getCollection('articles'), getCollection('topics')]);
  const body = new Map<string, string>();
  for (const a of rawA) body.set(`/articles/${a.id}/`, a.body || '');
  for (const t of rawT) body.set(t.data.url, t.body || '');
  const strip = (s: string) => s.replace(/```[\s\S]*?```/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#>*`|]/g, '').replace(/\s+/g, ' ').slice(0, 600);
  const items = [...arts, ...tops].map((c) => ({ url: c.url, title: c.title, description: c.description, category: c.category, kind: c.kind, date: c.published.toISOString().slice(0, 10), text: strip(body.get(c.url) || '') }));
  return new Response(JSON.stringify(items), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
