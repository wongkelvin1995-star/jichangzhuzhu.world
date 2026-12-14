// 全站统一的套餐计算口径（/recommend/、/pricing/、/topics/value/、品牌档案与文章共用）。
// - trafficUnit = month / 30days：周期套餐，trafficGB 为每周期流量；30days 按一年 12 个周期估算。
// - 某付款周期每 GB 成本 = 该周期实付金额 ÷（每周期流量 × 周期月数）。
// - 年付折月价 = 年付金额 ÷ 12。
// - trafficUnit = total：一次性流量包，每 GB 成本 = 一次性价格 ÷ 总流量。
// - trafficUnit = other、trafficGB 为空、或独享/定制类：不参与每 GB 比较。
// - 价格为品牌标价（不含优惠码），资料时间见品牌资料。

export const PERIOD_MONTHS = { month: 1, quarter: 3, halfyear: 6, year: 12, twoyear: 24, threeyear: 36 };
export const PERIOD_LABEL = {
  month: '月付',
  quarter: '季付',
  halfyear: '半年付',
  year: '年付',
  twoyear: '两年付',
  threeyear: '三年付',
  once: '一次性',
  day: '按天',
  week: '按周',
};

export const isCustom = (plan) => /独享|定制/.test(plan.group || '') || plan.trafficUnit === 'other' || typeof plan.trafficGB !== 'number';
export const isPeriodic = (plan) => !isCustom(plan) && (plan.trafficUnit === 'month' || plan.trafficUnit === '30days');
export const isPack = (plan) => !isCustom(plan) && plan.trafficUnit === 'total';

const r2 = (n) => Math.round(n * 100) / 100;
const r3 = (n) => Math.round(n * 1000) / 1000;

export function planMetrics(plan) {
  const out = { kind: isCustom(plan) ? 'custom' : isPeriodic(plan) ? 'periodic' : isPack(plan) ? 'pack' : 'other', perGB: {}, yearMonthly: null };
  const p = plan.prices || {};
  if (out.kind === 'periodic') {
    for (const [k, m] of Object.entries(PERIOD_MONTHS)) {
      if (typeof p[k] === 'number') out.perGB[k] = r3(p[k] / (plan.trafficGB * m));
    }
    if (typeof p.year === 'number') out.yearMonthly = r2(p.year / 12);
  } else if (out.kind === 'pack' && typeof p.once === 'number') {
    out.perGB.once = r3(p.once / plan.trafficGB);
  }
  return out;
}

// 品牌级汇总指标
export function brandMetrics(brand) {
  const plans = brand.plans.map((pl) => ({ ...pl, metrics: planMetrics(pl) }));
  const periodic = plans.filter((pl) => pl.metrics.kind === 'periodic');
  const packs = plans.filter((pl) => pl.metrics.kind === 'pack');
  const nonCustom = plans.filter((pl) => pl.metrics.kind !== 'custom');

  const minBy = (arr, f) => arr.reduce((best, x) => { const v = f(x); return v == null ? best : best == null || v < best.v ? { v, x } : best; }, null);

  const mMonthly = minBy(periodic, (pl) => pl.prices.month ?? null);
  const mYearMonthly = minBy(periodic, (pl) => pl.metrics.yearMonthly);
  const mPerGBYear = minBy(periodic, (pl) => pl.metrics.perGB.year ?? null);
  const mPerGBMonth = minBy(periodic, (pl) => pl.metrics.perGB.month ?? null);
  const mPack = minBy(packs, (pl) => pl.metrics.perGB.once ?? null);

  // 最低购买门槛：所有非定制套餐中单次需要支付的最低金额（含按天/按周短期套餐，但不含独享定制）
  let entry = null;
  for (const pl of brand.plans) {
    if (/独享|定制/.test(pl.group || '') || /定制/.test(pl.name || '')) continue;
    for (const [k, v] of Object.entries(pl.prices || {})) {
      if (typeof v !== 'number') continue;
      if (!entry || v < entry.price) entry = { price: v, plan: pl.name, period: k, periodLabel: PERIOD_LABEL[k] || k };
    }
  }

  const periodsOffered = new Set();
  for (const pl of periodic) for (const k of Object.keys(pl.prices || {})) if (PERIOD_MONTHS[k]) periodsOffered.add(k);

  return {
    plans,
    summary: {
      periodicCount: periodic.length,
      packCount: packs.length,
      customCount: plans.length - nonCustom.length,
      minMonthly: mMonthly ? { price: mMonthly.v, plan: mMonthly.x.name, trafficGB: mMonthly.x.trafficGB } : null,
      minYearMonthly: mYearMonthly ? { price: mYearMonthly.v, plan: mYearMonthly.x.name, year: mYearMonthly.x.prices.year, trafficGB: mYearMonthly.x.trafficGB } : null,
      minPerGBYear: mPerGBYear ? { value: mPerGBYear.v, plan: mPerGBYear.x.name, trafficGB: mPerGBYear.x.trafficGB, year: mPerGBYear.x.prices.year } : null,
      minPerGBMonth: mPerGBMonth ? { value: mPerGBMonth.v, plan: mPerGBMonth.x.name, trafficGB: mPerGBMonth.x.trafficGB, month: mPerGBMonth.x.prices.month } : null,
      minPackPerGB: mPack ? { value: mPack.v, plan: mPack.x.name, trafficGB: mPack.x.trafficGB, once: mPack.x.prices.once } : null,
      entry,
      periodsOffered: [...periodsOffered].sort((a, b) => PERIOD_MONTHS[a] - PERIOD_MONTHS[b]),
      maxPeriodicGB: periodic.length ? Math.max(...periodic.map((pl) => pl.trafficGB)) : null,
      minPeriodicGB: periodic.length ? Math.min(...periodic.map((pl) => pl.trafficGB)) : null,
    },
  };
}

export const fmtYuan = (n) => (n == null ? '—' : `¥${Number.isInteger(n) ? n : n.toFixed(2).replace(/\.?0+$/, '')}`);
export const fmtPerGB = (n) => (n == null ? '—' : `¥${n.toFixed(n < 0.1 ? 3 : 2)}`);
