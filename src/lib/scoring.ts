/**
 * 计分引擎（PLAN §4.1）
 * - 每题归属一维；5 点量表，答案索引 0..4 映射为 -2..+2
 * - agree 极为 poles[0] 时加正分，为 poles[1] 时加负分
 * - 每维独立：正和 → poles[0],负和 → poles[1],零和 → tieBreak 默认极
 */

import { DIM_ORDER, getDimension } from '../data/dimensions'
import type { DimKey, Letter } from '../data/dimensions'
import type { Question } from '../data/questions'

/** questionId → 答案索引（0..4） */
export type AnswerMap = Record<number, number>

export interface DimScore {
  dim: DimKey
  /** 该维判定的字母 */
  letter: Letter
  /** 原始分，正 → poles[0],负 → poles[1];每维 6 题，范围 -12..+12 */
  raw: number
  /** poles[0] 方向的占比 0..1（可视化用） */
  towardFirst: number
  /** 是否平局（按默认极判定） */
  tie: boolean
}

export interface TbtiResult {
  /** 四字母类型码，顺序 R,F,D,C,如 'AHRT' */
  code: string
  scores: DimScore[]
}

export const MAX_PER_DIM = 12

/** 针对一份试卷（组卷结果）校验作答完整性 */
export function isComplete(answers: AnswerMap, questions: Question[]): boolean {
  return questions.every((q) => {
    const a = answers[q.id]
    return typeof a === 'number' && a >= 0 && a <= 4
  })
}

/** 按试卷计分：answers 以题目 id 为键，questions 为该次测试抽出的 24 题 */
export function computeResult(answers: AnswerMap, questions: Question[]): TbtiResult {
  if (!isComplete(answers, questions)) {
    throw new Error('answers incomplete')
  }

  const sums: Record<DimKey, number> = { R: 0, F: 0, D: 0, C: 0 }

  for (const q of questions) {
    const value = answers[q.id] - 2 // -2..+2
    const dim = getDimension(q.dim)
    const sign = q.agree === dim.poles[0].letter ? 1 : -1
    sums[q.dim] += value * sign
  }

  const scores: DimScore[] = DIM_ORDER.map((key) => {
    const dim = getDimension(key)
    const raw = sums[key]
    const tie = raw === 0
    const letter = tie ? dim.tieBreak : raw > 0 ? dim.poles[0].letter : dim.poles[1].letter
    return {
      dim: key,
      letter,
      raw,
      towardFirst: (raw + MAX_PER_DIM) / (MAX_PER_DIM * 2),
      tie,
    }
  })

  return { code: scores.map((s) => s.letter).join(''), scores }
}

/** 校验类型码合法性（路由参数用） */
export function isValidCode(code: string): boolean {
  if (code.length !== 4) return false
  return DIM_ORDER.every((key, i) => {
    const dim = getDimension(key)
    return dim.poles.some((p) => p.letter === code[i])
  })
}

/** 对立类型：四维全翻 */
export function oppositeCode(code: string): string {
  return DIM_ORDER.map((key, i) => {
    const dim = getDimension(key)
    return dim.poles[0].letter === code[i] ? dim.poles[1].letter : dim.poles[0].letter
  }).join('')
}

/** 相似类型：只翻一维，共 4 个近邻，附带差异说明 */
export function neighborCodes(code: string): { code: string; flipped: DimKey }[] {
  return DIM_ORDER.map((key, i) => {
    const dim = getDimension(key)
    const flippedLetter = dim.poles[0].letter === code[i] ? dim.poles[1].letter : dim.poles[0].letter
    return {
      code: code.slice(0, i) + flippedLetter + code.slice(i + 1),
      flipped: key,
    }
  })
}
