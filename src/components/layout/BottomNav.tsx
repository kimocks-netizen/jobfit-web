import { Link } from '@tanstack/react-router'
import { BarChart3, BriefcaseBusiness, FileText, LayoutDashboard, Sparkles } from 'lucide-react'

const items = [
  { to: '/dashboard',    icon: LayoutDashboard,  label: 'Home' },
  { to: '/jobs',         icon: BriefcaseBusiness, label: 'Jobs' },
  { to: '/tailor',       icon: Sparkles,          label: 'Tailor' },
  { to: '/applications', icon: BarChart3,         label: 'Applied' },
  { to: '/cv',           icon: FileText,          label: 'My CV' },
] as const

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 md:hidden">
      {items.map(({ to, icon: Icon, label }) => (
        <Link
          key={to}
          to={to}
          className="flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-slate-400 transition dark:text-slate-500 [&.active]:text-brand-600 dark:[&.active]:text-brand-400"
        >
          <Icon size={20} />
          <span className="text-[10px] font-medium">{label}</span>
        </Link>
      ))}
    </nav>
  )
}
