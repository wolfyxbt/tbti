import { describe, it, expect } from 'vitest'
import {
  computeResult,
  isComplete,
  isValidCode,
  oppositeCode,
  neighborCodes,
  MAX_PER_DIM,
} from './scoring'
import type { AnswerMap } from './scoring'
import { samplePaper } from './paper'
import { PAPER_SIZE, PER_DIM, QUESTIONS } from '../data/questions'
import type { Question } from '../data/questions'
import { DIMENSIONS, DIM_ORDER, getDimension } from '../data/dimensions'
import { TYPES } from '../data/types'

/** 确定性组卷（rand 恒为 0:洗牌退化为恒等） */
const fixedPaper = () => samplePaper(() => 0)

/** 构造答案：题目 agree 极在目标码里 → 非常像我（4），否则完全不像我（0） */
function answersFor(code: string, paper: Question[]): AnswerMap {
  const answers: AnswerMap = {}
  for (const q of paper) {
    answers[q.id] = code.includes(q.agree) ? 4 : 0
  }
  return answers
}

function allNeutral(paper: Question[]): AnswerMap {
  const answers: AnswerMap = {}
  for (const q of paper) answers[q.id] = 2
  return answers
}

describe('题库池结构约束', () => {
  it('共 48 题，每维 12 题，id 唯一', () => {
    expect(QUESTIONS).toHaveLength(48)
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(48)
    for (const dim of DIM_ORDER) {
      expect(QUESTIONS.filter((q) => q.dim === dim)).toHaveLength(12)
    }
  })

  it('每维两个方向各 6 题', () => {
    for (const dim of DIM_ORDER) {
      const d = getDimension(dim)
      const qs = QUESTIONS.filter((q) => q.dim === dim)
      expect(qs.filter((q) => q.agree === d.poles[0].letter)).toHaveLength(6)
      expect(qs.filter((q) => q.agree === d.poles[1].letter)).toHaveLength(6)
    }
  })

  it('题面不出现维度标签词与交易行话（隐蔽性底线）', () => {
    const banned = ['进攻', '防守', '高频', '低频', '理性', '情绪', '顺势', '逆势', '仓位', '止损', 'K 线', '合约', '杠杆']
    for (const q of QUESTIONS) {
      for (const word of banned) {
        expect(q.text).not.toContain(word)
      }
    }
  })
})

describe('组卷器（lib/paper）', () => {
  it('确定性：同一 rand 序列产出同一份卷', () => {
    const a = fixedPaper().map((q) => q.id)
    const b = fixedPaper().map((q) => q.id)
    expect(a).toEqual(b)
  })

  it('每份卷：24 题，每维 6 题，方向 3+3,id 不重复，相邻不同维', () => {
    for (let run = 0; run < 30; run++) {
      const paper = samplePaper()
      expect(paper).toHaveLength(PAPER_SIZE)
      expect(new Set(paper.map((q) => q.id)).size).toBe(PAPER_SIZE)
      for (const key of DIM_ORDER) {
        const dim = getDimension(key)
        const qs = paper.filter((q) => q.dim === key)
        expect(qs).toHaveLength(PER_DIM)
        expect(qs.filter((q) => q.agree === dim.poles[0].letter)).toHaveLength(3)
        expect(qs.filter((q) => q.agree === dim.poles[1].letter)).toHaveLength(3)
      }
      for (let i = 1; i < paper.length; i++) {
        expect(paper[i].dim).not.toBe(paper[i - 1].dim)
      }
    }
  })

  it('多次抽卷会得到不同的题目组合（重测不重复）', () => {
    const sets = new Set<string>()
    for (let run = 0; run < 5; run++) {
      sets.add(
        samplePaper()
          .map((q) => q.id)
          .sort((a, b) => a - b)
          .join(','),
      )
    }
    expect(sets.size).toBeGreaterThan(1)
  })
})

describe('计分引擎（按卷计分）', () => {
  const paper = fixedPaper()

  it('极值：全选目标极 → 每维 raw = ±12', () => {
    const r = computeResult(answersFor('AHRT', paper), paper)
    expect(r.code).toBe('AHRT')
    for (const s of r.scores) {
      expect(Math.abs(s.raw)).toBe(MAX_PER_DIM)
      expect(s.tie).toBe(false)
    }
    expect(r.scores.map((s) => s.towardFirst)).toEqual([1, 1, 1, 1])
  })

  it('反向极值 → DLIC,towardFirst 全 0', () => {
    const r = computeResult(answersFor('DLIC', paper), paper)
    expect(r.code).toBe('DLIC')
    expect(r.scores.map((s) => s.towardFirst)).toEqual([0, 0, 0, 0])
  })

  it('全答「说不准」→ 四维平局，按默认极 → DLRT', () => {
    const r = computeResult(allNeutral(paper), paper)
    expect(r.code).toBe('DLRT')
    for (const s of r.scores) {
      expect(s.raw).toBe(0)
      expect(s.tie).toBe(true)
      expect(s.towardFirst).toBe(0.5)
    }
  })

  it('全答「非常像我」→ 正反向抵消，同样落在默认极 DLRT', () => {
    const answers: AnswerMap = {}
    for (const q of paper) answers[q.id] = 4
    const r = computeResult(answers, paper)
    expect(r.code).toBe('DLRT')
    expect(r.scores.every((s) => s.tie)).toBe(true)
  })

  it('单维平局不影响其他维', () => {
    const answers = answersFor('AHRT', paper)
    for (const q of paper.filter((q) => q.dim === 'R')) answers[q.id] = 2
    const r = computeResult(answers, paper)
    expect(r.code).toBe('DHRT')
    expect(r.scores[0].tie).toBe(true)
    expect(r.scores.slice(1).every((s) => !s.tie)).toBe(true)
  })

  it('轻微倾向（单题 +1）即可打破平局', () => {
    const answers = allNeutral(paper)
    const firstR = paper.find((q) => q.dim === 'R' && q.agree === 'A')!
    answers[firstR.id] = 3
    const r = computeResult(answers, paper)
    expect(r.code[0]).toBe('A')
    expect(r.scores[0].raw).toBe(1)
    expect(r.scores[0].tie).toBe(false)
  })

  it('16 种类型码全部可达，且随机卷同样成立', () => {
    for (const testPaper of [paper, samplePaper()]) {
      const reached = new Set<string>()
      for (const t of TYPES) {
        const r = computeResult(answersFor(t.code, testPaper), testPaper)
        expect(r.code).toBe(t.code)
        reached.add(r.code)
      }
      expect(reached.size).toBe(16)
    }
  })

  it('答案不完整时拒绝计分', () => {
    const answers = answersFor('AHRT', paper)
    delete answers[paper[0].id]
    expect(isComplete(answers, paper)).toBe(false)
    expect(() => computeResult(answers, paper)).toThrow()
  })

  it('答案越界视为不完整', () => {
    const answers = answersFor('AHRT', paper)
    answers[paper[0].id] = 5
    expect(isComplete(answers, paper)).toBe(false)
  })
})

describe('类型码工具', () => {
  it('isValidCode', () => {
    expect(isValidCode('AHRT')).toBe(true)
    expect(isValidCode('DLIC')).toBe(true)
    expect(isValidCode('ABCD')).toBe(false)
    expect(isValidCode('AHR')).toBe(false)
    expect(isValidCode('XXXX')).toBe(false)
  })

  it('对立类型：四维全翻', () => {
    expect(oppositeCode('AHRT')).toBe('DLIC')
    expect(oppositeCode('DLIC')).toBe('AHRT')
    expect(oppositeCode('DHRC')).toBe('ALIT')
  })

  it('相似类型：恰好 4 个一维之差的近邻', () => {
    const n = neighborCodes('AHRT')
    expect(n.map((x) => x.code)).toEqual(['DHRT', 'ALRT', 'AHIT', 'AHRC'])
    expect(n.map((x) => x.flipped)).toEqual(['R', 'F', 'D', 'C'])
  })

  it('每个类型码都能在 DIMENSIONS 中找到对应极', () => {
    for (const t of TYPES) {
      t.code.split('').forEach((letter, i) => {
        const dim = DIMENSIONS[i]
        expect(dim.poles.some((p) => p.letter === letter)).toBe(true)
      })
    }
  })
})
