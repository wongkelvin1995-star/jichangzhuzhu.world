// 结构化数据：只描述页面上真实可见的内容。不输出 AggregateRating / Review / 用户评分。
import { SITE, AUTHOR, abs, isoDateTime } from './site';

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: SITE.nameEn,
  description: SITE.description,
  inLanguage: 'zh-CN',
  publisher: { '@id': `${SITE.url}/#organization` },
});

export const orgNode = () => ({
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { '@type': 'ImageObject', url: abs('/images/logo-512.png'), width: 512, height: 512 },
});

// 英文名写法尚待作者确认（Kevin / Kelvin），按作者资料库规则省略 alternateName。
export const personRef = () => ({ '@id': `${SITE.url}${AUTHOR.url}#person` });
export const personNode = () => ({
  '@type': 'Person',
  '@id': `${SITE.url}${AUTHOR.url}#person`,
  name: AUTHOR.name,
  url: abs(AUTHOR.url),
  image: abs(AUTHOR.avatar),
  description: AUTHOR.bioShort,
  knowsAbout: AUTHOR.knowsAbout,
});

export function breadcrumbNode(path: string, items: { name: string; href?: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.href || path) })),
  };
}

export function webPageNode(path: string, name: string, description: string, type = 'WebPage', extra: Record<string, unknown> = {}) {
  return {
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': `${SITE.url}/#website` },
    breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
    ...extra,
  };
}

export function articleNode(opts: { path: string; type: 'BlogPosting' | 'Article'; headline: string; description: string; image?: string | null; published: Date; modified: Date; section?: string; keywords?: string[] }) {
  return {
    '@type': opts.type,
    '@id': `${abs(opts.path)}#article`,
    mainEntityOfPage: { '@id': `${abs(opts.path)}#webpage` },
    headline: opts.headline,
    description: opts.description,
    ...(opts.image ? { image: [abs(opts.image)] } : {}),
    inLanguage: 'zh-CN',
    datePublished: isoDateTime(opts.published),
    dateModified: isoDateTime(opts.modified),
    author: personRef(),
    editor: personRef(),
    publisher: { '@id': `${SITE.url}/#organization` },
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.keywords?.length ? { keywords: opts.keywords.join(',') } : {}),
  };
}

export function faqNode(path: string, faq: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function itemListNode(path: string, name: string, items: { name: string; url: string }[], id = 'list') {
  return {
    '@type': 'ItemList',
    '@id': `${abs(path)}#${id}`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.url) })),
  };
}
