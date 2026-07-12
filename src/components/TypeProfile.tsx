import { Link } from 'react-router-dom'
import { getType, GROUP_THEMES, groupOf } from '../data/types'
import type { TbtiType } from '../data/types'
import { getDimension } from '../data/dimensions'
import { neighborCodes, oppositeCode } from '../lib/scoring'

/** 类型详解 + 相似/对立（结果页与单型页共用，PLAN §3.3） */
export default function TypeProfile({ type, linkBase = '/types' }: { type: TbtiType; linkBase?: string }) {
  const theme = GROUP_THEMES[groupOf(type.code)]
  const opposite = getType(oppositeCode(type.code))!
  const neighbors = neighborCodes(type.code)

  return (
    <div className="space-y-10">
      {/* 特质 / 优势 / 风险 */}
      <section className="grid gap-4 md:grid-cols-3">
        <ProfileCard title="性格特质" accent={theme.color} items={type.traits} />
        <ProfileCard title="天生优势" accent="var(--color-leek)" items={type.strengths} />
        <ProfileCard title="危险时刻" accent="var(--color-gold)" items={type.risks} />
      </section>

      {/* 适合的风格 */}
      <section
        className="rounded-2xl border border-line-soft p-5 sm:p-6"
        style={{ background: theme.soft }}
      >
        <h3 className="font-zh text-lg tracking-wide" style={{ color: theme.color }}>
          适合的市场与节奏
        </h3>
        <p className="mt-2 leading-relaxed text-text">{type.fit}</p>
        <p className="mt-3 text-xs text-text-faint">* 风格画像，不构成投资建议。</p>
      </section>

      {/* 相似 / 对立 */}
      <section>
        <h3 className="font-zh text-lg tracking-wide text-text">相似与对立</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {neighbors.map((n) => {
            const t = getType(n.code)!
            const dim = getDimension(n.flipped)
            const myLetter = type.code[['R', 'F', 'D', 'C'].indexOf(n.flipped)]
            const myPole = dim.poles.find((p) => p.letter === myLetter)!
            const otherPole = dim.poles.find((p) => p.letter !== myLetter)!
            return (
              <Link
                key={n.code}
                to={`${linkBase}/${n.code}`}
                className="group flex items-center gap-3 rounded-2xl border border-line-soft bg-surface p-3 transition hover:border-line hover:bg-surface-2"
              >
                <img
                  src={t.image}
                  alt={`TBTI 类型 ${t.nameZh}`}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-xl bg-white object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-sm font-semibold tracking-wide text-text">
                      {t.code}
                    </span>
                    <span className="font-zh text-base">{t.nameZh}</span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-text-dim">
                    只差一维：{dim.name}上从「{myPole.name}」换成「{otherPole.name}」
                  </p>
                </div>
              </Link>
            )
          })}
        </div>

        <Link
          to={`${linkBase}/${opposite.code}`}
          className="mt-3 flex items-center gap-4 rounded-2xl border border-line-soft bg-surface p-4 transition hover:border-line hover:bg-surface-2"
        >
          <img
            src={opposite.image}
            alt={`TBTI 类型 ${opposite.nameZh}`}
            loading="lazy"
            className="h-16 w-16 shrink-0 rounded-xl bg-white object-cover"
          />
          <div className="min-w-0">
            <div className="text-xs font-medium tracking-widest text-text-faint">
              你的镜像对立面 · 四维全反
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display font-semibold tracking-wide text-text">
                {opposite.code}
              </span>
              <span className="font-zh text-lg">{opposite.nameZh}</span>
            </div>
            <p className="mt-0.5 text-xs leading-relaxed text-text-dim sm:text-sm">
              {opposite.tagline}
            </p>
          </div>
        </Link>
      </section>
    </div>
  )
}

function ProfileCard({ title, accent, items }: { title: string; accent: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-line-soft bg-surface p-5">
      <h3 className="font-zh text-lg tracking-wide" style={{ color: accent }}>
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-text">
            <span
              className="mt-1.5 h-2 w-2 shrink-0 rotate-45"
              style={{ background: accent, opacity: 0.8 }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
