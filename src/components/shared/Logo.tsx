import { BriefcaseBusiness } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/useAuthStore'

export function Logo() {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated)
  return (
    <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
        <BriefcaseBusiness size={25} strokeWidth={2.5} />
      </div>
      <div>
        <div className="text-2xl font-extrabold tracking-tight text-ink dark:text-white">
          JobFit <span className="text-brand-600">AI</span>
        </div>
        <p className="text-xs text-muted dark:text-slate-300">Smarter Jobs. Better Matches.</p>
      </div>
    </Link>
  )
}
