// 读取 source-data（用户提供的品牌资料、测速记录、风险研究），生成站点使用的数据：
//   src/data/providers.json   34 家品牌规范化资料 + 统一口径的价格指标 + 分维度评分
//   src/data/speedtests.json  测速/延迟记录（全部标注来源与“本站未核实”）
//   src/data/risk.json        机场停运/风险记录（只保留带来源链接的记录）
//   reports/import-crosscheck.json  JSON 与原始 MD 的价格交叉核对结果
// 不补任何资料里没有的数字；缺失字段原样保留为 null 并列入 missingFields。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { brandMetrics } from './lib/pricing.mjs';
import { scoreAll } from './lib/scoring.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'source-data');
const OUT = join(ROOT, 'src', 'data');
mkdirSync(OUT, { recursive: true });
mkdirSync(join(ROOT, 'reports'), { recursive: true });

const read = (p) => readFileSync(join(SRC, p), 'utf8');
const raw = ['a', 'b', 'c'].flatMap((x) => JSON.parse(read(`brands/brands_${x}.json`)));
const MD_FILE = '机场资料库_34家_全部已核实_2026-12-14.md';
const md = read(`brands/${MD_FILE}`);
// 资料时间 = 资料库文件头的“更新日期”（资料库版本）；各品牌另取本章节“资料核实”行里的更新日期与核对日期
const DATA_DATE = (md.match(/^更新日期：(\d{4}-\d{2}-\d{2})/m) || [])[1];
if (!DATA_DATE) throw new Error('资料库文件头缺少“更新日期”');
// 相对上一版资料内容确有改动的品牌（scripts/source-updates/ 生成的变更清单）；只有这些品牌页的“页面更新”日期跟着变
const CHANGES = join(SRC, 'brands', `changes-${DATA_DATE}.json`);
const REVISED = existsSync(CHANGES) ? new Set(JSON.parse(readFileSync(CHANGES, 'utf8')).brandsChanged) : new Set();

// 本站措辞规范：凯文没有亲自测试资料，资料中的“实测/亲测”一律改为中性的“测试”。
const neutral = (s) => (typeof s === 'string' ? s.replace(/实测/g, '测试').replace(/亲测/g, '测试') : s);

const LOGO = { weifeng: 'breezenet', muguang: 'muguang-jiasu', langwang: 'wavenet', kuajieyun: 'kuajie' };
const DISPLAY = { flyv: '飞V（FLYV）' };

// 编辑推荐顺序（用户指定的 2026–2027 年度编辑推荐 TOP 12）。属于编辑推荐，不代表测评成绩。
const EDITOR_TOP = ['lingdongyun', 'muguang', 'weifeng', 'feimaoyun', 'dalaoyun', 'flyv', 'langwang', 'yinxingren', 'tiziyun', 'wuyou', 'firefly', 'quanqiuyun'];

function lineTags(t) {
  if (!t) return [];
  const tags = [];
  if (/IEPL/i.test(t)) tags.push('IEPL');
  if (/IPLC/i.test(t)) tags.push('IPLC');
  if (/BGP/i.test(t)) tags.push('BGP');
  if (/中转|隧道/.test(t)) tags.push('中转');
  if (/直连/.test(t)) tags.push('直连');
  if (/家宽|住宅|原生/.test(t)) tags.push('家宽/原生');
  if (/CN2|GIA/i.test(t)) tags.push('CN2');
  return tags;
}

function testSource(label) {
  if (/站长/.test(label)) return { kind: 'registry', text: '资料库登记的测速记录（没有原始截图与测试环境说明，本站未核实）' };
  return { kind: 'brand', text: '品牌方提供（本站未核实）' };
}
function testLabel(label) {
  if (/宽带节点/.test(label)) return '品牌方提供的节点延迟截图';
  if (/站长/.test(label)) return '资料库登记的测速记录';
  return neutral(label);
}

// ---------- MD 交叉核对 ----------
const lines = md.split(/\r?\n/);
const sectionStarts = [];
for (let i = 1; i < lines.length; i++) if (/^={10,}/.test(lines[i]) && lines[i - 1].trim()) sectionStarts.push(i - 1);
const sections = sectionStarts.map((s, k) => lines.slice(s, sectionStarts[k + 1] ?? lines.length).join('\n'));
const crosscheck = [];
const secOf = (b) => sections.find((s) => s.split('\n')[0].startsWith(b.nameZh.replace(/（.*$/, '')));
const datesOf = (b) => {
  const line = (secOf(b) || '').match(/^资料核实：.*$/m)?.[0] || '';
  return { updated: line.match(/更新日期：(\d{4}-\d{2}-\d{2})/)?.[1] || DATA_DATE, checked: line.match(/(\d{4}-\d{2}-\d{2}) 核对/)?.[1] || null };
};
for (const b of raw) {
  const sec = secOf(b);
  if (!sec) { crosscheck.push({ slug: b.slug, problem: 'MD 中找不到对应章节' }); continue; }
  for (const pl of b.plans) {
    for (const [k, v] of Object.entries(pl.prices || {})) {
      if (typeof v !== 'number') continue;
      if (!sec.includes(`¥${v}`) && !sec.includes(`¥ ${v}`) && !sec.includes(`${v} 元`)) crosscheck.push({ slug: b.slug, plan: pl.name, period: k, price: v, problem: 'MD 章节中未找到该价格字面值' });
    }
  }
}

// ---------- 规范化 ----------
const brands = raw.map((b) => {
  const m = brandMetrics(b);
  const logoFile = `${LOGO[b.slug] || b.slug}.webp`;
  return {
    order: b.order,
    slug: b.slug,
    name: b.nameZh,
    displayName: DISPLAY[b.slug] || b.nameZh,
    nameEn: b.nameEn || null,
    affLink: b.affLink,
    logo: existsSync(join(SRC, 'brand-logos', logoFile)) ? `/images/logos/${b.slug}.webp` : null,
    logoSource: existsSync(join(SRC, 'brand-logos', logoFile)) ? `source-data/brand-logos/${logoFile}` : null,
    founded: b.founded || null,
    positioning: neutral(b.positioning) || null,
    regions: b.regions || [],
    nodeCount: b.nodeCount || null,
    nodeNote: b.nodeNote ? b.nodeNote.replace(/实测图统计/g, '据品牌方提供的延迟图统计') : null,
    lineType: b.lineType || null,
    lineTags: lineTags(b.lineType),
    protocols: b.protocols || [],
    multiplier: b.multiplier || null,
    devices: b.devices || null,
    platforms: b.platforms || null,
    clientNotes: (b.clientNotes || []).map(neutral),
    plans: m.plans,
    summary: m.summary,
    discountRules: b.discountRules || null,
    trafficRules: (b.trafficRules || []).map(neutral),
    streaming: b.streaming || null,
    ai: b.ai || null,
    unlockCaveat: b.unlockCaveat ? b.unlockCaveat.replace(/以实测为准/g, '以实际使用为准').replace(/实测/g, '实际使用') : null,
    coupon: b.coupon || null,
    support: b.support || null,
    supportHours: b.supportHours || null,
    refund: b.refund || null,
    trial: b.trial || null,
    payment: b.payment || null,
    strengths: (b.strengths || []).map(neutral),
    suitableFor: b.suitableFor || [],
    limitations: (b.statedLimitations || []).map(neutral),
    tests: (b.testRecords || []).map((t) => ({
      label: testLabel(t.label),
      source: testSource(t.label),
      date: t.date,
      timeWindow: t.timeWindow || null,
      location: t.location || null,
      content: neutral(t.content) || null,
      headline: neutral(t.headline),
    })),
    missingFields: b.missingFields || [],
    editorRank: EDITOR_TOP.includes(b.slug) ? EDITOR_TOP.indexOf(b.slug) + 1 : null,
    // 本品牌章节在资料库中的更新日期与资料库标注的核对日期（资料库的说法，不代表本站向品牌方核实过）
    dataDate: datesOf(b).updated,
    checkedOn: datesOf(b).checked,
    revisedOn: REVISED.has(b.slug) ? DATA_DATE : null,
    // 资料状态只描述“资料库里有没有这个字段”，不代表本站向品牌方核实过。
    dataStatus: (b.missingFields || []).length ? `部分字段缺失（${b.missingFields.join('、')}）` : '字段齐全',
    crosschecked: !crosscheck.some((c) => c.slug === b.slug),
  };
});

const scores = scoreAll(brands);
for (const b of brands) b.scores = scores[b.slug];

// 一致性检查
const slugs = new Set(brands.map((b) => b.slug));
if (slugs.size !== brands.length) throw new Error('slug 重复');
for (const s of EDITOR_TOP) if (!slugs.has(s)) throw new Error(`编辑推荐品牌缺失：${s}`);

writeFileSync(join(OUT, 'providers.json'), JSON.stringify({ dataDate: DATA_DATE, source: `source-data/brands/brands_{a,b,c}.json（与 ${MD_FILE} 交叉核对）`, editorTop: EDITOR_TOP, brands }, null, 1));

// ---------- 测速记录 ----------
const nameToSlug = new Map(brands.flatMap((b) => [[b.name, b.slug], [b.displayName, b.slug]]));
nameToSlug.set('FLYV', 'flyv');
const records = JSON.parse(read('tests/records.json'));
const latency = records
  .filter((r) => r.summary && r.regions)
  .map((r) => ({
    id: r.test_id,
    slug: nameToSlug.get(r.brand) || null,
    brand: r.brand,
    date: r.date,
    timeWindow: r.time_window,
    location: r.location || null,
    metric: r.metric,
    provider: '品牌方提供',
    transcribedFrom: r.transcribed_from || null,
    summary: r.summary,
    regions: r.regions,
    aux: r.aux || null,
    status: '品牌方提供，本站未核实',
  }));
const registryOnly = records.filter((r) => r.provider === '资料库登记').map((r) => ({ id: r.test_id, brand: r.brand, date: r.date, timeWindow: r.time_window, taggedTester: r.tested_by, evidence: r.evidence?.length || 0 }));
const speed = {
  note: '本页测速与延迟资料全部来自用户提供的品牌资料库与整理图：品牌方提供或资料库登记，本站没有原始客户端截图，也没有自行进行长期监测。单次记录只代表当次、当地、当时段的结果，不作为长期稳定性证据。客户端显示的延迟不等于下载速度。',
  latency,
  registryOnly,
  images: [
    {
      file: '/images/speedtests/lingdongyun-cloudflare-4nodes.webp',
      width: 900,
      height: await (async () => { const m = await sharp(join(SRC, 'speedtests/user-2026-12-12/4.webp')).metadata(); return Math.round((m.height * 900) / m.width); })(),
      source: 'source-data/speedtests/user-2026-12-12/4.webp',
      brand: '灵动云',
      slug: 'lingdongyun',
      caption: '灵动云四节点 Cloudflare Speed Test 整理图（用户 2026-12-12 提供；图中只标注测试时段 01:08–01:15，未标注日期、地区、运营商与设备；本站未核实）',
      alt: '灵动云新加坡、日本、美国、香港四个节点的 Cloudflare 测速整理图',
      values: [
        { node: '新加坡', download: 104, upload: 50.9, latency: 23.2, jitter: 3.84, loss: '0%' },
        { node: '日本（东京）', download: 81.4, upload: 43.4, latency: 96, jitter: 11.8, loss: '0%' },
        { node: '美国（盐湖城）', download: 57.5, upload: 47.5, latency: 203, jitter: 8.94, loss: '0%' },
        { node: '香港', download: 94.7, upload: 50.4, latency: 54.8, jitter: 6.58, loss: '未测出' },
      ],
    },
  ],
  notPublished: '用户 2026-12-12 提供的其余 5 张整理图（1、2、3、5、6.webp）以及 6 张延迟整理图带有其他网站标识，本站不转载图片，只转录其中数字（见上表，与 records.json 一致）。',
};
writeFileSync(join(OUT, 'speedtests.json'), JSON.stringify(speed, null, 1));

// ---------- 风险记录 ----------
const risk = JSON.parse(read('risk/risk-research.json'));
const riskOut = {
  researchedAt: risk.researched_at,
  method: risk.method,
  records: risk.records
    .filter((r) => r.found && (r.sources || []).some((s) => s.url))
    .map((r) => ({
      name: r.name,
      aliases: r.aliases || [],
      eventDate: r.event_date || null,
      eventType: r.event_type || null,
      evidenceLevel: r.evidence_level || null,
      independentSources: r.independent_source_count ?? null,
      operatorResponse: r.operator_response || null,
      laterStatus: r.later_status || null,
      identityRisk: r.identity_risk || null,
      notes: r.notes || null,
      sources: (r.sources || []).filter((s) => s.url).map((s) => ({ url: s.url, type: s.type, date: s.date, title: s.title, says: s.says, accessible: s.accessible })),
    })),
  leadsCount: (risk.additional_leads || []).length,
};
// 本站收录品牌与风险记录是否重名（只做提示，不下结论）
riskOut.overlapWithProviders = riskOut.records.filter((r) => [r.name, ...r.aliases].some((n) => brands.some((b) => n && (n.includes(b.name) || b.name.includes(n))))).map((r) => r.name);
writeFileSync(join(OUT, 'risk.json'), JSON.stringify(riskOut, null, 1));

// 收录品牌若在风险研究中有同名记录，原样挂到品牌档案（不隐藏、不加重、不下结论）
for (const b of brands) {
  b.riskRecords = riskOut.records
    .filter((r) => [r.name, ...r.aliases].some((n) => n && (n === b.name || n.split(/[／/]/).includes(b.name) || n.toLowerCase() === b.slug)))
    .map((r) => ({ name: r.name, eventType: r.eventType, eventDate: r.eventDate, evidenceLevel: r.evidenceLevel, laterStatus: r.laterStatus, identityRisk: r.identityRisk, notes: r.notes, sources: r.sources.map((s) => ({ url: s.url, date: s.date, title: s.title, type: s.type })) }));
}
writeFileSync(join(OUT, 'providers.json'), JSON.stringify({ dataDate: DATA_DATE, source: `source-data/brands/brands_{a,b,c}.json（与 ${MD_FILE} 交叉核对）`, editorTop: EDITOR_TOP, brands }, null, 1));

writeFileSync(join(ROOT, 'reports', 'import-crosscheck.json'), JSON.stringify({ generatedAt: new Date().toISOString(), brands: brands.length, mdSections: sections.length, mismatches: crosscheck }, null, 1));

console.log(`品牌 ${brands.length} 家；MD 章节 ${sections.length}；价格交叉核对差异 ${crosscheck.length} 条；延迟记录 ${latency.length} 条；风险记录 ${riskOut.records.length} 条（与收录品牌同名提示：${riskOut.overlapWithProviders.join('、') || '无'}）`);
