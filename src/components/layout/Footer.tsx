import { Link } from '@tanstack/react-router'
import { Logo } from '@/components/shared/Logo'

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="container-width flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} JobFit AI. Smarter jobs. Better matches.
        </p>
        <div className="flex flex-wrap gap-5 text-sm text-slate-500 dark:text-slate-400">
          <Link to="/privacy" className="hover:text-brand-600">Privacy</Link>
          <Link to="/terms" className="hover:text-brand-600">Terms</Link>
          <a href="mailto:legal@jobfitai.co.za" className="hover:text-brand-600">Contact</a>
        </div>
      </div>
    </footer>
  )
}
