import { ArrowUpRight, Briefcase, MapPin, Clock, Star } from 'lucide-react'
import { motion } from 'motion/react'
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

export function JobCard({ job, onClick, index = 0 }: { job: JobResult; onClick: () => void; index?: number }) {
  const salary = formatSalary(job.salary_min, job.salary_max, job.salary_currency)
  const { mutate: star } = useStarJob()

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={onClick}
      className="surface-card relative cursor-pointer p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-soft overflow-hidden"
    >
      {/* Applied ribbon */}
      {job.applied && (
        <div className="pointer-events-none absolute bottom-0 right-0 z-10 overflow-hidden">
          <div className="translate-x-[29%] translate-y-[29%] rotate-[-45deg] bg-emerald-500 px-8 py-1 text-center text-[9px] font-black uppercase tracking-widest text-white shadow-sm">
            Applied
          </div>
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            {job.fit_score && <FitScoreBadge label={job.fit_score.fit_label} pct={job.fit_score.fit_pct} />}
            <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">{timeAgo(job.posted_at)}</span>
          </div>
          <h3 className="mt-2 font-bold text-ink dark:text-slate-100 truncate text-sm">{job.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{job.company}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={e => { e.stopPropagation(); star(job.id) }}
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
              job.starred
                ? 'text-amber-400 hover:text-amber-500'
                : 'text-slate-300 hover:text-amber-400 dark:text-slate-600'
            }`}
          >
            <Star size={15} fill={job.starred ? 'currentColor' : 'none'} />
          </button>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 dark:border-slate-700">
            <ArrowUpRight size={15} />
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
        {job.location && <span className="flex items-center gap-1 min-w-0 overflow-hidden"><MapPin size={11} className="shrink-0" /> <span className="truncate">{job.location}</span></span>}
        {job.work_mode && <span className="flex shrink-0 items-center gap-1"><Briefcase size={11} /> {job.work_mode}</span>}
        {salary && <span className="flex shrink-0 items-center gap-1"><Clock size={11} /> {salary}</span>}
      </div>
    </motion.article>
  )
}
