/**
 * 本地暂存（PLAN §3.2 / §6）：答案与结果都只存在本机浏览器
 */

import { isValidCode } from './scoring'
import type { AnswerMap, TbtiResult } from './scoring'
import { PAPER_SIZE, PER_DIM, QUESTION_MAP } from '../data/questions'
import type { Question } from '../data/questions'
import { DIM_ORDER } from '../data/dimensions'

const ANSWERS_KEY = 'tbti.answers.v1'
const RESULT_KEY = 'tbti.result.v1'
const PAPER_KEY = 'tbti.paper.v1'

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 隐私模式等场景下静默失败：不影响本次会话答题
  }
}

export function loadAnswers(): AnswerMap {
  const raw = read<Record<string, unknown>>(ANSWERS_KEY)
  if (!raw || typeof raw !== 'object') return {}
  // 只保留 0..4 整数的合法答案，旧版本/被篡改的数据直接丢弃
  const clean: AnswerMap = {}
  for (const [k, v] of Object.entries(raw)) {
    if (Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 4) {
      clean[Number(k)] = v as number
    }
  }
  return clean
}

export function saveAnswers(answers: AnswerMap) {
  write(ANSWERS_KEY, answers)
}

export function loadResult(): TbtiResult | null {
  const r = read<TbtiResult>(RESULT_KEY)
  // 形状校验：code 与 scores 必须自洽（code 由 scores 派生），否则当作没有结果
  if (
    !r ||
    typeof r.code !== 'string' ||
    !isValidCode(r.code) ||
    !Array.isArray(r.scores) ||
    r.scores.length !== 4 ||
    r.scores.some(
      (s, i) =>
        !s ||
        s.letter !== r.code[i] ||
        typeof s.towardFirst !== 'number' ||
        !(s.towardFirst >= 0 && s.towardFirst <= 1),
    )
  ) {
    return null
  }
  return r
}

export function saveResult(result: TbtiResult) {
  write(RESULT_KEY, result)
}

/** 恢复上次组卷（存 id 列表）；结构不合法则返回 null,由调用方重新抽卷 */
export function loadPaper(): Question[] | null {
  const ids = read<unknown[]>(PAPER_KEY)
  if (!Array.isArray(ids) || ids.length !== PAPER_SIZE) return null
  if (new Set(ids).size !== PAPER_SIZE) return null
  const questions: Question[] = []
  for (const id of ids) {
    const q = typeof id === 'number' ? QUESTION_MAP.get(id) : undefined
    if (!q) return null
    questions.push(q)
  }
  // 每维恰好 PER_DIM 题才算合法试卷
  for (const key of DIM_ORDER) {
    if (questions.filter((q) => q.dim === key).length !== PER_DIM) return null
  }
  return questions
}

export function savePaper(questions: Question[]) {
  write(PAPER_KEY, questions.map((q) => q.id))
}

export function clearQuiz() {
  try {
    localStorage.removeItem(ANSWERS_KEY)
    localStorage.removeItem(RESULT_KEY)
    localStorage.removeItem(PAPER_KEY)
  } catch {
    // ignore
  }
}
