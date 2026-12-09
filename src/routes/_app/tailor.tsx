import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronDown, ChevronUp, Copy, Loader2, Sparkles, Trash2, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useTailoredCVs, useTailorCV, useDeleteTailoredCV } from '@/features/tailor/mutations'
import type { TailoredCV } from '@/types'

export const Route = createFileRoute('/_app/tailor')({
  component: TailorPage,
})

function TailorPage() {
  const [jd, setJd] = useState('')
  const [jobTitle, setJobTitle] = useState('')
  const [company, setCompany] = useState('')
  const [result, setResult] = useState<TailoredCV | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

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

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">CV Tailor</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Paste a job description — AI rewrites your CV to match the role in ~10 seconds
        </p>
      </div>

      {/* Input */}
      <div className="surface-card p-6 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Job title (optional)"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company (optional)"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <textarea
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the full job description here…"
          rows={8}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500 resize-none"
        />
        <button onClick={handleTailor} disabled={isPending} className="primary-button w-full">
          {isPending
            ? <><Loader2 size={16} className="animate-spin" /> Tailoring your CV…</>
            : <><Sparkles size={16} /> Tailor My CV</>}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          {/* Tailored CV text */}
          <div className="surface-card p-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-bold text-ink dark:text-slate-100">Tailored CV</h2>
              <button
                onClick={() => copyToClipboard(result.cv_content)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Copy size={13} /> Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-xs leading-6 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              {result.cv_content}
            </pre>
          </div>

          {/* Gaps + Keywords */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="surface-card p-5">
              <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Gaps identified</h3>
              <ul className="space-y-2">
                {result.gaps_identified.map((g) => (
                  <li key={g} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <XCircle size={15} className="mt-0.5 shrink-0 text-amber-500" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-5">
              <h3 className="mb-3 font-bold text-ink dark:text-slate-100">Keywords added</h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords_added.map((k) => (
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
            {history.map((cv) => (
              <div key={cv.id} className="rounded-xl border border-slate-100 dark:border-slate-700">
                <button
                  onClick={() => setExpanded(expanded === cv.id ? null : cv.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink dark:text-slate-100">
                      {cv.job_title ?? 'Untitled'} {cv.company ? `— ${cv.company}` : ''}
                    </p>
                    <p className="text-xs text-slate-400">{new Date(cv.created_at).toLocaleDateString('en-ZA')}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteCv(cv.id) }}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                    >
                      <Trash2 size={14} />
                    </button>
                    {expanded === cv.id ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                  </div>
                </button>
                {expanded === cv.id && (
                  <div className="border-t border-slate-100 px-4 pb-4 pt-3 dark:border-slate-700">
                    <div className="mb-2 flex justify-end">
                      <button
                        onClick={() => copyToClipboard(cv.cv_content)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                      >
                        <Copy size={13} /> Copy
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 font-mono text-xs leading-6 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                      {cv.cv_content}
                    </pre>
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
