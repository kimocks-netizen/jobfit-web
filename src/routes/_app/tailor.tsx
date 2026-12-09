import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChevronDown, ChevronUp, Copy, Loader2, Sparkles, Trash2, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useTailoredCVs, useTailorCV, useDeleteTailoredCV } from '@/features/tailor/mutations'
import type { TailoredCV } from '@/types'

export const Route = createFileRoute('/_app/tailor')({
  validateSearch: (s: Record<string, unknown>) => ({
    jd:       typeof s.jd       === 'string' ? s.jd       : '',
    jobTitle: typeof s.jobTitle === 'string' ? s.jobTitle : '',
    company:  typeof s.company  === 'string' ? s.company  : '',
  }),
  component: TailorPage,
})

function A4CV({ cv }: { cv: TailoredCV }) {
  function copy() {
    navigator.clipboard.writeText(cv.cv_content)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="space-y-3">
      {/* Action bar above sheet */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink dark:text-slate-100">
          {cv.job_title ?? 'Tailored CV'}{cv.company ? ` — ${cv.company}` : ''}
        </p>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Copy size={13} /> Copy
        </button>
      </div>

      {/* A4 sheet */}
      <div
        className="mx-auto w-full max-w-[794px] overflow-hidden rounded-2xl bg-white shadow-xl"
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
      >
        {/* Header banner */}
        <div className="relative overflow-hidden" style={{ minHeight: '120px' }}>
          <img
            src="/images/resume-header.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="relative z-10 px-8 py-6 text-center text-black">
            <h2 className="text-2xl font-black tracking-tight">Bryne T. Chikomo</h2>
            <p className="mt-0.5 text-sm font-bold text-black/75">
              AI Engineer · Full-Stack Software Engineer · Cloud & Data
            </p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs font-medium text-black/60">
              <span>Pretoria, South Africa</span>
              <span>·</span>
              <span>kimocks12@gmail.com</span>
              <span>·</span>
              <a href="https://github.com/kimocks-netizen" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">GitHub</a>
              <span>·</span>
              <a href="https://linkedin.com/in/brynetinashechikomo" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">LinkedIn</a>
            </div>
          </div>
        </div>

        {/* CV content */}
        <div className="p-8">
          <div className="prose prose-sm max-w-none [&_p]:text-justify [&_li]:text-justify
            prose-h1:text-xl prose-h1:font-black prose-h1:text-slate-900 prose-h1:mb-1
            prose-h2:text-xs prose-h2:font-bold prose-h2:tracking-widest prose-h2:uppercase prose-h2:text-brand-600 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-1 prose-h2:mt-6 prose-h2:mb-3
            prose-h3:text-sm prose-h3:font-semibold prose-h3:text-slate-800 prose-h3:mt-4 prose-h3:mb-1
            prose-p:text-xs prose-p:text-slate-600 prose-p:leading-relaxed
            prose-ul:my-1 prose-ul:list-disc prose-ul:pl-4
            prose-li:text-xs prose-li:text-slate-600 prose-li:leading-relaxed prose-li:marker:text-brand-500
            prose-strong:text-slate-800 prose-strong:font-semibold">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{cv.cv_content}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  )
}

function TailorPage() {
  const { jd: jdParam, jobTitle: jobTitleParam, company: companyParam } = Route.useSearch()

  const [jd, setJd]           = useState(jdParam)
  const [jobTitle, setJobTitle] = useState(jobTitleParam)
  const [company, setCompany]   = useState(companyParam)
  const [result, setResult]     = useState<TailoredCV | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  // Sync if navigated from job detail after mount
  useEffect(() => {
    if (jdParam) setJd(jdParam)
    if (jobTitleParam) setJobTitle(jobTitleParam)
    if (companyParam) setCompany(companyParam)
  }, [jdParam, jobTitleParam, companyParam])

  const { data: history } = useTailoredCVs()
  const { mutate: tailor, isPending } = useTailorCV()
  const { mutate: deleteCv } = useDeleteTailoredCV()

  function handleTailor() {
    if (!jd.trim()) { toast.error('Paste a job description first'); return }
    tailor(
      { job_description: jd, job_title: jobTitle || undefined, company: company || undefined },
      { onSuccess: (data) => setResult(data) }
    )
  }

  const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">CV Tailor</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Paste a job description — AI rewrites your CV to match the role in ~10 seconds
        </p>
      </div>

      {/* Input */}
      <div className="surface-card space-y-4 p-6">
        <div className="grid gap-3 sm:grid-cols-2">
          <input value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="Job title (optional)" className={inputCls} />
          <input value={company}  onChange={e => setCompany(e.target.value)}  placeholder="Company (optional)"   className={inputCls} />
        </div>
        <textarea
          value={jd}
          onChange={e => setJd(e.target.value)}
          placeholder="Paste the full job description here…"
          rows={8}
          className={`${inputCls} resize-none dark:placeholder-slate-500`}
        />
        <button onClick={handleTailor} disabled={isPending} className="primary-button w-full">
          {isPending
            ? <><Loader2 size={16} className="animate-spin" /> Tailoring your CV…</>
            : <><Sparkles size={16} /> Tailor My CV</>}
        </button>
      </div>

      {/* Result — A4 sheet */}
      {result && (
        <div className="space-y-4">
          <A4CV cv={result} />

          {/* Gaps + Keywords */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
              <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Gaps identified</h3>
              <ul className="space-y-2">
                {result.gaps_identified.map(g => (
                  <li key={g} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <XCircle size={15} className="mt-0.5 shrink-0 text-amber-500" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-5">
              <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Keywords added</h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords_added.map(k => (
                  <span key={k} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History */}
      {history && history.length > 0 && (
        <div className="surface-card p-6">
          <h2 className="mb-4 font-bold text-ink dark:text-slate-100">Previous tailored CVs</h2>
          <div className="space-y-2">
            {history.map(cv => (
              <div key={cv.id} className="rounded-xl border border-slate-100 dark:border-slate-700">
                <button
                  onClick={() => setExpanded(expanded === cv.id ? null : cv.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink dark:text-slate-100">
                      {cv.job_title ?? 'Untitled'}{cv.company ? ` — ${cv.company}` : ''}
                    </p>
                    <p className="text-xs text-slate-400">{new Date(cv.created_at).toLocaleDateString('en-ZA')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={e => { e.stopPropagation(); deleteCv(cv.id) }}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                    >
                      <Trash2 size={14} />
                    </button>
                    {expanded === cv.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                  </div>
                </button>
                {expanded === cv.id && (
                  <div className="border-t border-slate-100 px-4 pb-6 pt-4 dark:border-slate-700">
                    <A4CV cv={cv} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
