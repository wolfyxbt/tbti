import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import DimBars from '../components/DimBars'
import TypeProfile from '../components/TypeProfile'
import { getType, GROUP_THEMES, groupOf } from '../data/types'
import { DIMENSIONS } from '../data/dimensions'
import { isValidCode } from '../lib/scoring'

const DIM_TINTS = ['text-grape', 'text-leek', 'text-tide', 'text-gold']

export default function TypeDetail() {
  const { code: rawCode } = useParams<{ code: string }>()
  const code = (rawCode ?? '').toUpperCase()
  const type = isValidCode(code) ? getType(code) : undefined

  useEffect(() => {
    if (type) document.title = `${type.code}「${type.nameZh}」图鉴 · TBTI 交易人格十六型`
  }, [type])

  if (!type) return <Navigate to="/" replace />

  const theme = GROUP_THEMES[groupOf(type.code)]

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <nav className="pt-4 text-xs text-text-faint">
          <Link to="/#types" className="hover:text-text-dim">
            十六型图鉴
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text-dim">
            {type.code} {type.nameZh}
          </span>
        </nav>

        <section className="mt-4 overflow-hidden rounded-3xl border border-line-soft bg-surface">
          <div
            className="h-1.5 w-full"
            style={{ background: `linear-gradient(90deg, ${theme.color}, ${theme.colorDeep})` }}
          />
          <div className="flex flex-col items-center gap-8 p-6 sm:p-10 md:flex-row">
            <div className="anim-pop w-52 shrink-0 sm:w-60">
              <div
                className="overflow-hidden rounded-3xl border-4 bg-white shadow-pop"
                style={{ borderColor: theme.color }}
              >
                <img
                  src={type.image}
                  alt={`TBTI 类型 ${type.nameZh} 拟人形象`}
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
            <div className="min-w-0 text-center md:text-left">
              <p className="text-xs tracking-[0.3em] text-text-faint uppercase">
                {GROUP_THEMES[groupOf(type.code)].name} 组
              </p>
              <h1
                className="mt-2 font-display text-4xl font-extrabold tracking-wide sm:text-6xl"
                style={{ color: theme.color }}
              >
                {type.code}
              </h1>
              <div className="mt-2 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 md:justify-start">
                <span className="font-zh text-3xl tracking-wider sm:text-4xl">{type.nameZh}</span>
                <span className="font-zh text-lg text-text-dim">{type.slogan}</span>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {type.code.split('').map((letter, i) => {
                  const dim = DIMENSIONS[i]
                  const pole = dim.poles.find((p) => p.letter === letter)!
                  return (
                    <span
                      key={dim.key}
                      className={`rounded-full border border-line bg-ink px-3.5 py-1.5 text-sm ${DIM_TINTS[i]}`}
                    >
                      <span className="font-display font-semibold">{letter}</span>
                      <span className="font-zh ml-1.5">{pole.name}</span>
                    </span>
                  )
                })}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-dim">{type.tagline}</p>
              <Link
                to="/quiz"
                className="mt-6 inline-block rounded-full px-7 py-2.5 font-zh text-lg tracking-widest text-white transition hover:brightness-110 active:scale-95"
                style={{ background: theme.colorDeep }}
              >
                测测你是不是{type.nameZh}
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-zh text-xl tracking-wide text-text">这一型的 RFDC 四维</h2>
          <div className="mt-4">
            <DimBars code={type.code} />
          </div>
        </section>

        <section className="mt-10">
          <TypeProfile type={type} />
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
