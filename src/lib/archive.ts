import { allArticles } from './content';
export const PAGE_SIZE = 9;
export async function archiveData() {
  const all = await allArticles();
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const counts = new Map<string, number>();
  for (const a of all) counts.set(a.category, (counts.get(a.category) || 0) + 1);
  const categories = [...counts].map(([name, count]) => ({ name, count }));
  return { all, pages, categories };
}
