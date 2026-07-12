import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { DIMENSIONS, DIM_COLORS } from '../data/dimensions'
import { ABOUT_INTRO, ABOUT_HOW, DISCLAIMER_FULL } from '../data/copy'

export default function About() {
  useEffect(() => {
    document.title = '关于 RFDC 四维模型 · TBTI 交易人格十六型'
  }, [])

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <section className="pt-8">
          <h1 className="font-zh text-3xl tracking-widest sm:text-4xl">关于 TBTI</h1>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-text-dim sm:text-base">
            {ABOUT_INTRO.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-zh text-2xl tracking-wider">RFDC 四个维度</h2>
          <div className="mt-4 space-y-4">
            {DIMENSIONS.map((dim) => (
              <div key={dim.key} className="rounded-2xl border border-line-soft bg-surface p-5">
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-display text-2xl font-extrabold"
                    style={{ color: DIM_COLORS[dim.key] }}
                  >
                    {dim.key}
                  </span>
                  <span className="font-zh text-xl">{dim.name}</span>
                  <span className="text-xs text-text-faint">{dim.en}</span>
                </div>
                <p className="mt-1.5 text-sm text-text-dim">{dim.asks}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {dim.poles.map((pole) => (
                    <div key={pole.letter} className="rounded-xl bg-ink p-3.5">
                      <div className="text-sm font-semibold" style={{ color: DIM_COLORS[dim.key] }}>
                        {pole.letter} · {pole.name}
                        <span className="ml-1.5 text-xs font-normal text-text-faint">{pole.en}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-text-dim">{pole.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-zh text-2xl tracking-wider">它是怎么测的</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-text-dim sm:text-base">
            {ABOUT_HOW.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              两极打平时，会按更保守的一端判定（防守 / 低频 / 理性 / 顺势），并在结果页标注「边界型」。
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-gold/30 bg-gold/5 p-5 sm:p-6">
          <h2 className="font-zh text-xl tracking-wider text-gold">免责声明</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-dim">
            {DISCLAIMER_FULL.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 text-center">
          <Link
            to="/quiz"
            className="inline-block rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-10 py-3.5 font-zh text-lg tracking-widest text-white transition hover:brightness-110 active:scale-95"
          >
            开始测试
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
