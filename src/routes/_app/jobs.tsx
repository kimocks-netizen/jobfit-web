import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Loader2, MapPin, Search, Star } from 'lucide-react'
import { useJobs } from '@/features/jobs/queries'
import { useTriggerSearch } from '@/features/jobs/mutations'
import { useSearchSession } from '@/features/jobs/queries'
import { JobCard } from '@/components/shared/JobCard'
import { JobModal } from '@/components/shared/JobModal'
import { useProfile } from '@/features/profile'
import type { JobResult } from '@/types'

export const Route = createFileRoute('/_app/jobs')({
  component: JobsPage,
})

type SortKey = 'best_fit' | 'latest' | 'salary' | 'applied'

const PAGE_SIZES = [9, 18, 27, 36]
const PAGE_SIZE = 9

function sortJobs(jobs: JobResult[], key: SortKey): JobResult[] {
  return [...jobs].sort((a, b) => {
    if (key === 'best_fit')  return (b.fit_score?.fit_pct ?? 0) - (a.fit_score?.fit_pct ?? 0)
    if (key === 'latest')    return new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
    if (key === 'salary')    return (b.salary_min ?? 0) - (a.salary_min ?? 0)
    if (key === 'applied')   return (b.applied ? 1 : 0) - (a.applied ? 1 : 0)
    return 0
  })
}

function JobsPage() {
  const { data: profile } = useProfile()
  const [sessionId, setSessionId]       = useState<string | null>(null)
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [query, setQuery]               = useState('')
  const [location, setLocation]         = useState('')
  const [workMode, setWorkMode]         = useState('')
  const [sort, setSort]                 = useState<SortKey>('best_fit')
  const [page, setPage]                 = useState(1)
  const [pageSize, setPageSize]         = useState(PAGE_SIZE)
  const [starredOnly, setStarredOnly]   = useState(false)

  const { data: jobs = [], isLoading } = useJobs()
  const { mutate: triggerSearch, isPending: isSearching } = useTriggerSearch()
  const { data: session } = useSearchSession(sessionId)

  const isRunning = session?.status === 'running'

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setPage(1)
    triggerSearch(
      { query, location, work_mode: workMode, job_source: profile?.job_source_preference ?? 'jsearch' },
      { onSuccess: (d) => setSessionId(d.session_id) }
    )
  }

  const sorted = useMemo(() => sortJobs(jobs.filter(j => !starredOnly || j.starred), sort), [jobs, sort, starredOnly])
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const paginated  = sorted.slice((page - 1) * pageSize, page * pageSize)

  function changeSort(k: SortKey) { setSort(k); setPage(1) }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Job Search</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Find jobs matched to your profile</p>
      </div>

      {/* Search form */}
      <form onSubmit={handleSearch} className="surface-card p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="relative sm:col-span-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Job title or keyword"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <div className="relative">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <select
            value={workMode}
            onChange={e => setWorkMode(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">All work modes</option>
            <option value="remote">Remote</option>
            <option value="hybrid">Hybrid</option>
            <option value="onsite">Onsite</option>
          </select>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-slate-400 sm:inline">Show</span>
            <select
              value={pageSize}
              onChange={e => { setPageSize(Number(e.target.value)); setPage(1) }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {PAGE_SIZES.map(s => (
                <option key={s} value={s}>{s} per page</option>
              ))}
            </select>
          </div>
          <button type="submit" disabled={isSearching || isRunning} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50">
            {isSearching || isRunning
              ? <><Loader2 size={14} className="animate-spin" /> Scanning…</>
              : <><Search size={14} /> Search Jobs</>}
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
          {session.status === 'running'   && `Scanning ${session.jobs_fetched} jobs…`}
          {session.status === 'completed' && `Found ${session.jobs_shown} matches from ${session.jobs_fetched} jobs scanned`}
          {session.status === 'failed'    && 'Search failed — please try again'}
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin text-brand-500" />
        </div>
      ) : jobs.length > 0 ? (
        <div className="space-y-4">
          {/* Sort + count bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {sorted.length} match{sorted.length !== 1 ? 'es' : ''} found
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => { setStarredOnly(s => !s); setPage(1) }}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  starredOnly
                    ? 'bg-amber-400 text-white'
                    : 'border border-slate-200 text-slate-500 hover:border-amber-300 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                <Star size={11} fill={starredOnly ? 'currentColor' : 'none'} /> Starred
              </button>
              <span className="text-slate-200 dark:text-slate-700">|</span>
              {(['best_fit', 'applied', 'latest', 'salary'] as SortKey[]).map(k => (
                <button
                  key={k}
                  onClick={() => changeSort(k)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                    sort === k
                      ? 'bg-brand-600 text-white'
                      : 'border border-slate-200 text-slate-500 hover:border-brand-300 dark:border-slate-700 dark:text-slate-400'
                  }`}
                >
                  {k === 'best_fit' ? 'Best fit' : k === 'applied' ? 'Applied' : k === 'latest' ? 'Latest' : 'Salary'}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {paginated.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} onClick={() => setSelectedJobId(job.id)} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Desktop: numbered buttons */}
              <div className="hidden sm:flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-semibold transition ${
                      p === page
                        ? 'bg-brand-600 text-white'
                        : 'border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Mobile: x/y */}
              <span className="sm:hidden text-sm font-semibold text-slate-600 dark:text-slate-300">{page}/{totalPages}</span>

              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                <ChevronRight size={16} />
              </button>

              <span className="ml-1 hidden sm:inline text-xs text-slate-400">Page {page} of {totalPages}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Search size={40} className="mb-4 text-slate-300 dark:text-slate-600" />
          <p className="font-semibold text-slate-600 dark:text-slate-400">No matches yet</p>
          <p className="mt-1 text-sm text-slate-400">Run a search to find jobs matched to your profile</p>
        </div>
      )}

      {selectedJobId && <JobModal jobId={selectedJobId} onClose={() => setSelectedJobId(null)} />}
    </div>
  )
}
