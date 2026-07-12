import { Link, NavLink } from 'react-router-dom'
import Wordmark from './Wordmark'
import XIcon from './XIcon'
import GitHubIcon from './GitHubIcon'

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center rounded-full px-3 py-1.5 text-sm transition-colors ${
    isActive ? 'bg-surface-2 text-text' : 'text-text-dim hover:text-text'
  }`

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
      <Link to="/" className="flex items-baseline gap-2" aria-label="TBTI 首页">
        <Wordmark />
        <span className="hidden text-xs text-text-faint sm:inline">交易人格十六型</span>
      </Link>
      <nav className="flex items-center gap-2">
        <Link
          to="/#types"
          className="flex min-h-11 items-center rounded-full px-3 py-1.5 text-sm text-text-dim transition-colors hover:text-text"
        >
          十六型图鉴
        </Link>
        <NavLink to="/about" className={navClass}>
          关于
        </NavLink>
        <a
          href="https://x.com/wolfyxbt"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TBTI 官方 X 账号 @wolfyxbt"
          className="flex h-11 w-11 items-center justify-center rounded-full text-text-dim transition hover:bg-surface-2 hover:text-text"
        >
          <XIcon />
        </a>
        <a
          href="https://github.com/wolfyxbt/tbti"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="TBTI 的 GitHub 仓库"
          className="flex h-11 w-11 items-center justify-center rounded-full text-text-dim transition hover:bg-surface-2 hover:text-text"
        >
          <GitHubIcon />
        </a>
        <Link
          to="/quiz"
          className="flex min-h-11 items-center rounded-full bg-grape-deep px-4 py-1.5 text-sm font-medium text-white transition hover:brightness-110"
        >
          开始测试
        </Link>
      </nav>
    </header>
  )
}
