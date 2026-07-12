/**
 * RFDC 四维模型定义（PLAN §2）
 * 每维两极；poles[0] 为「正分极」，该维得分为正时取 poles[0].letter。
 * 平局默认极（tieBreak）按 PLAN §4.1:R→D、F→L、D→R、C→T。
 */

export type DimKey = 'R' | 'F' | 'D' | 'C'
export type Letter = 'A' | 'D' | 'H' | 'L' | 'R' | 'I' | 'T' | 'C'

export interface Pole {
  letter: Letter
  name: string
  en: string
  /** 一句话人话解释（结果页用） */
  desc: string
}

export interface Dimension {
  key: DimKey
  name: string
  en: string
  /** 这一维在测什么（结果页 / About 才展示） */
  asks: string
  poles: [Pole, Pole]
  tieBreak: Letter
}

export const DIMENSIONS: Dimension[] = [
  {
    key: 'R',
    name: '风险偏好',
    en: 'Risk',
    asks: '面对机会与风险，你先想赢多少，还是先想别输？',
    poles: [
      {
        letter: 'A',
        name: '进攻',
        en: 'Attack',
        desc: '机会优先：敢下重手博赔率，先上车再系安全带。',
      },
      {
        letter: 'D',
        name: '防守',
        en: 'Defense',
        desc: '本金优先：先想清最坏情况，留足退路才出手。',
      },
    ],
    tieBreak: 'D',
  },
  {
    key: 'F',
    name: '出手频率',
    en: 'Frequency',
    asks: '你是常常调仓换手的行动派，还是定了就不动的长线派？',
    poles: [
      {
        letter: 'H',
        name: '高频',
        en: 'High',
        desc: '动作密：盯得勤、调得快，喜欢随时响应变化。',
      },
      {
        letter: 'L',
        name: '低频',
        en: 'Low',
        desc: '动作少：决定慢慢做，做了就长期执行，不爱折腾。',
      },
    ],
    tieBreak: 'L',
  },
  {
    key: 'D',
    name: '决策驱动',
    en: 'Decision',
    asks: '拍板那一下，你靠规则清单，还是靠直觉手感？',
    poles: [
      {
        letter: 'R',
        name: '理性',
        en: 'Rule',
        desc: '规则派：研究、清单、计划先行，按系统执行。',
      },
      {
        letter: 'I',
        name: '情绪',
        en: 'Intuition',
        desc: '直觉派：感觉对了就上，状态与心情写进每个决定。',
      },
    ],
    tieBreak: 'R',
  },
  {
    key: 'C',
    name: '市场位置',
    en: 'Conviction',
    asks: '人潮涌来时，你是跟着走，还是掉头走？',
    poles: [
      {
        letter: 'T',
        name: '顺势',
        en: 'Trend',
        desc: '跟随动量：相信热度与趋势，人多的地方有肉吃。',
      },
      {
        letter: 'C',
        name: '逆势',
        en: 'Contrarian',
        desc: '逆向博弈：别人恐惧我贪婪，专挑冷门与拐点。',
      },
    ],
    tieBreak: 'T',
  },
]

export const DIM_ORDER: DimKey[] = ['R', 'F', 'D', 'C']

export function getDimension(key: DimKey): Dimension {
  return DIMENSIONS.find((d) => d.key === key)!
}

/** 每维对应的可视化色 token（与 §7.1.2 四色组同源） */
export const DIM_COLORS: Record<DimKey, string> = {
  R: 'var(--color-grape)',
  F: 'var(--color-leek)',
  D: 'var(--color-tide)',
  C: 'var(--color-gold)',
}
