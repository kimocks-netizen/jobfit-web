import { ArrowUpRight, Briefcase, MapPin, Clock, Star } from 'lucide-react'
import type { JobResult } from '@/types'
import { FitScoreBadge } from './FitScoreBadge'
import { useStarJob } from '@/features/jobs/mutations'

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

export function JobCard({ job, onClick }: { job: JobResult; onClick: () => void }) {
  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency)
  const { mutate: star } = useStarJob()

  return (
    <article
      onClick={onClick}
      className="surface-card cursor-pointer p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-soft"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {job.fit_score && <FitScoreBadge label={job.fit_score.fit_label} pct={job.fit_score.fit_pct} />}
            <span className="text-xs text-slate-400 dark:text-slate-500">{timeAgo(job.posted_at)}</span>
          </div>
          <h3 className="mt-2 font-bold text-ink dark:text-slate-100 truncate">{job.title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{job.company}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={e => { e.stopPropagation(); star(job.id) }}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
              job.starred
                ? 'text-amber-400 hover:text-amber-500'
                : 'text-slate-300 hover:text-amber-400 dark:text-slate-600'
            }`}
          >
            <Star size={16} fill={job.starred ? 'currentColor' : 'none'} />
          </button>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-400 dark:border-slate-700">
            <ArrowUpRight size={17} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
        {job.location && <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>}
        {job.work_mode && <span className="flex items-center gap-1"><Briefcase size={13} /> {job.work_mode}</span>}
        {salary && <span className="flex items-center gap-1"><Clock size={13} /> {salary}</span>}
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
        {job.fit_score?.recommendation}
      </p>
    </article>
  )
}
