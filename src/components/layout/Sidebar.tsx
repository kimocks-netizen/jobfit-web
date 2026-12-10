import { Link } from '@tanstack/react-router'
import {
  BarChart3,
  BriefcaseBusiness,
  FileText,
  LayoutDashboard,
  ScrollText,
  Sparkles,
  User,
} from 'lucide-react'
import { Logo } from '@/components/shared/Logo'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/jobs', icon: BriefcaseBusiness, label: 'Jobs' },
  { to: '/applications', icon: BarChart3, label: 'Applications' },
  { to: '/tailor', icon: Sparkles, label: 'CV Tailor' },
  { to: '/tenders', icon: ScrollText, label: 'Tenders' },
  { to: '/cv', icon: FileText, label: 'My CV' },
  { to: '/profile', icon: User, label: 'Profile' },
] as const

export function Sidebar() {
  return (
    <aside className="hidden md:flex h-full w-64 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex h-20 items-center px-6">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map(({ to, icon: Icon, label }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-brand-50 hover:text-brand-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-brand-400 [&.active]:bg-brand-50 [&.active]:text-brand-700 dark:[&.active]:bg-slate-800 dark:[&.active]:text-brand-400"
          >
            <Icon size={19} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
