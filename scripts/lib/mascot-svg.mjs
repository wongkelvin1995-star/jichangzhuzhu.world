// 与 src/components/Mascot.astro 同一套原创小猪图形（本站自绘），供生成封面、图标、分享图使用。
const FACE = `
  <path d="M60 78 L50 30 Q49 20 58 24 L100 52 Z" fill="#F4C5D3" stroke="#C76B88" stroke-width="5" stroke-linejoin="round"/>
  <path d="M188 78 L198 30 Q199 20 190 24 L148 52 Z" fill="#F4C5D3" stroke="#C76B88" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="124" cy="122" rx="92" ry="84" fill="#F9DCE5" stroke="#C76B88" stroke-width="5"/>
  <path d="M46 92 Q124 18 202 92 L192 104 Q124 52 56 104 Z" fill="#C76B88"/>
  <path d="M100 66 Q112 58 124 62 Q136 58 148 66 Q136 70 124 70 Q112 70 100 66Z" fill="#FFF5F7"/>
  <circle cx="124" cy="65" r="5" fill="#FFF5F7"/>
  <ellipse cx="90" cy="120" rx="8" ry="10" fill="#382E35"/><circle cx="93" cy="116" r="3" fill="#fff"/>
  <ellipse cx="158" cy="120" rx="8" ry="10" fill="#382E35"/><circle cx="161" cy="116" r="3" fill="#fff"/>
  <ellipse cx="70" cy="148" rx="13" ry="8" fill="#F2A7BE" opacity=".75"/>
  <ellipse cx="178" cy="148" rx="13" ry="8" fill="#F2A7BE" opacity=".75"/>
  <ellipse cx="124" cy="152" rx="32" ry="22" fill="#F4C5D3" stroke="#C76B88" stroke-width="5"/>
  <ellipse cx="113" cy="152" rx="5.5" ry="8" fill="#9E4566"/><ellipse cx="135" cy="152" rx="5.5" ry="8" fill="#9E4566"/>
  <path d="M110 184 Q124 194 138 184" stroke="#382E35" stroke-width="4" fill="none" stroke-linecap="round"/>`;

const POSES = {
  wave: `<g><path d="M212 150 Q236 128 232 104" stroke="#C76B88" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="232" cy="98" rx="13" ry="12" fill="#F9DCE5" stroke="#C76B88" stroke-width="5"/><path d="M244 78 q6 -6 12 0 M248 92 q8 -2 10 6" stroke="#C76B88" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  book: `<g transform="translate(176 160) rotate(-8)"><rect x="0" y="0" width="70" height="52" rx="6" fill="#fff" stroke="#C76B88" stroke-width="4"/><path d="M35 4 V48" stroke="#C76B88" stroke-width="3"/><path d="M8 14 H28 M8 24 H28 M8 34 H24 M42 14 H62 M42 24 H62 M42 34 H58" stroke="#F2A7BE" stroke-width="3" stroke-linecap="round"/></g>`,
  signal: `<g transform="translate(214 70)" fill="none" stroke="#C76B88" stroke-linecap="round"><circle cx="0" cy="40" r="6" fill="#C76B88" stroke="none"/><path d="M-14 26 A20 20 0 0 1 14 26" stroke-width="5"/><path d="M-26 14 A36 36 0 0 1 26 14" stroke-width="5"/><path d="M-38 2 A52 52 0 0 1 38 2" stroke-width="5" opacity=".55"/></g>`,
  shield: `<g transform="translate(184 140)"><path d="M30 0 L60 10 V34 Q60 60 30 72 Q0 60 0 34 V10 Z" fill="#fff" stroke="#C76B88" stroke-width="5" stroke-linejoin="round"/><path d="M17 36 L27 46 L45 26" stroke="#2F6B57" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  chart: `<g transform="translate(180 150)"><rect x="0" y="0" width="70" height="60" rx="8" fill="#fff" stroke="#C76B88" stroke-width="4"/><rect x="12" y="34" width="10" height="16" rx="2" fill="#F2A7BE"/><rect x="30" y="22" width="10" height="28" rx="2" fill="#E08BA5"/><rect x="48" y="12" width="10" height="38" rx="2" fill="#C76B88"/></g>`,
  spark: `<g transform="translate(214 92)" fill="#C76B88"><path d="M0 -28 Q4 -4 28 0 Q4 4 0 28 Q-4 4 -28 0 Q-4 -4 0 -28Z"/><path d="M26 30 Q28 38 36 40 Q28 42 26 50 Q24 42 16 40 Q24 38 26 30Z" opacity=".6"/></g>`,
  plane: `<g transform="translate(208 56) rotate(-18)"><path d="M0 14 L44 8 L56 0 L60 4 L52 14 L60 24 L56 28 L44 20 L0 14Z" fill="#fff" stroke="#C76B88" stroke-width="4" stroke-linejoin="round"/><path d="M20 12 L30 -4 L36 -2 L32 11 M20 16 L30 32 L36 30 L32 17" fill="#fff" stroke="#C76B88" stroke-width="4" stroke-linejoin="round"/></g>`,
};

export function mascotSVG(pose = 'wave', { width = 260, height = 240, shadow = true } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 240" width="${width}" height="${height}">${shadow ? '<ellipse cx="124" cy="226" rx="78" ry="9" fill="#F0E1E6"/>' : ''}${FACE}${POSES[pose] ?? ''}</svg>`;
}

// 方形图标：只取猪脸，居中放在圆角粉色底上
export function iconSVG(size = 512, { rounded = true } = {}) {
  const r = rounded ? size * 0.22 : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="${size}" height="${size}"><rect width="256" height="256" rx="${(r * 256) / size}" fill="#FFF5F7"/><g transform="translate(-8 4) scale(1.1)">${FACE}</g></svg>`;
}
