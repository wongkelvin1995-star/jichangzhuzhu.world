import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type Article = CollectionEntry<'articles'>;
export type Topic = CollectionEntry<'topics'>;

export interface Card {
  kind: 'article' | 'topic';
  id: string;
  url: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  published: Date;
  updated: Date;
  minutes: number;
  cover: string | null;
  coverTheme: string;
  tags: string[];
  featured: boolean;
  plan?: number;
}

// 中文阅读速度按每分钟约 400 字估算（只计正文汉字、字母与数字，不含 Markdown 符号）
export function readingMinutes(body: string | undefined) {
  const text = (body || '').replace(/```[\s\S]*?```/g, '').replace(/[#>*`|\-\[\]\(\)!_:]/g, '');
  const cjk = (text.match(/[一-鿿]/g) || []).length;
  const words = (text.match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(1, Math.round((cjk + words * 1.5) / 400));
}
export function charCount(body: string | undefined) {
  return ((body || '').match(/[一-鿿]/g) || []).length;
}

const COVER_DIR = join(process.cwd(), 'public', 'images', 'covers');
export function coverFor(id: string) {
  return existsSync(join(COVER_DIR, `${id}.webp`)) ? `/images/covers/${id}.webp` : null;
}

const OG_DIR = join(process.cwd(), 'public', 'images', 'og');
// 分享图用 JPEG（1200×630），兼容不支持 WebP 的抓取器
export function ogFor(id: string) {
  return existsSync(join(OG_DIR, `${id}.jpg`)) ? `/images/og/${id}.jpg` : null;
}

export const THEME_BY_CATEGORY: Record<string, string> = {
  网络基础知识: 'basics',
  节点及线路研究: 'nodes',
  客户端及订阅知识: 'clients',
  机场套餐与选购研究: 'pricing',
  AI工具研究: 'ai',
  网络安全与防欺骗: 'security',
  网络知识百科: 'basics',
  节点与线路: 'nodes',
  客户端与订阅: 'clients',
  AI工具百科: 'ai',
  网络安全: 'security',
};

export const topicId = (t: Topic) => t.id.replace(/\.md$/, '').replace(/\//g, '-');

export function articleCard(a: Article): Card {
  return {
    kind: 'article',
    id: a.id,
    url: `/articles/${a.id}/`,
    title: a.data.title,
    h1: a.data.h1,
    description: a.data.description,
    category: a.data.category,
    published: a.data.publishDate,
    updated: a.data.updatedDate,
    minutes: readingMinutes(a.body),
    cover: coverFor(a.id),
    coverTheme: THEME_BY_CATEGORY[a.data.category] || 'basics',
    tags: a.data.tags,
    featured: a.data.featured,
    plan: a.data.plan,
  };
}

export function topicCard(t: Topic): Card {
  const id = topicId(t);
  return {
    kind: 'topic',
    id,
    url: t.data.url,
    title: t.data.title,
    h1: t.data.h1,
    description: t.data.description,
    category: t.data.section,
    published: t.data.published,
    updated: t.data.updated,
    minutes: readingMinutes(t.body),
    cover: coverFor(id),
    coverTheme: THEME_BY_CATEGORY[t.data.section] || 'basics',
    tags: t.data.tags,
    featured: false,
    plan: t.data.plan,
  };
}

const byDateDesc = (a: Card, b: Card) => b.published.getTime() - a.published.getTime() || (a.plan ?? 99) - (b.plan ?? 99);

export async function allArticles() {
  const list = await getCollection('articles');
  return list.map(articleCard).sort(byDateDesc);
}
export async function allTopics() {
  const list = await getCollection('topics');
  return list.map(topicCard).sort((a, b) => (a.plan ?? 0) - (b.plan ?? 0));
}
export async function topicByUrl() {
  const list = await getCollection('topics');
  return new Map(list.map((t) => [t.data.url, t]));
}

// 站内任意 URL → 标题（用于“相关阅读”与延伸链接）
export async function titleIndex() {
  const [arts, tops] = await Promise.all([allArticles(), allTopics()]);
  const map = new Map<string, Card>();
  for (const c of [...arts, ...tops]) map.set(c.url, c);
  return map;
}

export const STATIC_TITLES: Record<string, string> = {
  '/': '机场猪猪首页',
  '/recommend/': '国内机场推荐',
  '/recommend/#ranking': '年度机场排行榜',
  '/providers/': '全部机场品牌',
  '/assessment/': '机场综合评分',
  '/pricing/': '机场价格',
  '/topics/value/': '性价比机场',
  '/articles/': '全部原创文章',
  '/about/': '关于机场猪猪',
  '/author/kelvin/': '作者：凯文',
  '/editorial-policy/': '编辑政策',
  '/disclosure/': '商业关系披露',
  '/sources/': '资料来源',
  '/contact/': '联系与纠错',
  '/privacy/': '隐私政策',
  '/changelog/': '更新日志',
};

// 首页 13 个分类模块（9–21）。模块只在有真实内容时展示。
export const HOME_MODULES = [
  { tag: 'airport-research', title: '国内机场研究', desc: '从套餐结构、每 GB 成本到购买前检查，用 34 家品牌资料做原创整理。', more: { href: '/providers/', label: '全部机场品牌' } },
  { tag: 'internet', title: '科学上网知识', desc: '原理、常见方式与合规边界，先把概念弄清楚。', more: { href: '/knowledge/internet/', label: '科学上网知识' } },
  { tag: 'overseas', title: '翻墙出海网络知识', desc: '跨境电商、远程办公与海外资料场景下的网络要求。', more: { href: '/knowledge/overseas/', label: '翻墙出海' } },
  { tag: 'magic', title: '魔法梯子百科', desc: '“魔法”“梯子”“机场”“节点”这些说法到底指什么。', more: { href: '/knowledge/magic/', label: '魔法梯子' } },
  { tag: 'clash', title: 'Clash 客户端知识', desc: 'Clash 生态、配置结构与节点、规则的关系。', more: { href: '/clients/clash/', label: 'Clash客户端知识' } },
  { tag: 'v2rayn', title: 'v2rayN 客户端知识', desc: 'Windows 常见客户端 v2rayN 的内核、订阅与常见问题。', more: { href: '/clients/v2rayn/', label: 'v2rayN' } },
  { tag: 'shadowrocket', title: 'Shadowrocket 小火箭知识', desc: 'iOS 代理客户端的获取渠道、订阅导入与账号风险。', more: { href: '/clients/shadowrocket/', label: 'Shadowrocket（小火箭）' } },
  { tag: 'subscription', title: '第三方订阅知识', desc: '订阅链接的格式、获取条件与保管方法。', more: { href: '/subscription/', label: '第三方订阅链接' } },
  { tag: 'nodes', title: '稳定节点及线路研究', desc: '延迟、丢包、专线与晚高峰：读懂节点表现。', more: { href: '/network/stable-nodes/', label: '稳定节点研究' } },
  { tag: 'ip', title: '原生 IP 及网络技术', desc: '原生 IP、住宅 IP、DNS 与协议等底层知识。', more: { href: '/network/ip/', label: '原生 IP' } },
  { tag: 'ai', title: 'AI 工具研究', desc: 'ChatGPT、Claude、Gemini、DeepSeek 的官方入口、地区政策与网络问题。', more: { href: '/ai/', label: 'AI工具百科' } },
  { tag: 'security', title: '网络安全及防欺骗', desc: '免费节点、假官网、订阅泄露：常见陷阱与应对。', more: { href: '/security/fake-websites/', label: '假机场官网' } },
  { tag: 'risk', title: '机场运营风险研究', desc: '临时故障、停运与失联的区别，以及有来源的风险记录。', more: { href: '/security/provider-risk/', label: '跑路机场' } },
] as const;
