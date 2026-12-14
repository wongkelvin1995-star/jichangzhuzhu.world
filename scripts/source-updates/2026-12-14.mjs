// 把《机场资料库_34家_全部已核实_2026-12-14.md》相对 2026-12-09 版的变化写入 source-data/brands/brands_{a,b,c}.json。
// 变化清单由逐行比对两版 MD 得到（见 DATA-UPDATE-2026-12-14.md），本脚本只写入新版 MD 原文中出现的内容，不补写、不推测。
// 新版 MD 中与同一章节套餐表互相矛盾的写法（榴莲云、闪电云、环球云、云界云的优惠码适用套餐与试用说明）
// 不原样发布：保留资料库原文，并注明与套餐表不一致、以结算页为准（待核实）。
// 可重复运行：每一项都是“设为某值”，结果相同。旧版 JSON 备份在 source-data/brands/archive-2026-12-09/。
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatBrands } from '../lib/brands-format.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = join(ROOT, 'source-data', 'brands');
const files = Object.fromEntries(['a', 'b', 'c'].map((x) => [x, JSON.parse(readFileSync(join(DIR, `brands_${x}.json`), 'utf8'))]));
const find = (slug) => { for (const list of Object.values(files)) { const b = list.find((x) => x.slug === slug); if (b) return b; } throw new Error(`找不到品牌 ${slug}`); };
const log = [];
const set = (slug, path, value) => {
  const b = find(slug); const keys = path.split('.'); let o = b;
  for (const k of keys.slice(0, -1)) o = o[k] ??= {};
  const k = keys.at(-1); const before = o[k];
  if (JSON.stringify(before) !== JSON.stringify(value)) log.push({ slug, field: path, before, after: value });
  o[k] = value;
};
const FIELD = { 英文名: 'nameEn', 成立时间: 'founded', 协议: 'protocols', 倍率: 'multiplier', 支持系统: 'platforms', 折扣: 'coupon.discount', 客服渠道: 'support', 退款: 'refund', 试用: 'trial', 付款方式: 'payment' };
const patch = (slug, fields) => { for (const [path, v] of Object.entries(fields)) set(slug, path, v); };

// ---------- 无忧连接：价格与套餐（2026-12-13 依官网套餐页截图核对） ----------
const IPLC = { 舒心: '高级 IPLC 专线', 省心: '黄金 IPLC 专线', 随心: '钻石 IPLC 专线', 忘忧: '钻石 IPLC 专线' };
patch('wuyou', {
  nameEn: 'WuyouLink',
  positioning: '低门槛入门机场，月付 ¥25 起含 160 GB，年付 MINI ¥79，主打跨境电商与 TikTok',
  lead: '无忧连接是低门槛入门机场，IPLC 专线、全线 1x 倍率、不限设备，节点在香港、台湾、日本、新加坡、美国共 50 个。周期套餐月付 ¥25 起（每月 160 GB），最高每月 1000 GB，另有 IEPL 专线的「顶级专线·钻石无忧链接」、¥79/年的 MINI 小包、3 档永久不限时流量包与专业级定制套餐，主打跨境电商与 TikTok。',
  lineType: 'IPLC 专线（舒心为高级 IPLC，省心、MINI 为黄金 IPLC，随心、忘忧与永久不限时包为钻石 IPLC）；顶级专线·钻石无忧链接为 IEPL 专线，单节点峰值 2.5 Gbps',
  plans: [
    { group: '周期套餐', name: '舒心链接', trafficGB: 160, trafficUnit: 'month', prices: { month: 25, quarter: 67, halfyear: 127, year: 240 }, note: IPLC.舒心 },
    { group: '周期套餐', name: '省心链接', trafficGB: 350, trafficUnit: 'month', prices: { month: 45, quarter: 121, halfyear: 229, year: 432 }, note: IPLC.省心 },
    { group: '周期套餐', name: '随心链接', trafficGB: 600, trafficUnit: 'month', prices: { month: 77, quarter: 207, halfyear: 392, year: 739 }, note: IPLC.随心 },
    { group: '周期套餐', name: '忘忧链接', trafficGB: 1000, trafficUnit: 'month', prices: { month: 117, quarter: 315, halfyear: 596, year: 1123 }, note: IPLC.忘忧 },
    { group: '周期套餐', name: '顶级专线·钻石无忧链接', trafficGB: 150, trafficUnit: '30days', prices: { month: 79, quarter: 230, halfyear: 450, year: 800 }, note: 'IEPL 专线，原生 IP；每 30 天刷新流量' },
    { group: '年付小包', name: 'MINI·年付链接', trafficGB: 50, trafficUnit: 'month', prices: { year: 79 }, note: '黄金 IPLC 专线；每月自动刷新流量' },
    { group: '不限时流量包', name: '100G 永久不限时·无忧链接', trafficGB: 100, trafficUnit: 'total', prices: { once: 98 }, note: '钻石 IPLC 专线；流量不过期，用完为止' },
    { group: '不限时流量包', name: '300G 永久不限时·无忧链接', trafficGB: 300, trafficUnit: 'total', prices: { once: 268 }, note: '钻石 IPLC 专线；流量不过期，用完为止' },
    { group: '不限时流量包', name: '1TB 永久不限时·无忧链接', trafficGB: 1000, trafficUnit: 'total', prices: { once: 680 }, note: '钻石 IPLC 专线；流量不过期，用完为止' },
    { group: '独享 / 定制线路', name: '无忧专业级定制套餐', trafficGB: 500, trafficUnit: 'month', prices: { month: 680 }, note: '专属定制节点、独享原生 IP、独立带宽，线路与地区需联系客服确认；适合跨境电商、TikTok 直播、社媒推广、远程办公' },
  ],
  discountRules: null, // 新版不再写“没有半年付”，四档周期套餐都列出了半年付价格
  trafficRules: ['周期套餐流量每月重置，未用完的流量不结转到下月', '顶级专线·钻石无忧链接每 30 天刷新流量', '所有套餐不限速'],
  streaming: 'Netflix、Hulu、HBO、Disney+、HUGO、YouTube、TikTok；跨境 / 社交：支持 TikTok 跨区直连与直播',
  'coupon.appliesTo': '舒心链接（160 GB/月，月付 ¥25）',
  'coupon.excludes': 'MINI·年付链接',
  statedLimitations: [
    '无免费试用',
    '优惠码不适用：MINI·年付链接',
    '无忧专业级定制套餐的线路与地区需联系客服确认',
    '香港 HKG - 01 节点的 YouTube 结果为“送中(CN)”，即被识别为中国大陆地区',
    '异常节点：新加坡 SIN - 02 节点平均速度只有 17.59 KB/s',
    '测速读数反映节点带宽上限，不代表日常使用速度',
  ],
});

// ---------- 边缘节点：优惠码更换 ----------
patch('bianyuan', {
  lead: '边缘节点（EdgeNova）是多地区的 IPLC 专线机场，另有 ¥15 的体验月付小包，全节点 1x 倍率、不限设备，节点共 50+ 个。本页整理边缘节点的套餐价格、客户端用法与优惠码 XK808。',
  'coupon.code': 'XK808', 'coupon.discount': '8 折', 'coupon.appliesTo': '极界系列常规周期套餐（年付是否适用以结算页为准）',
  founded: '2026 年 4 月', protocols: ['VLESS'], support: '官网在线客服、用户中心工单系统', payment: '支付宝、USDT（TRC20）；微信支付是否可用请咨询客服',
});

// ---------- 快狸：设备说法收窄（不再写路由器） ----------
patch('kuaili', {
  devices: '不限设备（电脑、手机可同时在线）', platforms: 'Windows、macOS、iOS、Android；路由器是否支持请咨询客服',
  founded: '2023 年', protocols: ['VLESS'], 'coupon.discount': '9 折（立减 10%）', 'coupon.appliesTo': '常规月付、季付、半年付套餐（年付及特价套餐以结算页为准）',
  support: '官网在线客服、用户中心工单系统', refund: '可提交工单咨询退款，具体条件以官方服务条款为准',
  trial: '暂无公开免费试用，可购买 ¥15/月、50 GB 的月狸月付小套餐体验', payment: '支付宝、USDT（TRC20）、微信支付',
});

// ---------- 神行云：优惠码不适用范围扩大到流量包 ----------
patch('shenxingyun', {
  nameEn: 'ShenXing（ShenXingYun）', founded: '2026 年 9 月',
  'coupon.appliesTo': '神行·性价比包、基础包、进阶包、尊享包（使用限制：新客专享；请勿与客户端识别码 xs0077 混淆）',
  'coupon.excludes': '神行·年付特惠版、不限时流量包',
  trial: '不提供免费试用，可购买 ¥19.88/月、100 GB 的性价比包付费体验',
});
{ const b = find('shenxingyun'); set('shenxingyun', 'statedLimitations', b.statedLimitations.map((x) => (x === '优惠码新客专享，不适用神行·年付特惠版' ? '优惠码新客专享，不适用神行·年付特惠版与不限时流量包' : x))); }

// ---------- 补齐的基础字段（新版 MD 新增行） ----------
patch('tiziyun', { 'coupon.appliesTo': '初阶网络·基础视界（125 GB/月）' });
patch('firefly', { nameEn: 'Firefly', multiplier: '1.0x' });
patch('quanqiuyun', { nameEn: 'QuanQiu Cloud（别名 GlobalCloud）', 'coupon.appliesTo': 'BGP 智能优化·入门方案（120 GB/月，月付 ¥20）' });
patch('lingmao', { nameEn: 'CivetNet' });
patch('kuajieyun', { nameEn: 'KuaJie' });
patch('sogoyun', { 'coupon.appliesTo': '基础版（150 GB/月，月付 ¥25）' });
patch('xingdaomeng', { 'coupon.appliesTo': '超量150G（150 GB/月，月付 ¥25）', trial: '需联系客服询问能否试用' });
patch('guangsuyun', { 'coupon.appliesTo': '极速A版（168 GB/月，月付 ¥25）' });
patch('u1s1', { 'coupon.appliesTo': '普通人真够了包（120 GB/月，月付 ¥20）', trial: '建议先联系客服，再购买小额套餐试用' });
patch('jilianyun', { nameEn: 'JiLian Cloud', founded: '2024 年', protocols: ['Shadowsocks（SS / AEAD）'], 'coupon.appliesTo': '基础套餐（100 GB/月，月付 ¥18）', support: '官网在线客服', payment: '支付宝、微信支付、USDT' });
patch('guangnianti', { nameEn: 'GuangNianTi', founded: '2025 年', protocols: ['Shadowsocks'], 'coupon.discount': '8 折', 'coupon.appliesTo': '入门版（110 GB/月，月付 ¥18）；可与年付优惠叠加', support: '官网在线客服', trial: '需联系客服询问', payment: '支付宝、微信支付、USDT' });
patch('yuzhouyun', { founded: '2023 年', protocols: ['VLESS'], refund: '需联系官方客服确认退款条件及申请规则', trial: '暂不提供免费试用', payment: '支付宝、微信支付、USDT' });
patch('ermaoyun', { founded: '2026 年 4 月左右', protocols: ['Trojan', 'VLESS'], 'coupon.appliesTo': '白猫套餐（130 GB/月，月付 ¥20）', support: '官网在线客服、Telegram：@ermaoyunkf1', refund: '需联系官方客服协商，具体退款条件以官方政策为准', trial: '暂未确认提供免费试用', payment: '支付宝、微信支付、USDT' });
patch('yifanyun', { founded: '2026 年 4 月', protocols: ['Hysteria 2', 'VLESS-Reality', 'Shadowsocks（SS）'], multiplier: '以各节点实际标注及官方说明为准', platforms: 'Windows、macOS、iOS、Android、Linux、路由器', support: 'Telegram 客服（t.me/yifancloud）、在线客服；Telegram 频道 t.me/yifan_cloud', refund: '根据具体套餐及购买条款执行，特殊情况可联系官方客服协商处理', payment: '支付宝、微信支付、USDT（以实际结算页面为准）' });
patch('kexinyun', { nameEn: 'Kosing Cloud（别名 KeXin Cloud）', founded: '2026 年 3 月', protocols: ['VLESS'], multiplier: '1x 流量倍率', platforms: 'Windows、macOS、iOS、Android、Linux、路由器', 'coupon.discount': '8 折（立减 20%）', 'coupon.appliesTo': '常规周期订阅套餐（特殊优惠套餐以结算页为准）', support: 'Telegram：@ZT4562', refund: '需联系客服申请，具体退款条件以官方答复为准', trial: '无公开免费试用，¥15/月、60 GB 的月付小包可作为付费体验', payment: '支付宝、USDT；微信支付是否可用请咨询客服' });
patch('sujie', { founded: '2024 年', protocols: ['Shadowsocks', 'VMess', 'Trojan'], 'coupon.appliesTo': '常规周期订阅套餐（具体优惠资格以结算页为准）', support: '官网在线客服、用户中心工单系统', refund: '可联系客服或提交工单咨询退款，具体条件以官方服务条款为准', payment: '支付宝；微信支付、USDT 是否可用请联系客服确认' });

// ---------- 以下四家：新增的优惠码适用套餐 / 试用说明与本章节套餐表矛盾，保留原文并注明待核实 ----------
const MISMATCH = '（资料库原文；与本页套餐表的名称或价格对不上，以结算页为准，待核实）';
patch('liulianyun', { nameEn: 'Durian Cloud', founded: '2026 年 9 月', protocols: ['VLESS'], multiplier: '1x 流量倍率', 'coupon.discount': '7 折（立减 30%）', 'coupon.appliesTo': `小榴莲、好榴莲、猫山王、大黑刺（月付、季付、半年付、年付均可使用）${MISMATCH}`, payment: '支付宝、USDT（TRC20）' });
patch('shandianyun', { nameEn: 'ShanDian', founded: '2026 年 9 月上线', protocols: ['VLESS'], 'coupon.discount': '8 折', 'coupon.appliesTo': `性价版、进阶版、疾速版、雷霆版（月付、季付、半年付、年付均可使用）${MISMATCH}`, trial: `暂无免费试用；资料库写“可购买 ¥15/月、50 GB 的限时版体验”${MISMATCH}`, payment: '支付宝、USDT；微信支付是否可用请咨询客服' });
patch('huanqiuyun', { nameEn: 'Huanqiuti', founded: '2026 年 9 月 19 日', protocols: ['VLESS'], multiplier: '1x 流量倍率', 'coupon.discount': '8 折', 'coupon.appliesTo': `环球轻享、畅享、畅游、进阶、尊享、极客${MISMATCH}`, trial: `暂无公开免费试用；资料库写“可购买 ¥15/月、60 GB 的环球微享套餐体验”${MISMATCH}`, payment: '支付宝、USDT（TRC20）；微信支付是否可用请咨询客服' });
patch('yunjieyun', { nameEn: 'YunJieXian（别名 CloudBoundary）', founded: '2026 年 9 月', protocols: ['VLESS'], multiplier: '1x 流量倍率', 'coupon.discount': '8 折（立减 20%）', 'coupon.appliesTo': `性价包、基础包、进阶包${MISMATCH}`, trial: `暂无免费试用；资料库写“可购买 ¥19.88 的月付套餐体验”${MISMATCH}`, payment: '支付宝、微信支付；USDT 是否可用请咨询客服' });

// ---------- missingFields：只删掉新版 MD 已给出的字段 ----------
const has = (b, label) => {
  const path = FIELD[label]; if (!path) return false;
  const v = path.split('.').reduce((o, k) => o?.[k], b);
  return Array.isArray(v) ? v.length > 0 : v != null && v !== '';
};
for (const list of Object.values(files)) for (const b of list) {
  const keep = (b.missingFields || []).filter((f) => !has(b, f));
  set(b.slug, 'missingFields', keep);
}

// 写回时保留原排版：没变的字段沿用旧版备份里的原文，只有改动的字段重新排版
const ARCH = join(DIR, 'archive-2026-12-09');
for (const [x, list] of Object.entries(files)) {
  const tplText = readFileSync(join(ARCH, `brands_${x}.json`), 'utf8');
  writeFileSync(join(DIR, `brands_${x}.json`), formatBrands(list, tplText, JSON.parse(tplText)));
}
// 变更清单一律相对旧版备份计算（重复运行结果相同）
const old = ['a', 'b', 'c'].flatMap((x) => JSON.parse(readFileSync(join(ARCH, `brands_${x}.json`), 'utf8')));
const changes = [];
for (const b of Object.values(files).flat()) {
  const o = old.find((x) => x.slug === b.slug) || {};
  for (const k of new Set([...Object.keys(o), ...Object.keys(b)])) {
    if (k === 'missingFields') continue;
    if (JSON.stringify(o[k] ?? null) !== JSON.stringify(b[k] ?? null)) changes.push({ slug: b.slug, field: k, before: o[k] ?? null, after: b[k] ?? null });
  }
  const mf0 = o.missingFields || [], mf1 = b.missingFields || [];
  if (JSON.stringify(mf0) !== JSON.stringify(mf1)) changes.push({ slug: b.slug, field: 'missingFields', before: mf0, after: mf1 });
}
writeFileSync(join(DIR, 'changes-2026-12-14.json'), JSON.stringify({ source: 'source-data/brands/机场资料库_34家_全部已核实_2026-12-14.md', comparedWith: 'source-data/brands/archive-2026-12-09/', brandsChanged: [...new Set(changes.map((c) => c.slug))], changes }, null, 1));
console.log(`本次运行改动 ${log.length} 项；相对 2026-12-09 版共 ${changes.length} 项变化，涉及 ${new Set(changes.map((c) => c.slug)).size} 家品牌`);
for (const b of Object.values(files).flat()) if ((b.missingFields || []).length) console.log(`仍缺：${b.slug} ${b.missingFields.join('、')}`);
