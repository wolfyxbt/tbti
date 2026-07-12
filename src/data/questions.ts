/**
 * 题库（48 题池，每次测试抽 24 题组卷，见 lib/paper.ts）
 * - 每维 12 题，同意方向正反各 6,生活与交易场景混合
 * - 出题唯一标准：高效判别该维属性；题面口语化，看完即可凭本能作答
 * - 禁止出现维度标签词与交易行话（有单测拦截）；答题界面不展示 dim / agree
 * - id 一经发布保持稳定（localStorage 组卷与答案按 id 恢复）
 * - 本版经 4 视角对抗审查修订（口语自然度/速答性/计分方向/跨维污染）
 */

import type { DimKey } from './dimensions'

/** 各维合法的极字母（编译期拦截 dim 与 agree 不匹配） */
type PoleOf = { R: 'A' | 'D'; F: 'H' | 'L'; D: 'R' | 'I'; C: 'T' | 'C' }

export type Question = {
  [K in DimKey]: {
    /** 稳定 id,用于组卷与 localStorage 恢复 */
    id: number
    text: string
    dim: K
    /** 「像我」程度越高，越倾向该极 */
    agree: PoleOf[K]
  }
}[DimKey]

/** 5 点同意度量表（§3.2） */
export const SCALE_LABELS = ['完全不像我', '不太像我', '说不准', '比较像我', '非常像我'] as const

/** 每次测试从池中抽取的题数 */
export const PAPER_SIZE = 24
/** 每维抽取题数 */
export const PER_DIM = 6

export const QUESTIONS: Question[] = [
  /* ---------- R 风险偏好：进攻 A(1-6)/ 防守 D(7-12) ---------- */
  { id: 1, text: '看好的机会，我宁愿追错，也不想错过。', dim: 'R', agree: 'A' },
  { id: 2, text: '看准了我就敢押大的，不喜欢小打小闹地试。', dim: 'R', agree: 'A' },
  { id: 3, text: '手里有点闲钱，我就想拿去搏一把。', dim: 'R', agree: 'A' },
  { id: 4, text: '那种要么翻倍、要么腰斩的东西，我反而更来劲。', dim: 'R', agree: 'A' },
  { id: 5, text: '赚了钱我就想乘胜追击，不急着落袋为安。', dim: 'R', agree: 'A' },
  { id: 6, text: '「富贵险中求」这句话，我是认的。', dim: 'R', agree: 'A' },
  { id: 7, text: '手里必须留一笔不能动的钱，我才睡得踏实。', dim: 'R', agree: 'D' },
  { id: 8, text: '比起能赚多少，我更在意别把本钱亏掉。', dim: 'R', agree: 'D' },
  { id: 9, text: '要押上大半积蓄的事，说得再好我也不干。', dim: 'R', agree: 'D' },
  { id: 10, text: '亏不起的钱我碰都不碰，亏得起的才拿来玩。', dim: 'R', agree: 'D' },
  { id: 11, text: '再想要的东西，借钱去买这种事我绝对不干。', dim: 'R', agree: 'D' },
  { id: 12, text: '我宁可少赚一点，也不想天天坐过山车。', dim: 'R', agree: 'D' },

  /* ---------- F 出手频率：高频 H(13-18)/ 低频 L(19-24) ---------- */
  { id: 13, text: '我一天要看好几次行情和账户，不看心里就痒痒。', dim: 'F', agree: 'H' },
  { id: 14, text: '手机一响我就想马上点开，攒着不看会难受。', dim: 'F', agree: 'H' },
  { id: 15, text: '购物车里的东西，我今天加明天删，折腾个不停。', dim: 'F', agree: 'H' },
  { id: 16, text: '点了外卖，我总忍不住反复看骑手到哪儿了。', dim: 'F', agree: 'H' },
  { id: 17, text: '发出去的朋友圈，我会忍不住反复看有没有新点赞。', dim: 'F', agree: 'H' },
  { id: 18, text: '壁纸、歌单、手机壳，我隔三差五就要换一换。', dim: 'F', agree: 'H' },
  { id: 19, text: '东西买完就完事，之后降没降价我从来不看。', dim: 'F', agree: 'L' },
  { id: 20, text: '一部手机我能用到实在不行了才换。', dim: 'F', agree: 'L' },
  { id: 21, text: '我的头像和签名，几年都不带换的。', dim: 'F', agree: 'L' },
  { id: 22, text: '剧更新了我也不急着追，攒够几集再一口气看。', dim: 'F', agree: 'L' },
  { id: 23, text: '常去的就那几家店，我不太爱开发新地方。', dim: 'F', agree: 'L' },
  { id: 24, text: '闹钟、铃声这些，从设置好那天起我就没动过。', dim: 'F', agree: 'L' },

  /* ---------- D 决策驱动：理性 R(25-30)/ 情绪 I(31-36) ---------- */
  { id: 25, text: '买大件之前，我一定先做功课：比参数、比价格。', dim: 'D', agree: 'R' },
  { id: 26, text: '我喜欢把事情列成清单，一项项划掉才舒服。', dim: 'D', agree: 'R' },
  { id: 27, text: '让我拍板可以，先把数据和理由摆出来。', dim: 'D', agree: 'R' },
  { id: 28, text: '合同、说明书这种东西，我会真的一条条看完。', dim: 'D', agree: 'R' },
  { id: 29, text: '菜做砸了我都要琢磨一下，到底是哪一步出了错。', dim: 'D', agree: 'R' },
  { id: 30, text: '组装家具我都照图纸一步步来，从不跳步骤。', dim: 'D', agree: 'R' },
  { id: 31, text: '很多东西我就是看着顺眼才买的，没什么别的理由。', dim: 'D', agree: 'I' },
  { id: 32, text: '心情一好，我花钱立马就大方起来。', dim: 'D', agree: 'I' },
  { id: 33, text: '我常凭第一感觉做决定，理由都是事后找的。', dim: 'D', agree: 'I' },
  { id: 34, text: '逛一圈下来，我手里总会多几样计划外的东西。', dim: 'D', agree: 'I' },
  { id: 35, text: '气氛一到，别人一开口，我就容易头脑一热答应下来。', dim: 'D', agree: 'I' },
  { id: 36, text: '点菜我基本不纠结，凭感觉点，好不好吃再说。', dim: 'D', agree: 'I' },

  /* ---------- C 市场位置：顺势 T(37-42)/ 逆势 C(43-48) ---------- */
  { id: 37, text: '身边人都买了同一个东西，我也会手痒想来一个。', dim: 'C', agree: 'T' },
  { id: 38, text: '选餐厅我先看评分，分高人多的才放心。', dim: 'C', agree: 'T' },
  { id: 39, text: '爆火的剧、歌、新地方，我都想去凑一凑热闹。', dim: 'C', agree: 'T' },
  { id: 40, text: '越是大家都在喊涨的东西，我越想上车。', dim: 'C', agree: 'T' },
  { id: 41, text: '门口排长队的店，我默认它肯定有点东西。', dim: 'C', agree: 'T' },
  { id: 42, text: '涨得正猛的东西，我觉得它多半还会接着涨。', dim: 'C', agree: 'T' },
  { id: 43, text: '直播间里被抢疯的东西，我第一反应是里面有坑。', dim: 'C', agree: 'C' },
  { id: 44, text: '越是没人光顾的小摊小店，我越觉得能淘到宝。', dim: 'C', agree: 'C' },
  { id: 45, text: '大家都急着脱手的时候，我反而觉得机会来了。', dim: 'C', agree: 'C' },
  { id: 46, text: '什么东西一旦火到满大街都是，我反而就不想要了。', dim: 'C', agree: 'C' },
  { id: 47, text: '一件事要是所有人都看好，我就忍不住想唱反调。', dim: 'C', agree: 'C' },
  { id: 48, text: '别人都放弃的东西，我总想捡起来看看值不值。', dim: 'C', agree: 'C' },
]

/** 按 id 快速取题 */
export const QUESTION_MAP: ReadonlyMap<number, Question> = new Map(
  QUESTIONS.map((q) => [q.id, q]),
)
