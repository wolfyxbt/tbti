import { DIMENSIONS, DIM_COLORS } from '../data/dimensions'
import type { DimScore } from '../lib/scoring'

interface Props {
  /** 有本人得分 → 展示个人四维条；否则按 code 展示该型典型取向 */
  scores?: DimScore[]
  code: string
}

/**
 * RFDC 四维得分条（结果页揭晓四维的地方，PLAN §3.3）
 * 条形从中线向占优一极延伸。
 */
export default function DimBars({ scores, code }: Props) {
  const personal = !!scores

  return (
    <div className="space-y-5">
      {DIMENSIONS.map((dim, i) => {
        const score = scores?.[i]
        const letter = personal ? score!.letter : code[i]
        const chosenFirst = letter === dim.poles[0].letter
        const toward = personal ? score!.towardFirst : chosenFirst ? 0.88 : 0.12
        const pct = Math.round((chosenFirst ? toward : 1 - toward) * 100)
        const half = Math.abs(toward - 0.5) * 100 // 距中线的半宽（0..50）
        const color = DIM_COLORS[dim.key]
        const chosenPole = chosenFirst ? dim.poles[0] : dim.poles[1]

        return (
          <div key={dim.key} className="rounded-2xl border border-line-soft bg-surface p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-3">
              <div className="text-sm text-text-dim">
                <span className="font-medium text-text">{dim.name}</span>
                <span className="ml-2 hidden sm:inline">{dim.asks}</span>
              </div>
              <div className="shrink-0 text-sm font-semibold" style={{ color }}>
                {chosenPole.name} {personal ? `${pct}%` : ''}
                {personal && score!.tie && (
                  <span className="ml-1 font-normal text-text-faint">（边界型，按默认判定）</span>
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span
                className={`w-9 shrink-0 text-right text-xs sm:w-12 sm:text-sm ${
                  chosenFirst ? 'font-semibold' : 'text-text-faint'
                }`}
                style={chosenFirst ? { color } : undefined}
              >
                {dim.poles[0].name}
              </span>
              <div className="relative h-3 flex-1 overflow-hidden rounded-full bg-surface-2">
                {/* 中线 */}
                <div className="absolute top-0 left-1/2 h-full w-px bg-line" />
                {/* 从中线向占优侧延伸 */}
                <div
                  className="anim-bar absolute top-0 h-full rounded-full"
                  style={{
                    background: color,
                    width: `${half}%`,
                    ...(toward >= 0.5
                      ? { right: '50%', transformOrigin: 'right center' }
                      : { left: '50%', transformOrigin: 'left center' }),
                  }}
                />
              </div>
              <span
                className={`w-9 shrink-0 text-xs sm:w-12 sm:text-sm ${
                  !chosenFirst ? 'font-semibold' : 'text-text-faint'
                }`}
                style={!chosenFirst ? { color } : undefined}
              >
                {dim.poles[1].name}
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-text-dim sm:text-sm">
              {chosenPole.desc}
            </p>
          </div>
        )
      })}
    </div>
  )
}
