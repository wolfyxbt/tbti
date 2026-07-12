import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import { DIMENSIONS } from '../data/dimensions'
import { TYPES, GROUP_THEMES, groupOf } from '../data/types'
import type { GroupKey } from '../data/types'
import { SUBTITLE } from '../data/copy'

const GROUP_ORDER: GroupKey[] = ['AR', 'AI', 'DR', 'DI']
const DIM_TINTS = ['text-grape', 'text-leek', 'text-tide', 'text-gold']

export default function Landing() {
  useEffect(() => {
    document.title = 'TBTI 交易人格十六型 · 测出你的交易人格'
  }, [])

  return (
    <div className="min-h-dvh">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {/* Hero */}
        <section className="flex flex-col items-center pt-10 pb-6 text-center sm:pt-14">
          <p className="anim-rise text-xs font-medium tracking-[0.35em] text-text-faint uppercase">
            Trader Behavior Type Indicator
          </p>
          <h1
            className="anim-rise mt-4 font-display text-6xl font-extrabold tracking-wide sm:text-8xl"
            style={{ animationDelay: '0.08s' }}
          >
            {'TBTI'.split('').map((ch, i) => (
              <span key={i} className={DIM_TINTS[i]}>
                {ch}
              </span>
            ))}
          </h1>
          <p
            className="anim-rise mt-3 font-zh text-2xl tracking-[0.3em] text-text sm:text-3xl"
            style={{ animationDelay: '0.16s' }}
          >
            {SUBTITLE}
          </p>
          <p
            className="anim-rise mt-5 max-w-md text-sm leading-relaxed text-text-dim sm:text-base"
            style={{ animationDelay: '0.24s' }}
          >
            钻石手还是纸手？聪明钱还是接盘侠？
            <br />
            24 道快问快答，3 分钟，用四维模型看清你的交易人格。
          </p>

          <div
            className="anim-rise mt-8 flex flex-col items-center gap-3"
            style={{ animationDelay: '0.32s' }}
          >
            <Link
              to="/quiz"
              className="rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-10 py-4 font-zh text-xl tracking-widest text-white shadow-pop transition hover:brightness-110 active:scale-95"
            >
              开始测试
            </Link>
            <a
              href="#types"
              className="text-sm text-text-dim underline decoration-line underline-offset-4 transition hover:text-text"
            >
              先逛逛下面的十六型图鉴 ↓
            </a>
          </div>
        </section>

        {/* 十六型图鉴（直接放主页，进来即可浏览） */}
        <section id="types" className="mt-12 scroll-mt-24">
          <h2 className="text-center font-zh text-2xl tracking-widest text-text sm:text-3xl">
            十六种交易人格
          </h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-text-dim">
            按 R×D 分成四个色组：同组的人，冒险的胃口和拍板的方式相近。点开卡片看完整档案。
          </p>

          {GROUP_ORDER.map((groupKey) => {
            const theme = GROUP_THEMES[groupKey]
            const members = TYPES.filter((t) => groupOf(t.code) === groupKey)
            return (
              <div key={groupKey} className="mt-10">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 rotate-45 rounded-[4px]"
                    style={{ background: theme.color }}
                  />
                  <h3 className="font-zh text-xl tracking-wider" style={{ color: theme.color }}>
                    {theme.name}
                  </h3>
                  <div className="h-px flex-1 bg-line-soft" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                  {members.map((t) => (
                    <Link
                      key={t.code}
                      to={`/types/${t.code}`}
                      className="group overflow-hidden rounded-2xl border border-line-soft bg-surface transition hover:-translate-y-1 hover:border-line hover:shadow-pop"
                    >
                      <div className="relative bg-white">
                        {/* 半透明类型码水印 */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-1.5 left-2 z-10 font-display text-5xl font-extrabold tracking-wide select-none sm:text-6xl"
                          style={{ color: theme.color, opacity: 0.22 }}
                        >
                          {t.code}
                        </span>
                        <img
                          src={t.image}
                          alt={`TBTI 类型 ${t.nameZh}`}
                          loading="lazy"
                          className="aspect-square w-full object-cover transition group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-x-0 bottom-0 h-1"
                          style={{ background: theme.color }}
                        />
                      </div>
                      <div className="p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="font-display text-xs font-semibold tracking-widest"
                            style={{ color: theme.color }}
                          >
                            {t.code}
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-xs text-text-faint transition group-hover:border-text-dim group-hover:text-text"
                          >
                            ↗
                          </span>
                        </div>
                        <div className="mt-0.5 font-zh text-lg text-text">{t.nameZh}</div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-text-faint">
                          {t.slogan}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </section>

        {/* 四维一瞥（点到为止，不剧透两极判断） */}
        <section className="mt-16">
          <h2 className="text-center font-zh text-2xl tracking-widest text-text">
            四个维度，十六种人格
          </h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm text-text-dim">
            每个维度两极相对，四个字母拼出你的类型。答完才揭晓，先别偷看。
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DIMENSIONS.map((dim, i) => (
              <div
                key={dim.key}
                className="rounded-2xl border border-line-soft bg-surface p-4 text-center"
              >
                <div className={`font-display text-3xl font-extrabold ${DIM_TINTS[i]}`}>
                  {dim.key}
                </div>
                <div className="mt-1 font-zh text-lg">{dim.name}</div>
                <div className="mt-1 text-xs text-text-faint">{dim.en}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 底部 CTA */}
        <section className="mt-16 rounded-3xl border border-line-soft bg-surface p-8 text-center sm:p-12">
          <h2 className="font-zh text-2xl tracking-widest sm:text-3xl">你是哪一型？</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-text-dim">
            没有好坏，只有默认设置。看清它，再决定要不要改。
          </p>
          <Link
            to="/quiz"
            className="mt-6 inline-block rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-10 py-3.5 font-zh text-lg tracking-widest text-white transition hover:brightness-110 active:scale-95"
          >
            测出我的类型
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
