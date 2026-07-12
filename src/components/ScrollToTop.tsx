import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      try {
        document.querySelector(hash)?.scrollIntoView({ block: 'start' })
        return
      } catch {
        // 非法 hash 选择器则回退到滚顶
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
