import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { useThemeStore } from '@/stores/useThemeStore'

const links = [
  ['Home', '#home'],
  ['Find Jobs', '#jobs'],
  ['How It Works', '#how-it-works'],
  ['About', '#about'],
] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { dark, toggle } = useThemeStore()

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 pt-3">
      {/* Pill navbar */}
      <header className="w-full max-w-5xl rounded-2xl border border-slate-200/80 bg-white/90 shadow-lg backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/90">
        <div className="flex h-16 items-center justify-between px-5">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex">
            {links.map(([label, href], i) => (
              <a
                key={label}
                href={href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-slate-800 dark:hover:text-brand-400 ${
                  i === 0
                    ? 'bg-brand-50 text-brand-600 dark:bg-slate-800 dark:text-brand-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              to="/login"
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Sign in
            </Link>
            <Link to="/register" className="primary-button !py-2.5 !px-5 !text-sm">
              Get Started <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu — drops inside the pill */}
        {open && (
          <nav className="border-t border-slate-100 px-4 pb-4 pt-2 dark:border-slate-800 md:hidden">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-brand-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {label}
              </a>
            ))}
            <Link to="/register" className="primary-button mt-3 w-full">
              Get Started <ArrowRight size={15} />
            </Link>
          </nav>
        )}
      </header>
    </div>
  )
}
