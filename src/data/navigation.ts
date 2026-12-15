export interface NavItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/airports/', badge: '主推' },
  { label: '机场排行榜', href: '/rankings/' },
  { label: '品牌档案', href: '/airports/#directory' },
  { label: '套餐对比', href: '/airports/#comparison' },
  { label: '魔法上网指南', href: '/guides/' },
  { label: '客户端教程', href: '/tutorials/' },
  { label: '常见问题', href: '/faq/' },
];

export const FOOTER_COLUMNS = [
  {
    title: '机场推荐与评测',
    links: [
      { label: '边缘节点 EdgeNova 深度档案', href: '/airports/edgenova/' },
      { label: '12 家机场推荐目录', href: '/airports/' },
      { label: '机场套餐与价格对比', href: '/airports/#comparison' },
      { label: '机场排行榜说明', href: '/rankings/' },
    ],
  },
  {
    title: '购买指南与选型',
    links: [
      { label: '魔法上网机场怎么选择', href: '/guides/how-to-choose-airport/' },
      { label: '套餐价格、倍率与周期对比', href: '/guides/airport-pricing-and-multiplier/' },
      { label: 'AI 工具与流媒体专题', href: '/guides/ai-and-streaming-guide/' },
      { label: '魔法上网常见误区', href: '/guides/common-myths/' },
    ],
  },
  {
    title: '客户端与线路技术',
    links: [
      { label: 'Clash Verge Rev 教程', href: '/tutorials/clash-verge-rev/' },
      { label: 'Shadowrocket iOS 教程', href: '/tutorials/shadowrocket-ios/' },
      { label: 'IPLC 与 IEPL 专线解析', href: '/tech/iplc-vs-iepl/' },
      { label: '主流代理协议对比', href: '/tech/proxy-protocols/' },
    ],
  },
  {
    title: '故障排查与站内检索',
    links: [
      { label: '故障排查实验室', href: '/troubleshooting/' },
      { label: '订阅导入与连接超时修复', href: '/troubleshooting/subscription-and-timeout/' },
      { label: '84+ 常见问题解答', href: '/faq/' },
      { label: '全站内容搜索', href: '/search/' },
    ],
  },
];
