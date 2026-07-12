/**
 * 2894×1612 分享图前端合成（PLAN §3.4,尺寸按产品要求调整）
 * 构图：左侧白色角色卡（拟人形象主体）+ 右侧类型信息；深色海报风，用该型色组配色。
 */

import { groupOf } from '../data/types'
import type { GroupKey, TbtiType } from '../data/types'
import { DIMENSIONS } from '../data/dimensions'
import type { DimScore } from './scoring'

export const SHARE_W = 2894
export const SHARE_H = 1612

const DIM_HEX: Record<string, string> = {
  R: '#a78bfa',
  F: '#4ade80',
  D: '#38bdf8',
  C: '#fbbf24',
}

/** 分享图保持深色海报风，用亮色板（与站内 Light 主题的 GROUP_THEMES 解耦） */
const POSTER_THEMES: Record<GroupKey, { color: string; colorDeep: string }> = {
  AR: { color: '#a78bfa', colorDeep: '#7c5cf0' },
  AI: { color: '#4ade80', colorDeep: '#22c55e' },
  DR: { color: '#38bdf8', colorDeep: '#0ea5e9' },
  DI: { color: '#fbbf24', colorDeep: '#f59e0b' },
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

async function ensureFonts() {
  try {
    await Promise.all([
      document.fonts.load('800 290px Unbounded'),
      document.fonts.load('600 64px Unbounded'),
      document.fonts.load('400 190px "ZCOOL QingKe HuangYou"'),
    ])
  } catch {
    // 字体加载失败时用回退字体照常绘制
  }
}

/** scores 提供时绘制个人四维百分比条；缺省时绘制该型典型取向（不标数值） */
export async function renderShareImage(type: TbtiType, scores?: DimScore[]): Promise<Blob> {
  const theme = POSTER_THEMES[groupOf(type.code)]
  const [img] = await Promise.all([loadImage(type.image), ensureFonts()])

  const canvas = document.createElement('canvas')
  canvas.width = SHARE_W
  canvas.height = SHARE_H
  const ctx = canvas.getContext('2d')!

  /* ---------- 背景：深墨蓝 + 色组辉光 + 细网格 + 几何块面 ---------- */
  ctx.fillStyle = '#0b0f1a'
  ctx.fillRect(0, 0, SHARE_W, SHARE_H)

  let glow = ctx.createRadialGradient(700, 800, 120, 700, 800, 1050)
  glow.addColorStop(0, hexA(theme.color, 0.30))
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SHARE_W, SHARE_H)

  glow = ctx.createRadialGradient(2660, 120, 80, 2660, 120, 820)
  glow.addColorStop(0, hexA(theme.color, 0.13))
  glow.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, SHARE_W, SHARE_H)

  // 细网格
  ctx.strokeStyle = 'rgba(139,148,176,0.07)'
  ctx.lineWidth = 1.5
  for (let x = 0; x <= SHARE_W; x += 96) {
    ctx.beginPath()
    ctx.moveTo(x + 0.5, 0)
    ctx.lineTo(x + 0.5, SHARE_H)
    ctx.stroke()
  }
  for (let y = 0; y <= SHARE_H; y += 96) {
    ctx.beginPath()
    ctx.moveTo(0, y + 0.5)
    ctx.lineTo(SHARE_W, y + 0.5)
    ctx.stroke()
  }

  // 低多边形装饰块面（右下 / 右上，呼应形象画风）
  poly(ctx, [[2894, 1612], [2320, 1612], [2894, 1015]], hexA(theme.color, 0.10))
  poly(ctx, [[2894, 1612], [2500, 1612], [2894, 1255]], hexA(theme.color, 0.14))
  poly(ctx, [[2160, 0], [2570, 0], [2280, 190]], hexA(theme.color, 0.08))
  poly(ctx, [[1195, 1518], [1280, 1438], [1358, 1518]], hexA(theme.color, 0.35))

  /* ---------- 左侧：角色卡（主体） ---------- */
  const cardX = 170
  const cardSize = 1160
  const cardY = (SHARE_H - cardSize) / 2
  // 卡片辉光边
  ctx.save()
  ctx.shadowColor = hexA(theme.color, 0.55)
  ctx.shadowBlur = 90
  rounded(ctx, cardX, cardY, cardSize, cardSize, 88)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.restore()
  // 色组描边
  rounded(ctx, cardX, cardY, cardSize, cardSize, 88)
  ctx.strokeStyle = hexA(theme.color, 0.85)
  ctx.lineWidth = 10
  ctx.stroke()
  // 角色（方形贴合卡片）
  ctx.save()
  rounded(ctx, cardX + 16, cardY + 16, cardSize - 32, cardSize - 32, 72)
  ctx.clip()
  ctx.drawImage(img, cardX + 16, cardY + 16, cardSize - 32, cardSize - 32)
  ctx.restore()
  // 卡片下缘类型码小签
  ctx.fillStyle = theme.colorDeep
  rounded(ctx, cardX + cardSize / 2 - 168, cardY + cardSize - 52, 336, 104, 52)
  ctx.fill()
  ctx.fillStyle = '#ffffff'
  ctx.font = '600 56px Unbounded, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(type.code, cardX + cardSize / 2, cardY + cardSize + 2)

  /* ---------- 右侧：类型信息 ---------- */
  const infoX = 1520
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'

  // 品牌行
  ctx.font = '600 60px Unbounded, sans-serif'
  const letters = 'TBTI'.split('')
  let bx = infoX
  for (let i = 0; i < letters.length; i++) {
    ctx.fillStyle = DIM_HEX[DIMENSIONS[i].key]
    ctx.fillText(letters[i], bx, 192)
    bx += ctx.measureText(letters[i]).width + 8
  }
  ctx.fillStyle = '#8b94b0'
  ctx.font = '44px "ZCOOL QingKe HuangYou", "PingFang SC", sans-serif'
  ctx.fillText('交易人格十六型', bx + 36, 188)

  // 类型码（大）
  const codeGrad = ctx.createLinearGradient(infoX, 240, infoX + 1200, 480)
  codeGrad.addColorStop(0, theme.color)
  codeGrad.addColorStop(1, theme.colorDeep)
  ctx.fillStyle = codeGrad
  ctx.font = '800 260px Unbounded, sans-serif'
  ctx.fillText(type.code, infoX - 10, 472)

  // 中文名
  ctx.fillStyle = '#ffffff'
  ctx.font = '400 150px "ZCOOL QingKe HuangYou", "PingFang SC", sans-serif'
  const nameW = ctx.measureText(type.nameZh).width
  ctx.fillText(type.nameZh, infoX, 668)
  // 名字底衬色块
  ctx.fillStyle = hexA(theme.color, 0.35)
  ctx.fillRect(infoX + 4, 686, nameW - 4, 16)

  // slogan（独立一行，避免与长名字挤压）
  ctx.fillStyle = '#c6cde4'
  ctx.font = '54px "ZCOOL QingKe HuangYou", "PingFang SC", sans-serif'
  ctx.fillText(type.slogan, infoX + 2, 786)

  /* ---------- 四维横条（与站内 DimBars 同一视觉：从中线向占优极延伸） ---------- */
  const labelX = infoX
  const trackX = infoX + 136
  const trackW = 640
  const trackH = 26
  const pole1X = trackX + trackW + 28
  const pctX = 2806
  const rows0 = 872
  const rowH = 160

  DIMENSIONS.forEach((dim, i) => {
    const ry = rows0 + i * rowH
    const letter = type.code[i]
    const chosenFirst = letter === dim.poles[0].letter
    const score = scores?.[i]
    const toward = score ? score.towardFirst : chosenFirst ? 0.88 : 0.12
    const pct = Math.round((chosenFirst ? toward : 1 - toward) * 100)
    const color = DIM_HEX[dim.key]
    const trackY = ry
    const midY = trackY + trackH / 2

    ctx.textBaseline = 'middle'

    // 两端极名
    ctx.font = '46px "ZCOOL QingKe HuangYou", "PingFang SC", sans-serif'
    ctx.fillStyle = chosenFirst ? color : '#6b7488'
    ctx.fillText(dim.poles[0].name, labelX, midY)
    ctx.fillStyle = chosenFirst ? '#6b7488' : color
    ctx.fillText(dim.poles[1].name, pole1X, midY)

    // 轨道 + 中线
    ctx.fillStyle = 'rgba(139,148,176,0.20)'
    rounded(ctx, trackX, trackY, trackW, trackH, trackH / 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.28)'
    ctx.fillRect(trackX + trackW / 2 - 1.5, trackY - 6, 3, trackH + 12)

    // 从中线向占优侧延伸
    const half = Math.abs(toward - 0.5) * trackW
    if (half > 4) {
      const cx = trackX + trackW / 2
      ctx.fillStyle = color
      rounded(ctx, toward >= 0.5 ? cx - half : cx, trackY, half, trackH, trackH / 2)
      ctx.fill()
    }

    // 右侧：占优极 + 百分比（个人结果才有数值）
    const chosenName = (chosenFirst ? dim.poles[0] : dim.poles[1]).name
    ctx.textAlign = 'right'
    ctx.fillStyle = color
    ctx.font = '600 50px "ZCOOL QingKe HuangYou", "PingFang SC", sans-serif'
    ctx.fillText(scores ? `${chosenName} ${pct}%` : chosenName, pctX, midY)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
  })

  /* ---------- 站点地址（右下角） ---------- */
  ctx.textAlign = 'right'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#8b94b0'
  ctx.font = '600 38px Unbounded, sans-serif'
  ctx.fillText('wolfyxbt.github.io/tbti', pctX, 1556)
  ctx.textAlign = 'left'

  /* ---------- 导出 ---------- */
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('toBlob failed'))), 'image/png')
  })
}

/* ---------- 小工具 ---------- */

function hexA(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.closePath()
}

function poly(ctx: CanvasRenderingContext2D, pts: [number, number][], fill: string) {
  ctx.beginPath()
  ctx.moveTo(pts[0][0], pts[0][1])
  for (const [x, y] of pts.slice(1)) ctx.lineTo(x, y)
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.fill()
}
