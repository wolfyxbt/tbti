import { Link } from 'react-router-dom'
import { DISCLAIMER_SHORT } from '../data/copy'
import XIcon from './XIcon'
import GitHubIcon from './GitHubIcon'

export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-5xl px-4 pb-10 sm:px-6">
      <div className="border-t border-line-soft pt-6 text-center text-xs leading-relaxed text-text-faint">
        <p>{DISCLAIMER_SHORT}</p>
        <p className="mt-2">
          TBTI · Trader Behavior Type Indicator ·{' '}
          <Link to="/about" className="underline decoration-line underline-offset-2 hover:text-text-dim">
            完整免责声明
          </Link>
        </p>
        <div className="mt-3 flex items-center justify-center gap-6">
          <a
            href="https://x.com/wolfyxbt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-text-faint transition hover:text-text-dim"
          >
            <XIcon className="h-3.5 w-3.5" />
            @wolfyxbt
          </a>
          <a
            href="https://github.com/wolfyxbt/tbti"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-text-faint transition hover:text-text-dim"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
