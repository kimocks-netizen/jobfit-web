import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronDown, LogOut, Moon, Sun, User, X,
  LayoutDashboard, BriefcaseBusiness, BarChart3, Sparkles, ScrollText, FileText,
} from 'lucide-react'
import { useAuthStore } from '@/stores/useAuthStore'
import { useThemeStore } from '@/stores/useThemeStore'
import { useLogout } from '@/features/auth/mutations'
import { Logo } from '@/components/shared/Logo'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/jobs',      icon: BriefcaseBusiness, label: 'Jobs' },
  { to: '/applications', icon: BarChart3,     label: 'Applications' },
  { to: '/tailor',    icon: Sparkles,          label: 'CV Tailor' },
  { to: '/tenders',   icon: ScrollText,        label: 'Tenders' },
  { to: '/cv',        icon: FileText,          label: 'My CV' },
  { to: '/profile',   icon: User,              label: 'Profile' },
] as const

export function Topbar() {
  const { user } = useAuthStore()
  const { dark, toggle } = useThemeStore()
  const { mutate: logout } = useLogout()
  const [userOpen, setUserOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-slate-100 bg-white px-4 dark:border-slate-800 dark:bg-slate-900 md:px-6">
        {/* Logo — mobile only */}
        <div className="md:hidden">
          <Logo />
        </div>
        <div className="hidden md:block" />

        <div className="flex items-center gap-3">
          {/* Dark mode toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* User menu — desktop */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setUserOpen(!userOpen)}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                {user?.avatar_initials ?? 'U'}
              </div>
              <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-200 sm:block">
                {user?.full_name}
              </span>
              <ChevronDown size={15} className="text-slate-400" />
            </button>

            {userOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setUserOpen(false)} />
                <div className="absolute right-0 top-12 z-20 w-48 rounded-xl border border-slate-100 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-800">
                  <div className="border-b border-slate-100 px-4 py-2.5 dark:border-slate-700">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{user?.full_name}</p>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setUserOpen(false)}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <User size={15} /> Profile
                  </Link>
                  <button
                    onClick={() => { setUserOpen(false); logout() }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
                  >
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Avatar — mobile (taps to open drawer) */}
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white md:hidden"
          >
            {user?.avatar_initials ?? 'U'}
          </button>
        </div>
      </header>

      {/* Mobile slide-up drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          {/* Drawer */}
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-white dark:bg-slate-900 shadow-2xl">
            {/* Handle */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <p className="text-sm font-semibold text-ink dark:text-slate-100">{user?.full_name}</p>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="px-4 py-3">
              {navItems.map(({ to, icon: Icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-brand-400 [&.active]:bg-brand-50 [&.active]:text-brand-700 dark:[&.active]:bg-slate-800 dark:[&.active]:text-brand-400"
                >
                  <Icon size={18} />
                  {label}
                </Link>
              ))}
            </nav>

            <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 pb-8">
              <button
                onClick={() => { setDrawerOpen(false); logout() }}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <LogOut size={18} /> Sign out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
