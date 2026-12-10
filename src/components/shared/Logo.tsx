import { BriefcaseBusiness } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/useAuthStore'

export function Logo() {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated)
  return (
    <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
        <BriefcaseBusiness size={20} strokeWidth={2.5} />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-lg font-extrabold tracking-tight text-ink dark:text-white">
          JobFit <span className="text-brand-600">AI</span>
        </span>
        <span className="text-[12px] font-medium text-muted dark:text-slate-400 whitespace-nowrap">Smarter Jobs. Better Matches.</span>
      </div>
    </Link>
  )
}
