/**
 * 组卷器：从 48 题池中抽出一份 24 题试卷
 * - 每维 6 题，同意方向正反各 3（混编）
 * - 每轮为 R/F/D/C 的随机排列，任意相邻两题不同维
 * - rand 可注入（测试用）；默认 Math.random
 */

import { DIM_ORDER, getDimension } from '../data/dimensions'
import type { DimKey } from '../data/dimensions'
import { PER_DIM, QUESTIONS } from '../data/questions'
import type { Question } from '../data/questions'

function shuffle<T>(items: T[], rand: () => number): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function samplePaper(rand: () => number = Math.random): Question[] {
  // 每维：两个方向桶各抽 3 题，维内打乱
  const perDim = {} as Record<DimKey, Question[]>
  for (const key of DIM_ORDER) {
    const dim = getDimension(key)
    const pool = QUESTIONS.filter((q) => q.dim === key)
    const first = shuffle(pool.filter((q) => q.agree === dim.poles[0].letter), rand).slice(0, 3)
    const second = shuffle(pool.filter((q) => q.agree === dim.poles[1].letter), rand).slice(0, 3)
    perDim[key] = shuffle([...first, ...second], rand)
  }

  // 6 轮 × 每轮 4 维随机排列；轮与轮衔接处避免同维相邻
  const paper: Question[] = []
  let prev: DimKey | null = null
  const rounds = PER_DIM
  for (let round = 0; round < rounds; round++) {
    const order = shuffle([...DIM_ORDER], rand)
    if (order[0] === prev) {
      const j = 1 + Math.floor(rand() * (order.length - 1))
      ;[order[0], order[j]] = [order[j], order[0]]
    }
    for (const key of order) paper.push(perDim[key][round])
    prev = order[order.length - 1]
  }
  return paper
}
