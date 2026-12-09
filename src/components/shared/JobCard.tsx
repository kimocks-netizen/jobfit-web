import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Briefcase, MapPin, Clock } from 'lucide-react'
import type { JobResult } from '@/types'
import { FitScoreBadge } from './FitScoreBadge'

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

function formatSalary(min: number | null, max: number | null, currency: string) {
  if (!min && !max) return null
  const fmt = (n: number) => `${currency === 'ZAR' ? 'R' : '$'}${(n / 1000).toFixed(0)}k`
  if (min && max) return `${fmt(min)} – ${fmt(max)}`
  if (min) return `From ${fmt(min)}`
  return `Up to ${fmt(max!)}`
}

export function JobCard({ job }: { job: JobResult }) {
  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency)

  return (
    <article className="surface-card p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <FitScoreBadge label={job.fit_score.fit_label} pct={job.fit_score.fit_pct} />
            <span className="text-xs text-slate-400 dark:text-slate-500">{timeAgo(job.posted_at)}</span>
          </div>
          <h3 className="mt-2 font-bold text-ink dark:text-slate-100 truncate">{job.title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{job.company}</p>
        </div>
        <Link
          to="/jobs/$id"
          params={{ id: job.id }}
          className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-brand-300 hover:text-brand-600 dark:border-slate-700"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>
        <span className="flex items-center gap-1"><Briefcase size={13} /> {job.work_mode}</span>
        {salary && <span className="flex items-center gap-1"><Clock size={13} /> {salary}</span>}
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
        {job.fit_score.recommendation}
      </p>
    </article>
  )
}
