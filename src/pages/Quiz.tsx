import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Wordmark from '../components/Wordmark'
import { SCALE_LABELS } from '../data/questions'
import type { Question } from '../data/questions'
import { samplePaper } from '../lib/paper'
import { computeResult, isComplete } from '../lib/scoring'
import type { AnswerMap } from '../lib/scoring'
import { clearQuiz, loadAnswers, loadPaper, saveAnswers, savePaper, saveResult } from '../lib/storage'

const ADVANCE_DELAY = 300

/** 恢复上次未答完的试卷，否则现抽一份新卷 */
function initPaper(): Question[] {
  const saved = loadPaper()
  if (saved) return saved
  const fresh = samplePaper()
  savePaper(fresh)
  return fresh
}

export default function Quiz() {
  const navigate = useNavigate()
  const [paper, setPaper] = useState<Question[]>(initPaper)
  const [answers, setAnswers] = useState<AnswerMap>(() => loadAnswers())
  const [index, setIndex] = useState(() => {
    const saved = loadAnswers()
    const firstUnanswered = paper.findIndex((q) => saved[q.id] === undefined)
    return firstUnanswered === -1 ? 0 : firstUnanswered
  })
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const mountedRef = useRef(false)
  const TOTAL = paper.length
  const question = paper[index]
  const answeredCount = useMemo(
    () => paper.filter((q) => answers[q.id] !== undefined).length,
    [paper, answers],
  )

  useEffect(() => {
    document.title = `答题 ${index + 1}/${TOTAL} · TBTI 交易人格十六型`
  }, [index, TOTAL])

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  // 切题后把焦点移到题干：读屏自动朗读新题，键盘用户就近续 Tab（跳过首次挂载）
  useEffect(() => {
    if (mountedRef.current) headingRef.current?.focus()
    else mountedRef.current = true
  }, [index])

  // 桌面端 1–5 快速选择
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key >= '1' && e.key <= '5') select(Number(e.key) - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  function finish(finalAnswers: AnswerMap) {
    if (!isComplete(finalAnswers, paper)) return
    const result = computeResult(finalAnswers, paper)
    saveResult(result)
    navigate(`/result/${result.code}`, { state: result })
  }

  function select(value: number) {
    if (timer.current) clearTimeout(timer.current)
    const next = { ...answers, [question.id]: value }
    setAnswers(next)
    saveAnswers(next)
    timer.current = setTimeout(() => {
      if (index < TOTAL - 1) {
        setIndex(index + 1)
      } else {
        finish(next)
      }
    }, ADVANCE_DELAY)
  }

  function restart() {
    if (timer.current) clearTimeout(timer.current)
    clearQuiz()
    // 重新开始即换一份新卷，避免重复遇到同样的题
    const fresh = samplePaper()
    savePaper(fresh)
    setPaper(fresh)
    setAnswers({})
    setIndex(0)
  }

  const selected = answers[question.id]
  const progress = ((index + (selected !== undefined ? 1 : 0)) / TOTAL) * 100

  return (
    <div className="flex min-h-dvh flex-col">
      {/* 顶栏：品牌 + 隐私提示 + 大号计数 + 进度线 */}
      <header className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <Link to="/" className="flex items-center gap-2.5" aria-label="回到首页">
              <span aria-hidden="true" className="h-px w-6 bg-grape" />
              <Wordmark className="text-base" />
              <span className="truncate text-xs tracking-[0.25em] text-text-dim">
                / 交易人格测试
              </span>
            </Link>
            <p className="mt-2 pl-[34px] text-xs text-text-faint">答案只保存在这台设备</p>
          </div>
          <div className="shrink-0 text-right">
            <span className="font-display text-4xl font-extrabold text-text sm:text-5xl">
              {index + 1}
            </span>
            <span className="font-display text-sm font-semibold text-text-faint"> / {TOTAL}</span>
          </div>
        </div>
        <div
          className="mt-4 h-1 overflow-hidden rounded-full bg-surface-2"
          role="progressbar"
          aria-valuenow={answeredCount}
          aria-valuemin={0}
          aria-valuemax={TOTAL}
          aria-label="答题进度"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-grape via-tide to-leek transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* 题区 */}
      <main className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center overflow-hidden px-4 py-10 sm:px-6">
        {/* 背景题号水印 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-[62%] font-display text-[17rem] leading-none font-extrabold text-text/6 select-none sm:block"
        >
          {index + 1}
        </span>

        <div key={question.id} className="anim-rise relative">
          <p className="text-xs font-medium tracking-[0.3em] text-text-faint">凭第一感觉选</p>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-4 min-h-20 max-w-3xl text-2xl leading-snug font-bold text-text outline-none sm:min-h-28 sm:text-4xl"
          >
            {question.text}
          </h1>

          {/* 5 点量表：桌面横排刻度卡，移动端纵向列表 */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {SCALE_LABELS.map((label, value) => {
              const active = selected === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => select(value)}
                  aria-pressed={active}
                  className={`option-btn flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left sm:min-h-32 sm:flex-col sm:items-stretch sm:p-4 ${
                    active
                      ? 'border-transparent bg-grape-deep text-white'
                      : 'border-line-soft bg-surface text-text hover:border-line hover:bg-surface-2'
                  }`}
                >
                  <span className="flex items-center gap-3 sm:flex-1 sm:flex-col sm:items-start sm:gap-2">
                    <span
                      className={`font-display text-sm font-semibold ${
                        active ? 'text-white/80' : 'text-text-faint'
                      }`}
                    >
                      {value + 1}
                    </span>
                    <span className="text-base font-medium">{label}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 shrink-0 rounded-full border transition sm:self-end ${
                      active ? 'border-white bg-white' : 'border-line bg-transparent'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* 底部操作行 */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                if (index > 0) {
                  if (timer.current) clearTimeout(timer.current)
                  setIndex(index - 1)
                }
              }}
              disabled={index === 0}
              className="min-h-11 rounded-full border border-line-soft px-5 py-2 text-sm text-text-dim transition enabled:hover:border-line enabled:hover:text-text disabled:opacity-40"
            >
              ← 上一题
            </button>

            <p className="text-xs text-text-faint">
              已答 {answeredCount} / {TOTAL}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={restart}
                className="underline decoration-line underline-offset-2 transition hover:text-text-dim"
              >
                重新开始
              </button>
            </p>

            {answeredCount === TOTAL ? (
              <button
                type="button"
                onClick={() => finish(answers)}
                className="min-h-11 rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-7 py-2 font-zh text-base tracking-widest text-white transition hover:brightness-110 active:scale-95"
              >
                查看结果
              </button>
            ) : (
              <span aria-hidden="true" className="min-w-24" />
            )}
          </div>

          <p className="mt-8 hidden text-center text-xs text-text-faint sm:block">
            桌面端可按 1–5 快速选择
          </p>
        </div>
      </main>
    </div>
  )
}
