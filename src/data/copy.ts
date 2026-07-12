/**
 * 站点文案：免责声明、分享模板、About(PLAN §3.1 / §10 / Phase 0)
 */

export const BRAND = 'TBTI'
export const BRAND_FULL = 'Trader Behavior Type Indicator'
export const SUBTITLE = '交易人格十六型'

export const DISCLAIMER_SHORT =
  'TBTI 仅供自我认知与娱乐，不构成任何投资建议；交易有风险，入市需谨慎。'

export const DISCLAIMER_FULL = [
  'TBTI（Trader Behavior Type Indicator）是一个关于「交易行为偏好」的趣味自测，结果只描述你做决定时的风格倾向，不评价能力，也不预测收益。',
  '本测试不构成任何投资建议、荐股或收益承诺；任何一种风格都可能赚钱，也都可能亏钱。请勿依据测试结果做出真实交易决策。',
  '测试灵感来自常见的四维类型测试框架，与 MBTI® 及其商标持有方无任何关联。',
  '你的所有作答仅保存在本机浏览器中，我们不收集、不上传你的答案。',
  '为了解整体访问情况，站点使用匿名的访问统计（Google Tag Manager）；它不涉及你的作答内容。',
]

/** 分享文案模板（结果页「复制文案」） */
export function shareText(code: string, nameZh: string, url: string): string {
  return `我的交易人格是 ${code}「${nameZh}」！\n\n你是钻石手还是纸手？是聪明钱还是接盘侠？\n3 分钟测出你的 TBTI 交易人格 → ${url}`
}

export const ABOUT_INTRO = [
  'TBTI 把交易者的行为偏好拆成四个互相独立的维度，每个维度有两极。四个字母拼在一起，就是你的交易人格类型，一共 16 种。',
  '它测的是「你天然舒服的做法」，不是「正确的做法」。两极没有好坏：进攻不等于鲁莽，防守不等于胆小；顺势不等于盲从，逆势不等于聪明。看清自己的默认设置，才谈得上扬长避短。',
]

export const ABOUT_HOW = [
  '每次测试从更大的题库里随机抽出 24 道快问快答，日常选择和交易场景混着来，每道题只为看清你的一个偏好。重测会遇到不同的题目组合。',
  '每道题只计入一个维度；每个维度独立计分，得分高的一极成为你的字母。四个维度互不换算，也互不影响。',
]
