import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({ label: z.string().min(2), url: z.string().url().optional() });

// FAQ 按搜索意图分组，全站合计 60 题（另有 10 题在 /recommend/ 的数据文件中）。
const faqGroup = z.enum(['网络基础知识', '国内机场推荐与选购', '套餐价格与流量', '客户端及订阅知识', 'AI工具知识', '安全风险与防欺骗']);
const faq = z.object({ q: z.string().min(6), a: z.string().min(30), group: faqGroup });

// 首页模块标签：决定文章/专题出现在首页哪个分类模块。
const tag = z.enum([
  'airport-research',
  'internet',
  'overseas',
  'magic',
  'clash',
  'v2rayn',
  'shadowrocket',
  'subscription',
  'nodes',
  'ip',
  'ai',
  'security',
  'risk',
]);

// 知识专题：URL 由 frontmatter.url 决定，由 src/pages/[...topic].astro 渲染。
const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    url: z.string().startsWith('/').endsWith('/'),
    title: z.string().min(6).max(34),
    h1: z.string().min(6).max(60),
    description: z.string().min(70).max(160),
    keyword: z.string(),
    secondary: z.array(z.string()).default([]),
    section: z.enum(['网络知识百科', '节点与线路', '客户端与订阅', 'AI工具百科', '网络安全']),
    kind: z.enum(['hub', 'topic']).default('topic'),
    parent: z.string().startsWith('/').endsWith('/').optional(),
    tags: z.array(tag).default([]),
    plan: z.number().int().min(1).max(40).optional(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    dataBlock: z.enum(['none', 'speedtests', 'provider-clients', 'provider-subscription', 'provider-lines', 'risk-records']).default('none'),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    faq: z.array(faq).default([]),
    indexable: z.boolean().default(true),
  }),
});

// 原创文章：/articles/{id}/
const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string().min(8).max(34),
    h1: z.string().min(8).max(60),
    description: z.string().min(70).max(160),
    category: z.enum(['网络基础知识', '节点及线路研究', '客户端及订阅知识', '机场套餐与选购研究', 'AI工具研究', '网络安全与防欺骗']),
    keyword: z.string(),
    secondary: z.array(z.string()).default([]),
    tags: z.array(tag).default([]),
    plan: z.number().int().min(1).max(40),
    featured: z.boolean().default(false),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    related: z.array(z.string()).default([]),
    sources: z.array(source).default([]),
    faq: z.array(faq).default([]),
    sponsored: z.boolean().default(false),
    indexable: z.boolean().default(true),
  }),
});

export const collections = { topics, articles };
