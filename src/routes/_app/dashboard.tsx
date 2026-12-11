import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { BarChart3, BriefcaseBusiness, FileText, Sparkles, Sun, Sunset, Moon } from 'lucide-react'
import { useAuthStore } from '@/stores/useAuthStore'
import { useJobs } from '@/features/jobs/queries'
import { useTailoredCVs } from '@/features/tailor/mutations'
import { FitScoreBadge } from '@/components/shared/FitScoreBadge'

export const Route = createFileRoute('/_app/dashboard')({
  component: Dashboard,
})

function Dashboard() {
  const { user } = useAuthStore()
  const { data: jobs = [] } = useJobs()
  const { data: tailoredCVs = [] } = useTailoredCVs()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const GreetingIcon = hour < 12 ? Sun : hour < 17 ? Sunset : Moon

  const avgFit = jobs.length
    ? Math.round(jobs.reduce((sum, j) => sum + (j.fit_score?.fit_pct ?? 0), 0) / jobs.length)
    : 0

  const stats = [
    { label: 'Job Matches',  value: jobs.length,         icon: BriefcaseBusiness, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30' },
    { label: 'CVs Tailored', value: tailoredCVs.length,  icon: FileText,          color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30' },
    { label: 'Avg Fit Score', value: jobs.length ? `${avgFit}%` : '—', icon: Sparkles, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30' },
    { label: 'Starred Jobs', value: jobs.filter(j => j.starred).length, icon: BarChart3, color: 'bg-brand-50 text-brand-600 dark:bg-brand-900/30' },
  ]

  const topJobs = [...jobs]
    .sort((a, b) => (b.fit_score?.fit_pct ?? 0) - (a.fit_score?.fit_pct ?? 0))
    .slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-ink dark:text-slate-100">
          <GreetingIcon size={24} className="text-brand-500" />
          {greeting}, {user?.full_name?.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {new Date().toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="surface-card p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1 text-2xl font-extrabold text-ink dark:text-slate-100">{value}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
                <Icon size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Top matches */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="surface-card p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-bold text-ink dark:text-slate-100">Top Job Matches</h2>
          {jobs.length > 0 && (
            <Link to="/jobs" className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">
              View all →
            </Link>
          )}
        </div>
        {topJobs.length > 0 ? (
          <div className="space-y-3">
            {topJobs.map(job => (
              <div key={job.id} className="rounded-xl border border-slate-100 p-4 dark:border-slate-700">
                {job.fit_score && (
                  <div className="mb-2">
                    <FitScoreBadge label={job.fit_score.fit_label} pct={job.fit_score.fit_pct} />
                  </div>
                )}
                <p className="font-semibold text-ink dark:text-slate-100 truncate">{job.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{job.company} · {job.location}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-slate-400">
            No job matches yet — <Link to="/jobs" className="text-brand-600 hover:underline">run a search</Link> to get started.
          </div>
        )}
      </motion.div>
    </div>
  )
}
