/**
 * 指定注册入口统一管理文件
 * 严格原样保存项目所有者提供的 12 家机场官方/指定注册链接（含协议、路径、参数与大小写）
 */
export const AIRPORT_REGISTER_LINKS = {
  edgenova: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
  jilianyun: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
  guangnianti: 'https://gnt001.gntvipaff.cc/#/?code=5bgItxnH',
  sujie: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
  kuaili: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
  kexinyun: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
  yunjiexian: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
  dalaoyun: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
  huanqiuti: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
  shandianshu: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
  liulianyun: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
  shenxing: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
} as const;

export type AirportId = keyof typeof AIRPORT_REGISTER_LINKS;
