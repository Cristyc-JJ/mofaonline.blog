export interface KeywordMapping {
  keyword: string;
  intent: 'informational' | 'commercial' | 'navigational' | 'troubleshooting';
  targetUrl: string;
  titleHint: string;
}

export const SEO_KEYWORD_MATRIX: KeywordMapping[] = [
  {
    keyword: '魔法上网',
    intent: 'informational',
    targetUrl: '/',
    titleHint: '魔法上网｜3D 魔法学院与未来网络知识、机场推荐与工具指南',
  },
  {
    keyword: '魔法上网指南',
    intent: 'informational',
    targetUrl: '/guides/',
    titleHint: '魔法上网指南：从原理认知到客户端配置的完整入门路径',
  },
  {
    keyword: '魔法上网推荐',
    intent: 'commercial',
    targetUrl: '/airports/',
    titleHint: '魔法上网推荐与 12 家机场资料库对比',
  },
  {
    keyword: '魔法上网机场推荐',
    intent: 'commercial',
    targetUrl: '/rankings/',
    titleHint: '魔法上网机场推荐目录与边缘节点重点评测',
  },
  {
    keyword: '魔法上网工具',
    intent: 'informational',
    targetUrl: '/tutorials/',
    titleHint: '魔法上网工具与跨平台客户端使用教程',
  },
  {
    keyword: '魔法上网软件',
    intent: 'informational',
    targetUrl: '/tutorials/clash-verge-rev/',
    titleHint: '魔法上网软件选型：Clash Verge Rev、Mihomo 与 Shadowrocket',
  },
  {
    keyword: '魔法上网教程',
    intent: 'informational',
    targetUrl: '/tutorials/windows-macos-setup/',
    titleHint: '魔法上网教程：Windows 与 macOS 从零配置订阅指南',
  },
  {
    keyword: '魔法上网怎么设置',
    intent: 'informational',
    targetUrl: '/tutorials/ios-android-setup/',
    titleHint: '魔法上网怎么设置：iOS 与 Android 手机端配置步骤',
  },
  {
    keyword: '魔法上网节点',
    intent: 'informational',
    targetUrl: '/tech/bgp-and-routing/',
    titleHint: '魔法上网节点地区与 BGP 智能选路机制解析',
  },
  {
    keyword: '魔法上网线路',
    intent: 'informational',
    targetUrl: '/tech/iplc-vs-iepl/',
    titleHint: '魔法上网线路：IPLC、IEPL 与公网中转技术区别',
  },
  {
    keyword: '魔法上网稳定吗',
    intent: 'informational',
    targetUrl: '/guides/how-to-choose-airport/',
    titleHint: '魔法上网稳定吗？影响连接质量的关键指标与核验方法',
  },
  {
    keyword: '魔法上网客户端',
    intent: 'informational',
    targetUrl: '/tutorials/mihomo-and-singbox/',
    titleHint: '魔法上网客户端内核解析：Mihomo 与 sing-box',
  },
  {
    keyword: '魔法上网价格',
    intent: 'commercial',
    targetUrl: '/guides/airport-pricing-and-multiplier/',
    titleHint: '魔法上网价格区间、流量倍率与月付/年付选择建议',
  },
  {
    keyword: '魔法上网哪个好',
    intent: 'commercial',
    targetUrl: '/airports/edgenova/',
    titleHint: '魔法上网哪个好？边缘节点 EdgeNova 深度评测与横向对比',
  },
  {
    keyword: '魔法上网常见问题',
    intent: 'informational',
    targetUrl: '/faq/',
    titleHint: '魔法上网常见问题知识库（80+ 实用解答）',
  },
  {
    keyword: '魔法上网连接失败',
    intent: 'troubleshooting',
    targetUrl: '/troubleshooting/subscription-and-timeout/',
    titleHint: '魔法上网连接失败排查：订阅导入、节点超时与端口占用',
  },
  {
    keyword: '魔法上网机场评测',
    intent: 'commercial',
    targetUrl: '/airports/edgenova/',
    titleHint: '魔法上网机场评测标准与边缘节点档案核验',
  },
  {
    keyword: '魔法上网套餐对比',
    intent: 'commercial',
    targetUrl: '/airports/#comparison',
    titleHint: '12 家机场套餐价格、流量与协议横向对比表',
  },
];
