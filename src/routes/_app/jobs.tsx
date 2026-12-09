import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Search, SlidersHorizontal, Loader2 } from 'lucide-react'
import { useJobs } from '@/features/jobs/queries'
import { useTriggerSearch } from '@/features/jobs/mutations'
import { useSearchSession } from '@/features/jobs/queries'
import { JobCard } from '@/components/shared/JobCard'

export const Route = createFileRoute('/_app/jobs')({
  component: JobsPage,
})

function JobsPage() {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [workMode, setWorkMode] = useState('')

  const { data: jobs = [], isLoading } = useJobs()
  const { mutate: triggerSearch, isPending: isSearching } = useTriggerSearch()
  const { data: session } = useSearchSession(sessionId)

  const isRunning = session?.status === 'running'

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    triggerSearch(
      { query, location, work_mode: workMode },
      { onSuccess: (d) => setSessionId(d.session_id) }
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Job Search</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Find jobs matched to your profile</p>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="surface-card p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title or keyword"
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-9 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">All work modes</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <button type="button" className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400">
            <SlidersHorizontal size={15} /> More filters
          </button>
          <button type="submit" disabled={isSearching || isRunning} className="primary-button">
            {isSearching || isRunning
              ? <><Loader2 size={16} className="animate-spin" /> Scanning…</>
              : <><Search size={16} /> Search Jobs</>}
          </button>
        </div>
      </form>

      {/* Session status */}
      {session && (
        <div className={`rounded-xl px-4 py-3 text-sm font-medium ${
          session.status === 'running'
            ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
            : session.status === 'completed'
            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
            : 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
        }`}>
          {session.status === 'running' && `Scanning ${session.jobs_fetched} jobs…`}
          {session.status === 'completed' && `Found ${session.jobs_shown} matches from ${session.jobs_fetched} jobs scanned`}
          {session.status === 'failed' && 'Search failed — please try again'}
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin text-brand-500" />
        </div>
      ) : jobs && jobs.length > 0 ? (
        <>
          <p className="text-sm text-slate-500 dark:text-slate-400">{jobs.length} matches found</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Search size={40} className="mb-4 text-slate-300 dark:text-slate-600" />
          <p className="font-semibold text-slate-600 dark:text-slate-400">No matches yet</p>
          <p className="mt-1 text-sm text-slate-400">Run a search to find jobs matched to your profile</p>
        </div>
      )}
    </div>
  )
}
