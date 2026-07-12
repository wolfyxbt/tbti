import { useEffect, useRef, useState } from 'react'
import type { TbtiType } from '../data/types'
import type { DimScore } from '../lib/scoring'
import { renderShareImage, SHARE_W, SHARE_H } from '../lib/shareImage'

/** 分享区：分享图预览（含个人四维条）+ 下载 / 复制图片（PLAN §3.4） */
export default function SharePanel({ type, scores }: { type: TbtiType; scores?: DimScore[] }) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const blobRef = useRef<Blob | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    let cancelled = false
    let url: string | null = null
    setPreviewUrl(null)
    renderShareImage(type, scores)
      .then((blob) => {
        if (cancelled) return
        blobRef.current = blob
        url = URL.createObjectURL(blob)
        setPreviewUrl(url)
      })
      .catch(() => {
        if (!cancelled) setToast('分享图生成失败，请刷新重试')
      })
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [type, scores])

  function showToast(message: string) {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }

  function download() {
    if (!blobRef.current) return
    const a = document.createElement('a')
    const url = URL.createObjectURL(blobRef.current)
    a.href = url
    a.download = `TBTI-${type.code}-${SHARE_W}x${SHARE_H}.png`
    a.click()
    // 同步 revoke 在 iOS Safari 上可能中断下载，延迟释放
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    showToast('已开始下载')
  }

  async function copyImage() {
    const blob = blobRef.current
    if (!blob) return
    try {
      if (!navigator.clipboard || typeof ClipboardItem === 'undefined') throw new Error('unsupported')
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      showToast('分享图已复制到剪贴板')
    } catch {
      download()
      showToast('当前浏览器不支持复制图片，已转为下载')
    }
  }

  return (
    <section aria-label="分享你的类型">
      <div className="overflow-hidden rounded-2xl border border-line-soft bg-surface shadow-pop">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt={`TBTI ${type.code} ${type.nameZh} 分享图`}
            width={SHARE_W}
            height={SHARE_H}
            className="w-full"
          />
        ) : (
          <div
            className="flex w-full items-center justify-center text-sm text-text-faint"
            style={{ aspectRatio: `${SHARE_W}/${SHARE_H}` }}
          >
            分享图生成中…
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={download}
          disabled={!previewUrl}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-grape-deep to-tide-ink px-6 py-2.5 text-sm font-medium text-white shadow-pop transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <DownloadIcon />
          下载分享图
        </button>
        <button
          type="button"
          onClick={copyImage}
          disabled={!previewUrl}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-medium text-text transition hover:border-text-dim hover:bg-surface-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <CopyIcon />
          复制图片
        </button>
      </div>

      <div aria-live="polite" className="mt-3 h-5 text-sm text-leek">
        {toast}
      </div>
    </section>
  )
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}
