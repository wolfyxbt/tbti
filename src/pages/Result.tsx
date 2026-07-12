import { useEffect, useMemo } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import DimBars from '../components/DimBars'
import TypeProfile from '../components/TypeProfile'
import SharePanel from '../components/SharePanel'
import { getType, GROUP_THEMES, groupOf } from '../data/types'
import { isValidCode } from '../lib/scoring'
import type { TbtiResult } from '../lib/scoring'
import { clearQuiz, loadResult } from '../lib/storage'

export default function Result() {
  const params = useParams<{ code?: string }>()
  const [search] = useSearchParams()
  const navigate = useNavigate()

  const code = (params.code ?? search.get('type') ?? '').toUpperCase()
  const type = isValidCode(code) ? getType(code) : undefined
  // 刚答完时结果走路由 state（localStorage 被禁也能看到个人得分），否则回退本地存储
  const fromState = (useLocation().state ?? null) as TbtiResult | null
  const stored = useMemo(() => loadResult(), [])
  const personal = fromState?.code === code ? fromState : stored?.code === code ? stored : null
  const personalScores = personal?.scores

  useEffect(() => {
    if (type) {
      document.title = `${type.code}「${type.nameZh}」· TBTI 交易人格十六型`
    }
  }, [type])

  if (!type) {
    return (
      <div className="min-h-dvh">
        <SiteHeader />
        <main className="mx-auto max-w-xl px-6 py-24 text-center">
          <p className="font-display text-5xl font-extrabold text-text-faint">404</p>
          <h1 className="mt-4 font-zh text-2xl">没有这个类型码</h1>
          <p className="mt-2 text-sm text-text-dim">
            类型码由四个字母组成，例如 AHRT、DLIC。
          </p>
          <Link
            to="/quiz"
            className="mt-8 inline-block rounded-full bg-grape-deep px-8 py-3 font-zh text-lg tracking-widest text-white"
          >
            去测一个真的
          </Link>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const theme = GROUP_THEMES[groupOf(type.code)]

  function retake() {
    clearQuiz()
    navigate('/quiz')
  }

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* 类型揭晓：分享图海报即门面（含形象、类型与四维条） */}
        <section className="mt-6">
          <p className="text-xs font-medium tracking-[0.3em] text-text-faint uppercase">
            {personalScores ? '你的交易人格是' : 'TBTI 类型档案'}
          </p>
          <h1 className="anim-rise mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              className="font-display text-4xl font-extrabold tracking-wide sm:text-5xl"
              style={{ color: theme.color }}
            >
              {type.code}
            </span>
            <span className="font-zh text-3xl tracking-wider text-text sm:text-4xl">
              {type.nameZh}
            </span>
            <span className="font-zh text-base text-text-dim">{type.slogan}</span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-text-dim">{type.tagline}</p>
          <div className="anim-pop mt-5" style={{ animationDelay: '0.1s' }}>
            <SharePanel type={type} scores={personalScores} />
          </div>
        </section>

        {/* 四维得分 */}
        <section className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-zh text-xl tracking-wide text-text">
              {personalScores ? '你的 RFDC 四维' : '这一型的 RFDC 四维'}
            </h2>
            {!personalScores && (
              <p className="text-xs text-text-faint">
                这是类型的典型取向。
                <Link to="/quiz" className="underline underline-offset-2 hover:text-text-dim">
                  测测你自己的 →
                </Link>
              </p>
            )}
          </div>
          <div className="mt-4">
            <DimBars scores={personalScores} code={type.code} />
          </div>
        </section>

        {/* 详解 */}
        <section className="mt-10">
          <TypeProfile type={type} />
        </section>

        {/* 再测 */}
        <section className="mt-10 flex flex-wrap items-center justify-center gap-4 rounded-3xl border border-line-soft bg-surface p-8">
          <button
            type="button"
            onClick={retake}
            className="rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-8 py-3 font-zh text-lg tracking-widest text-white transition hover:brightness-110 active:scale-95"
          >
            再测一次
          </button>
          <Link
            to="/#types"
            className="rounded-full border border-line px-8 py-3 font-zh text-lg tracking-widest text-text-dim transition hover:border-text-dim hover:text-text"
          >
            看其他十五型
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
