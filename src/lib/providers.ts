import data from '../data/providers.json';
import speed from '../data/speedtests.json';
import risk from '../data/risk.json';

export type Brand = (typeof data.brands)[number];
export const BRANDS: Brand[] = data.brands as Brand[];
export const DATA_DATE = data.dataDate;
export const EDITOR_TOP: Brand[] = data.editorTop.map((s) => BRANDS.find((b) => b.slug === s)!) as Brand[];
export const SPEED = speed;
export const RISK = risk;
export const bySlug = (s: string) => BRANDS.find((b) => b.slug === s);

export const PERIOD_LABEL: Record<string, string> = { month: '月付', quarter: '季付', halfyear: '半年付', year: '年付', twoyear: '两年付', threeyear: '三年付', once: '一次性', day: '按天', week: '按周' };
export const PERIOD_ORDER = ['month', 'quarter', 'halfyear', 'year', 'twoyear', 'threeyear', 'once', 'day', 'week'];

export const yuan = (n: number | null | undefined) => (n == null ? '—' : `¥${Number.isInteger(n) ? n : Number(n.toFixed(2))}`);
export const perGB = (n: number | null | undefined) => (n == null ? '—' : `¥${n.toFixed(3)}`);
export const unitLabel = (u: string) => ({ month: '每月重置', '30days': '每 30 天刷新', total: '一次性（用完为止）', other: '定制' } as Record<string, string>)[u] ?? u;

export const DIMENSIONS = [
  { key: 'stability', name: '节点稳定性', max: 25 },
  { key: 'price', name: '套餐价格与性价比', max: 20 },
  { key: 'clients', name: '客户端兼容性', max: 15 },
  { key: 'network', name: '线路架构与网络质量', max: 15 },
  { key: 'transparency', name: '运营透明度', max: 10 },
  { key: 'support', name: '客服与售后服务', max: 10 },
  { key: 'ip', name: '出口IP质量', max: 5 },
] as const;

export function dim(b: Brand, key: string) {
  return (b.scores.dims as Record<string, { status: string; score?: number; reason?: string; basis?: string; parts?: { label: string; score: number; max: number }[] }>)[key];
}

// 品牌一句话资料摘要（只拼接资料字段，不加评价）
export function factLine(b: Brand) {
  const bits: string[] = [];
  if (b.lineType) bits.push(b.lineTags.length ? `线路：${b.lineTags.join(' / ')}` : '线路资料见档案');
  if (b.nodeCount) bits.push(`${b.nodeCount} 个节点`);
  if (b.regions.length) bits.push(`${b.regions.length} 个地区`);
  if (b.summary.minMonthly) bits.push(`月付 ${yuan(b.summary.minMonthly.price)} 起`);
  return bits.join(' · ');
}

export const AFF_REL = 'sponsored nofollow noopener';
