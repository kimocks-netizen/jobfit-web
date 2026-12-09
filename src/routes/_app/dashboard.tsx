import { createFileRoute } from '@tanstack/react-router'
import { BarChart3, BriefcaseBusiness, FileText, Sparkles, Sun, Sunset, Moon } from 'lucide-react'
import { useAuthStore } from '@/stores/useAuthStore'
import { mockApplications, mockJobs } from '@/data/mock'

export const Route = createFileRoute('/_app/dashboard')({
  component: Dashboard,
})

const stats = [
  { label: 'Applications', value: mockApplications.length, icon: BarChart3, color: 'bg-brand-50 text-brand-600 dark:bg-brand-900/30' },
  { label: 'Job Matches', value: mockJobs.length, icon: BriefcaseBusiness, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30' },
  { label: 'CVs Tailored', value: 2, icon: FileText, color: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30' },
  { label: 'Avg Fit Score', value: '78%', icon: Sparkles, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30' },
]

function Dashboard() {
  const { user } = useAuthStore()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const GreetingIcon = hour < 12 ? Sun : hour < 17 ? Sunset : Moon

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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="surface-card p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1 text-3xl font-extrabold text-ink dark:text-slate-100">{value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <Icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Top matches */}
      <div className="surface-card p-5">
        <h2 className="mb-4 font-bold text-ink dark:text-slate-100">Today's Top Matches</h2>
        <div className="space-y-3">
          {mockJobs.slice(0, 3).map((job) => (
            <div key={job.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-4 dark:border-slate-700">
              <div>
                <p className="font-semibold text-ink dark:text-slate-100">{job.title}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{job.company} · {job.location}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                job.fit_score.fit_label === 'perfect_match' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                job.fit_score.fit_label === 'excellent_fit' ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400' :
                'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
              }`}>
                {job.fit_score.fit_pct}% match
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
