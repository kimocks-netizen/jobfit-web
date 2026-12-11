import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { X, MapPin, Briefcase, Building2, Clock, ExternalLink, CheckCircle2, XCircle, Loader2, Star } from 'lucide-react'
import { useJob } from '@/features/jobs/queries'
import { useStarJob } from '@/features/jobs/mutations'
import { FitScoreBadge } from './FitScoreBadge'

interface Props {
  jobId: string
  onClose: () => void
}

export function JobModal({ jobId, onClose }: Props) {
  const { data: job, isLoading } = useJob(jobId)
  const { mutate: star } = useStarJob()

  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Trigger slide-in on mount
    requestAnimationFrame(() => setVisible(true))
  }, [])

  function close() {
    setVisible(false)
    setTimeout(onClose, 300)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  const pct = job?.fit_score?.fit_pct ?? 0

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
        onClick={close}
      />

      {/* Drawer */}
      <div className={`relative z-10 w-full md:w-[80vw] h-full overflow-y-auto bg-surface dark:bg-slate-900 shadow-2xl transition-transform duration-300 ease-out ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 dark:border-slate-800 bg-surface dark:bg-slate-900 px-6 py-4">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Job Detail</p>
          <div className="flex items-center gap-2">
            {job && (
              <button
                onClick={() => star(job.id)}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                  job.starred ? 'text-amber-400 hover:text-amber-500' : 'text-slate-300 hover:text-amber-400 dark:text-slate-600'
                }`}
              >
                <Star size={16} fill={job.starred ? 'currentColor' : 'none'} />
              </button>
            )}
            <button onClick={close} className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
              <X size={16} />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={28} className="animate-spin text-brand-500" />
          </div>
        ) : !job ? (
          <div className="py-20 text-center text-slate-500">Job not found.</div>
        ) : (
          <div className="space-y-5 p-6">
            {/* Title + fit */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-ink dark:text-slate-100">{job.title}</h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><Building2 size={14} /> {job.company}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  {job.work_mode && <span className="flex items-center gap-1"><Briefcase size={14} /> {job.work_mode}</span>}
                  {job.salary_min && (
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      R{(job.salary_min / 1000).toFixed(0)}k – R{(job.salary_max! / 1000).toFixed(0)}k
                    </span>
                  )}
                </div>
              </div>
              {job.fit_score && <FitScoreBadge label={job.fit_score.fit_label} pct={pct} />}
            </div>

            {/* Fit bar */}
            {job.fit_score && (
              <>
                <div>
                  <div className="mb-1.5 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>Fit score</span><span>{pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full transition-all ${pct >= 90 ? 'bg-emerald-500' : pct >= 75 ? 'bg-brand-500' : pct >= 60 ? 'bg-indigo-500' : pct >= 45 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-brand-50 px-4 py-3 text-xs font-medium text-brand-700 line-clamp-2 dark:bg-brand-900/20 dark:text-brand-400">
                  {job.fit_score.recommendation}
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-2">
              <Link
                to="/tailor"
                search={{ jd: job.description ?? '', jobTitle: job.title, company: job.company ?? '', applyUrl: job.apply_url ?? '', workMode: job.work_mode ?? '', salaryMin: job.salary_min ?? null, jobId: job.id }}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                Tailor CV
              </Link>
              <a
                href={job.apply_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700"
              >
                Apply Now <ExternalLink size={13} />
              </a>
            </div>

            {/* Why fit + gaps */}
            {job.fit_score && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="surface-card p-4">
                  <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Why you're a fit</h3>
                  <ul className="space-y-2">
                    {job.fit_score.why_fit.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="surface-card p-4">
                  <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Gaps</h3>
                  {job.fit_score.gaps.length > 0 ? (
                    <ul className="space-y-2">
                      {job.fit_score.gaps.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <XCircle size={13} className="mt-0.5 shrink-0 text-amber-500" /> {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400">No significant gaps.</p>
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="surface-card p-5">
              <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Job Description</h3>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-600 dark:text-slate-300">
                {job.description}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
