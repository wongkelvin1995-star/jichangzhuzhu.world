// Piggy Annual Review Benchmark（机场猪猪年度 100 分制）
// 规则：每个维度只依据可指向的资料计分；资料不足的维度显示“待评价”，不估分、不取平均、不参照同类推算。
// 七个维度没有全部完成评估之前，总分一律显示“暂无评分”。编辑推荐顺序与评分相互独立，推广关系不影响评分。

export const DIMENSIONS = [
  { key: 'stability', name: '节点稳定性', max: 25, needs: '多时段、多天、同一方法的连接成功率、延迟、丢包与掉线记录（由本站或可核验来源取得）' },
  { key: 'price', name: '套餐价格与性价比', max: 20, needs: '已核实的套餐价格、流量、付款周期' },
  { key: 'clients', name: '客户端兼容性', max: 15, needs: '品牌公开的支持平台、第三方客户端与订阅获取政策' },
  { key: 'network', name: '线路架构与网络质量', max: 15, needs: '线路类型资料 + 可复现的延迟、速度、丢包测试' },
  { key: 'transparency', name: '运营透明度', max: 10, needs: '成立时间、退款、客服、付款、试用、优惠与流量规则是否公开' },
  { key: 'support', name: '客服与售后服务', max: 10, needs: '客服响应记录、退款处理记录' },
  { key: 'ip', name: '出口IP质量', max: 5, needs: '出口 IP 类型与归属的查询记录（工具、时间、节点）' },
];

const round1 = (n) => Math.round(n * 10) / 10;

// —— 套餐价格与性价比（20）——
// A 12 分：品牌“周期套餐年付每 GB 最低值”在已收录品牌中的相对位置：12 ×（n − 名次）÷（n − 1），并列取平均名次。
// B 5 分：最低购买门槛（单次最低支付，非定制）：≤¥10 → 5；≤¥25 → 4；≤¥50 → 3；≤¥100 → 2；其余 1。
// C 3 分：选择余地：周期套餐提供 ≥5 种付款周期 +2，3–4 种 +1；有一次性流量包 +1（上限 3）。
export function scorePrice(brands) {
  const withMetric = brands.filter((b) => b.summary.minPerGBYear);
  const sorted = [...withMetric].sort((a, b) => a.summary.minPerGBYear.value - b.summary.minPerGBYear.value);
  const n = sorted.length;
  const rankOf = new Map();
  for (let i = 0; i < n; ) {
    let j = i;
    while (j + 1 < n && sorted[j + 1].summary.minPerGBYear.value === sorted[i].summary.minPerGBYear.value) j++;
    const avg = (i + j) / 2 + 1;
    for (let k = i; k <= j; k++) rankOf.set(sorted[k].slug, avg);
    i = j + 1;
  }
  const out = {};
  for (const b of brands) {
    if (!b.summary.minPerGBYear || !b.summary.entry) {
      out[b.slug] = { status: 'pending', reason: '缺少可计算年付每 GB 成本的周期套餐资料' };
      continue;
    }
    const rank = rankOf.get(b.slug);
    const a = n > 1 ? (12 * (n - rank)) / (n - 1) : 12;
    const e = b.summary.entry.price;
    const bScore = e <= 10 ? 5 : e <= 25 ? 4 : e <= 50 ? 3 : e <= 100 ? 2 : 1;
    const periods = b.summary.periodsOffered.length;
    const c = Math.min(3, (periods >= 5 ? 2 : periods >= 3 ? 1 : 0) + (b.summary.packCount > 0 ? 1 : 0));
    out[b.slug] = {
      status: 'scored',
      score: round1(a + bScore + c),
      parts: [
        { label: `年付每 GB 最低 ¥${b.summary.minPerGBYear.value.toFixed(3)}，在 ${n} 家中名次 ${rank}`, score: round1(a), max: 12 },
        { label: `最低购买门槛 ¥${e}（${b.summary.entry.plan} · ${b.summary.entry.periodLabel}）`, score: bScore, max: 5 },
        { label: `付款周期 ${periods} 种${b.summary.packCount > 0 ? '，有流量包' : '，无流量包'}`, score: c, max: 3 },
      ],
    };
  }
  return out;
}

// —— 客户端兼容性（15）——依据品牌公开的支持平台与订阅政策，未做实际导入验证
// Windows / macOS / Android / iOS 各 2.5 分（iOS 经第三方客户端登录也计入）；Linux 1 分；路由器/软路由 1 分；
// 声明支持导入 Clash 等第三方客户端 2 分；订阅链接获取：用户中心自助 2 分，所有套餐可经客服获取 1 分。
export function scoreClients(brand) {
  const p = brand.platforms;
  if (!p) return { status: 'pending', reason: '品牌资料未列出支持平台' };
  const has = (re) => re.test(p);
  const parts = [];
  const plat = [['Windows', /Windows/i], ['macOS', /macOS|Mac/i], ['Android', /Android|安卓/i], ['iOS', /iOS/i]].filter(([, re]) => has(re)).map(([n]) => n);
  parts.push({ label: `主流平台：${plat.join('、') || '无'}`, score: plat.length * 2.5, max: 10 });
  const linux = has(/Linux/i) ? 1 : 0;
  const router = has(/路由/) ? 1 : 0;
  parts.push({ label: `Linux ${linux ? '✓' : '—'} · 路由器 ${router ? '✓' : '—'}`, score: linux + router, max: 2 });
  const notes = (brand.clientNotes || []).join('\n');
  const third = /可导入 Clash：支持|第三方客户端：支持/.test(notes) ? 2 : 0;
  parts.push({ label: third ? '声明支持导入 Clash 等第三方客户端' : '未声明第三方客户端支持', score: third, max: 2 });
  const sub = /用户中心(直接)?(显示|复制|一键)/.test(notes) && !/不在用户中心/.test(notes) ? 2 : /联系客服/.test(notes) ? 1 : 0;
  parts.push({ label: sub === 2 ? '订阅链接用户中心自助获取' : sub === 1 ? '订阅链接需联系客服获取' : '未说明订阅获取方式', score: sub, max: 2 });
  return { status: 'scored', basis: '品牌公开资料（未经实际导入验证）', score: round1(parts.reduce((s, x) => s + x.score, 0)), parts };
}

// —— 运营透明度（10）——公开信息完整度
// 成立时间 2；退款政策：明确写出支持/不支持 2，仅写“以客服答复为准”等 1，未公开 0；客服渠道 2；付款方式 1；试用说明 1；优惠码适用范围 1；流量规则 1。
export function scoreTransparency(brand) {
  const parts = [];
  parts.push({ label: `成立时间：${brand.founded || '未公开'}`, score: brand.founded ? 2 : 0, max: 2 });
  const rf = brand.refund || '';
  const refundScore = !rf || /未公开|未公布|后续公布|未见/.test(rf) ? 0 : /^(不支持|不提供|不接受|提供退款|支持不满意|可申请退款|特殊商品不支持)/.test(rf) ? 2 : 1;
  parts.push({ label: `退款政策：${rf || '未公开'}`, score: refundScore, max: 2 });
  parts.push({ label: `客服渠道：${brand.support || '未公开'}`, score: brand.support ? 2 : 0, max: 2 });
  parts.push({ label: `付款方式：${brand.payment || '未公开'}`, score: brand.payment ? 1 : 0, max: 1 });
  parts.push({ label: `试用说明：${brand.trial || '未公开'}`, score: brand.trial ? 1 : 0, max: 1 });
  parts.push({ label: `优惠码适用范围：${brand.coupon?.appliesTo ? '已写明' : '未写明'}`, score: brand.coupon?.appliesTo ? 1 : 0, max: 1 });
  parts.push({ label: `流量规则：${(brand.trafficRules || []).length ? '已写明' : '未写明'}`, score: (brand.trafficRules || []).length ? 1 : 0, max: 1 });
  return { status: 'scored', basis: '品牌公开资料完整度', score: parts.reduce((s, x) => s + x.score, 0), parts };
}

export function scoreAll(brands) {
  const price = scorePrice(brands);
  const result = {};
  for (const b of brands) {
    const dims = {
      stability: { status: 'pending', reason: '暂无本站或可核验来源的多时段连续记录；品牌方提供的单次截图不作为稳定性证据' },
      price: price[b.slug],
      clients: scoreClients(b),
      network: { status: 'pending', reason: '线路类型仅为品牌宣称，暂无可复现的延迟、速度、丢包测试' },
      transparency: scoreTransparency(b),
      support: { status: 'pending', reason: '暂无客服响应与退款处理记录' },
      ip: { status: 'pending', reason: '暂无出口 IP 查询记录' },
    };
    const scored = DIMENSIONS.filter((d) => dims[d.key].status === 'scored');
    result[b.slug] = {
      dims,
      evaluated: scored.length,
      evaluatedMax: scored.reduce((s, d) => s + d.max, 0),
      total: scored.length === DIMENSIONS.length ? round1(scored.reduce((s, d) => s + dims[d.key].score, 0)) : null,
      totalLabel: scored.length === DIMENSIONS.length ? null : '暂无评分',
    };
  }
  return result;
}
