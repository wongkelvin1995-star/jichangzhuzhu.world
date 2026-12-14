// 写回 source-data/brands/brands_*.json 时保留原有排版：
// 值没有变化的字段，原样沿用模板文件里该字段的文本；只有变化的字段重新排版
// （基本类型数组与对象写一行，过长的字符串数组每项一行，对象数组每个元素一行）。
const inline = (v) => {
  if (Array.isArray(v)) return `[${v.map(inline).join(', ')}]`;
  if (v && typeof v === 'object') return `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${inline(x)}`).join(', ')}}`;
  return JSON.stringify(v);
};
const fresh = (k, v) => {
  const head = `    ${JSON.stringify(k)}: `;
  if (Array.isArray(v) && v.length && v.every((x) => x && typeof x === 'object' && !Array.isArray(x))) {
    return `${head}[\n${v.map((x) => `      ${inline(x)}`).join(',\n')}\n    ]`;
  }
  if (Array.isArray(v) && v.length > 1 && (head + inline(v)).length > 100) {
    return `${head}[\n${v.map((x) => `      ${inline(x)}`).join(',\n')}\n    ]`;
  }
  return head + inline(v);
};
// 把模板文本拆成 [{slug, blocks: Map(key -> 原文)}]
function parseTemplate(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const brands = []; let cur = null, key = null, buf = [];
  const flush = () => { if (cur && key) cur.blocks.set(key, buf.join('\n').replace(/,$/, '')); key = null; buf = []; };
  for (const l of lines) {
    if (l === '  {') { cur = { blocks: new Map() }; brands.push(cur); continue; }
    if (/^  \},?$/.test(l)) { flush(); cur = null; continue; }
    const m = l.match(/^    "([^"]+)": /);
    if (cur && m) { flush(); key = m[1]; buf = [l]; continue; }
    if (cur && key) buf.push(l);
  }
  for (const b of brands) b.slug = JSON.parse(`{${b.blocks.get('slug')}}`).slug;
  return brands;
}
export function formatBrands(list, templateText, templateList) {
  const tpl = templateText ? parseTemplate(templateText) : [];
  const brand = (b) => {
    const t = tpl.find((x) => x.slug === b.slug); const o = templateList?.find((x) => x.slug === b.slug);
    const lines = Object.entries(b).map(([k, v]) => (t && o && t.blocks.has(k) && JSON.stringify(o[k]) === JSON.stringify(v) ? t.blocks.get(k) : fresh(k, v)));
    return `  {\n${lines.join(',\n')}\n  }`;
  };
  return `[\n${list.map(brand).join(',\n')}\n]\n`;
}
