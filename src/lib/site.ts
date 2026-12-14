// 站点常量与导航。所有站内主要文字锚点在 SEO-ANCHOR-MAP.json 中登记，这里只保留模板需要的部分。
export const SITE = {
  url: 'https://jichangzhuzhu.world',
  name: '机场猪猪',
  nameEn: 'Piggy Network Blog',
  slogan: '机场猪猪——猪猪懂网络，选购有依据。',
  tagline: '从读者的实际网络需求出发，探索好用的机场、发现高性价比套餐，分享值得了解的网络知识与上网工具。',
  // 站点描述：首页 meta description、og:description 与 WebSite 结构化数据共用
  description: '机场猪猪专注于机场推荐、便宜机场、高性价比机场、品牌套餐分析及科学上网知识，持续分享机场选购指南、节点线路、客户端知识与原创网络技术文章。',
  lang: 'zh-CN',
  launch: '2026-12-12',
  dataDate: '2026-12-14', // 资料库版本；页面上的品牌资料时间以 src/data/providers.json 为准
  disclaimer: '本站属于原创研究与编辑博客，不是未经授权的同名机场服务商官方网站。',
};

export const AUTHOR = {
  id: 'kelvin',
  name: '凯文',
  url: '/author/kelvin/',
  avatar: '/images/author/kevin-avatar.png',
  avatar96: '/images/author/kevin-avatar-96.webp',
  avatar160: '/images/author/kevin-avatar-160.webp',
  email: 'wongkelvin1995@gmail.com',
  bioMinimal: '凯文，网络爱好者，机场猪猪的作者与编辑，关注网络知识、机场品牌资料与套餐价格。',
  bioShort:
    '凯文是一名网络爱好者，在机场猪猪担任作者与编辑，主要整理网络基础知识、机场品牌资料、节点线路与套餐价格，重视资料来源与信息时效；涉及推广返利的品牌会在页面上明确披露。',
  knowsAbout: ['网络基础知识', '机场品牌资料研究', '套餐价格与性价比分析', '网络节点与线路', '代理客户端使用', '服务运营风险观察'],
};

export const NAV = [
  { href: '/', label: '首页' },
  { href: '/articles/', label: '原创文章' },
  { href: '/knowledge/', label: '网络知识' },
  { href: '/clients/', label: '客户端' },
  { href: '/ai/', label: 'AI工具' },
  { href: '/providers/', label: '品牌资料' },
  { href: '/recommend/', label: '国内机场推荐', highlight: true },
];

export const FOOTER_GROUPS = [
  {
    title: '内容门户',
    links: [
      { href: '/articles/', label: '全部原创文章' },
      { href: '/knowledge/', label: '网络知识百科' },
      { href: '/ai/', label: 'AI工具百科' },
      { href: '/clients/', label: '代理客户端知识' },
    ],
  },
  {
    title: '机场研究',
    links: [
      { href: '/recommend/', label: '国内机场推荐' },
      { href: '/providers/', label: '全部机场品牌' },
      { href: '/assessment/', label: '机场综合评分' },
      { href: '/pricing/', label: '机场价格' },
      { href: '/topics/value/', label: '性价比机场' },
    ],
  },
  {
    title: '安全与风险',
    links: [
      { href: '/security/provider-risk/', label: '跑路机场' },
      { href: '/security/free-nodes/', label: '永久免费节点' },
      { href: '/security/fake-websites/', label: '假机场官网' },
    ],
  },
  {
    title: '关于本站',
    links: [
      { href: '/about/', label: '关于机场猪猪' },
      { href: '/author/kelvin/', label: '作者：凯文' },
      { href: '/editorial-policy/', label: '编辑政策' },
      { href: '/disclosure/', label: '商业关系披露' },
      { href: '/sources/', label: '资料来源' },
      { href: '/contact/', label: '联系与纠错' },
      { href: '/privacy/', label: '隐私政策' },
      { href: '/changelog/', label: '更新日志' },
    ],
  },
];

export const DISCLOSURE_TEXT = '披露：本页包含推广链接。你通过这些链接注册或购买时，本站可能获得返利。返利不影响本站的资料记录与分维度评分；编辑推荐顺序属于编辑意见，不代表测评成绩。';

export const abs = (path: string) => new URL(path, SITE.url).toString();

export function fmtDate(d: Date | string) {
  const x = typeof d === 'string' ? new Date(d) : d;
  return `${x.getUTCFullYear()}年${x.getUTCMonth() + 1}月${x.getUTCDate()}日`;
}
export function isoDate(d: Date | string) {
  const x = typeof d === 'string' ? new Date(d) : d;
  return x.toISOString().slice(0, 10);
}
// ISO 8601 带时区（北京时间），用于结构化数据与 article:published_time
export function isoDateTime(d: Date | string) {
  return `${isoDate(d)}T09:00:00+08:00`;
}
