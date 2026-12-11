import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, Briefcase, CheckCircle2, ExternalLink, MapPin, XCircle, Clock, Building2, Loader2 } from 'lucide-react'
import { useJob } from '@/features/jobs/queries'
import { FitScoreBadge } from '@/components/shared/FitScoreBadge'

export const Route = createFileRoute('/_app/jobs/$id')({
  component: JobDetailPage,
})

function JobDetailPage() {
  const { id } = Route.useParams()
  const { data: job, isLoading, error } = useJob(id)

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 size={28} className="animate-spin text-brand-500" />
    </div>
  )

  if (error || !job) return (
    <div className="py-20 text-center text-slate-500">Job not found.</div>
  )

  const pct = job.fit_score?.fit_pct ?? 0

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/jobs" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 dark:text-slate-400">
        <ArrowLeft size={16} /> Back to jobs
      </Link>

      {/* Header card */}
      <div className="surface-card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-ink dark:text-slate-100">{job.title}</h1>
            <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1"><Building2 size={14} /> {job.company}</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
              <span className="flex items-center gap-1"><Briefcase size={14} /> {job.work_mode}</span>
              {job.salary_min && (
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  R{(job.salary_min / 1000).toFixed(0)}k – R{(job.salary_max! / 1000).toFixed(0)}k/mo
                </span>
              )}
            </div>
          </div>
          <FitScoreBadge label={job.fit_score?.fit_label ?? 'good_fit'} pct={pct} />
        </div>

        {/* Fit % bar */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Fit score</span><span>{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all ${
                pct >= 90 ? 'bg-emerald-500' : pct >= 75 ? 'bg-brand-500' : pct >= 60 ? 'bg-indigo-500' : pct >= 45 ? 'bg-amber-500' : 'bg-red-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Recommendation */}
        <div className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
          {job.fit_score?.recommendation}
        </div>

        <a
          href={job.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-button mt-4 w-full"
        >
          Apply Now <ExternalLink size={15} />
        </a>
      </div>

      {/* Why fit + gaps */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card p-5">
          <h2 className="mb-3 font-bold text-ink dark:text-slate-100">Why you're a fit</h2>
          <ul className="space-y-2">
            {(job.fit_score?.why_fit ?? []).map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="surface-card p-5">
          <h2 className="mb-3 font-bold text-ink dark:text-slate-100">Gaps to be aware of</h2>
          {(job.fit_score?.gaps ?? []).length > 0 ? (
            <ul className="space-y-2">
              {(job.fit_score?.gaps ?? []).map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <XCircle size={16} className="mt-0.5 shrink-0 text-amber-500" />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">No significant gaps identified.</p>
          )}
        </div>
      </div>

      {/* Description */}
      <div className="surface-card p-6">
        <h2 className="mb-4 font-bold text-ink dark:text-slate-100">Job Description</h2>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-600 dark:text-slate-300">
          {job.description}
        </pre>
      </div>

      {/* Tailor CTA */}
      <div className="surface-card flex items-center justify-between gap-4 p-5">
        <div>
          <p className="font-semibold text-ink dark:text-slate-100">Tailor your CV for this job</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">AI rewrites your CV to match this role in ~10 seconds</p>
        </div>
        <Link
          to="/tailor"
          search={{ jd: job.description, jobTitle: job.title, company: job.company, applyUrl: job.apply_url ?? '', workMode: job.work_mode ?? '', salaryMin: job.salary_min ?? null, jobId: job.id }}
          className="primary-button shrink-0"
        >
          Tailor CV
        </Link>
      </div>
    </div>
  )
}
