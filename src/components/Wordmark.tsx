/** TBTI 字标：四个字母对应 RFDC 四维色 */

const LETTER_COLORS = ['text-grape', 'text-leek', 'text-tide', 'text-gold']

export default function Wordmark({ className = 'text-xl' }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-wider ${className}`}>
      {'TBTI'.split('').map((ch, i) => (
        <span key={i} className={LETTER_COLORS[i]}>
          {ch}
        </span>
      ))}
    </span>
  )
}
