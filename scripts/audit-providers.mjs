// 品牌资料审计：品牌数量与原始资料一致、价格交叉核对、档案页与数据一致、推广链接属性、评分不虚构、TOP 12 顺序、首页无推广。
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, DIST } from './lib/serve.mjs';
import { allPages } from './lib/dist.mjs';
import { reporter } from './lib/report.mjs';

const r = reporter('audit-providers');
const data = JSON.parse(readFileSync(join(ROOT, 'src/data/providers.json'), 'utf8'));
const cross = JSON.parse(readFileSync(join(ROOT, 'reports/import-crosscheck.json'), 'utf8'));
const raw = ['a', 'b', 'c'].flatMap((x) => JSON.parse(readFileSync(join(ROOT, `source-data/brands/brands_${x}.json`), 'utf8')));
// 当前资料库：source-data/brands/ 下唯一（或日期最新）的《机场资料库_*.md》；旧版移到 archive-* 子目录
const MD_FILES = readdirSync(join(ROOT, 'source-data/brands')).filter((f) => /^机场资料库_.*\.md$/.test(f)).sort();
if (!MD_FILES.length) throw new Error('source-data/brands/ 下找不到《机场资料库_*.md》');
const md = readFileSync(join(ROOT, 'source-data/brands', MD_FILES.at(-1)), 'utf8');
const pages = new Map(allPages().map((p) => [p.url, p]));
const EXPECTED_TOP = ['lingdongyun', 'muguang', 'weifeng', 'feimaoyun', 'dalaoyun', 'flyv', 'langwang', 'yinxingren', 'tiziyun', 'wuyou', 'firefly', 'quanqiuyun'];

// 数量
if (data.brands.length !== raw.length) r.error('providers.json', `品牌数 ${data.brands.length} 与原始 JSON ${raw.length} 不一致`);
for (const b of raw) if (!md.includes(b.nameZh.replace(/（.*$/, ''))) r.error(b.slug, `原始 MD 中找不到品牌名 ${b.nameZh}`);
const diffs = Array.isArray(cross) ? cross : cross.mismatches || cross.diffs || cross.items || [];
if (diffs.length) r.error('import-crosscheck', `价格交叉核对差异 ${diffs.length} 条`);

// 逐品牌
for (const b of data.brands) {
  const url = `/providers/${b.slug}/`;
  const p = pages.get(url);
  if (!p) { r.error(url, '缺少品牌档案页'); continue; }
  const src = raw.find((x) => x.slug === b.slug);
  // 每个数值价格都出现在档案页上
  for (const pl of src.plans) for (const [, v] of Object.entries(pl.prices || {})) {
    if (typeof v !== 'number') continue;
    const s = Number.isInteger(v) ? `¥${v}` : `¥${Number(v.toFixed(2))}`;
    if (!p.text.includes(s)) r.error(url, `档案页缺少价格 ${s}（${pl.name}）`);
  }
  // 推广链接
  const aff = p.links.filter((l) => l.href === b.affLink);
  if (!aff.length) r.error(url, '档案页没有官网推广链接');
  for (const l of aff) if (!/sponsored/.test(l.rel) || !/nofollow/.test(l.rel)) r.error(url, `推广链接 rel 不完整：${l.rel}`);
  if (!/披露：本页包含推广链接/.test(p.text)) r.error(url, '缺少推广披露');
  const discIdx = p.html.indexOf('披露：本页包含推广链接');
  const firstAff = p.html.indexOf(b.affLink);
  if (discIdx > firstAff && firstAff > -1) r.warn(url, '第一个推广链接出现在披露文字之前（档案页头部按钮）');
  // 缺失字段不得被补写
  for (const f of b.missingFields) if (!p.text.includes('未公开') && !p.text.includes('缺少')) r.error(url, `缺失字段 ${f} 没有标注`);
  // 评分：总分必须为“暂无评分”，待评价维度不得出现分数
  if (b.scores.total != null) r.error(url, '出现总分（七个维度尚未全部评估）');
  if (!p.text.includes('暂无评分')) r.error(url, '档案页没有显示“暂无评分”');
  // 测速记录必须注明未核实
  if (b.tests.length && !/未核实/.test(p.text)) r.error(url, '测速记录没有注明“未核实”');
  if (/实测|亲测/.test(p.text)) r.error(url, '档案页出现“实测/亲测”');
  // 风险记录不得隐藏
  for (const rr of b.riskRecords) if (!p.text.includes(rr.eventType)) r.error(url, `风险记录未展示：${rr.name}`);
  // 标识文件
  if (b.logo && !existsSync(join(DIST, b.logo))) r.error(url, `标识文件不存在：${b.logo}`);
}

// TOP 12 顺序
if (JSON.stringify(data.editorTop) !== JSON.stringify(EXPECTED_TOP)) r.error('editorTop', `编辑推荐顺序与指令不符：${data.editorTop.join(',')}`);
const rec = pages.get('/recommend/');
const order = [...rec.main.matchAll(/<li class="rank__item"[\s\S]*?href="\/providers\/([a-z0-9]+)\/"/g)].map((m) => m[1]);
if (JSON.stringify(order) !== JSON.stringify(EXPECTED_TOP)) r.error('/recommend/#ranking', `页面 TOP 12 顺序：${order.join(',')}`);
for (const b of data.brands.filter((x) => x.riskRecords.length)) if (!rec.text.includes(b.name)) r.error('/recommend/', `运营记录未展示有风险记录的品牌 ${b.name}`);
if (!/编辑意见/.test(rec.text)) r.error('/recommend/', '没有说明排序属于编辑意见');
if (/AggregateRating|ratingValue/.test(rec.html)) r.error('/recommend/', '出现评分结构化数据');

// 首页与内容页不放推广链接
for (const [u, p] of pages) {
  if (u.startsWith('/recommend/') || u.startsWith('/providers/') || u === '/disclosure/') continue;
  if (data.brands.some((b) => p.html.includes(b.affLink))) r.error(u, '非推荐/档案页面出现品牌推广链接');
}

r.stat('品牌数（资料 / 档案页）', `${raw.length} / ${data.brands.filter((b) => pages.has(`/providers/${b.slug}/`)).length}`);
r.stat('价格交叉核对差异', diffs.length);
r.stat('有风险记录的品牌', data.brands.filter((b) => b.riskRecords.length).map((b) => b.name).join('、') || '无');
r.stat('字段齐全 / 部分缺失', `${data.brands.filter((b) => !b.missingFields.length).length} / ${data.brands.filter((b) => b.missingFields.length).length}`);
r.finish();
