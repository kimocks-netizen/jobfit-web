import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChevronDown, ChevronUp, CheckCircle2, Copy, Download, Edit3, ExternalLink, Loader2, Save, Sparkles, SplitSquareHorizontal, Trash2, X, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useTailoredCVs, useTailorCV, useDeleteTailoredCV, useUpdateTailoredCV } from '@/features/tailor/mutations'
import { useCreateApplication } from '@/features/applications/mutations'
import { useCV } from '@/features/cv'
import { useProfile } from '@/features/profile'
import { downloadCVAsPDF } from '@/lib/download-cv'
import type { TailoredCV } from '@/types'

export const Route = createFileRoute('/_app/tailor')({
  validateSearch: (s: Record<string, unknown>) => ({
    jd:       typeof s.jd       === 'string' ? s.jd       : '',
    jobTitle: typeof s.jobTitle === 'string' ? s.jobTitle : '',
    company:  typeof s.company  === 'string' ? s.company  : '',
    applyUrl: typeof s.applyUrl === 'string' ? s.applyUrl : '',
    workMode: typeof s.workMode === 'string' ? s.workMode : '',
    salaryMin: typeof s.salaryMin === 'number' ? s.salaryMin : null,
    jobId:    typeof s.jobId    === 'string' ? s.jobId    : '',
  }),
  component: TailorPage,
})

const proseCls = `prose prose-sm max-w-none
  [&_p]:text-justify [&_li]:text-justify [&_p]:hyphens-auto [&_li]:hyphens-auto
  prose-h1:text-xl prose-h1:font-black prose-h1:text-slate-900 prose-h1:mb-1
  prose-h2:text-xs prose-h2:font-bold prose-h2:tracking-widest prose-h2:uppercase prose-h2:text-brand-600 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-1 prose-h2:mt-6 prose-h2:mb-3
  prose-h3:text-sm prose-h3:font-semibold prose-h3:text-slate-800 prose-h3:mt-4 prose-h3:mb-1
  prose-p:text-xs prose-p:text-slate-600 prose-p:leading-relaxed
  prose-ul:my-1 prose-ul:list-disc prose-ul:pl-4
  prose-li:text-xs prose-li:text-slate-600 prose-li:leading-relaxed prose-li:marker:text-brand-500
  prose-strong:text-slate-800 prose-strong:font-semibold`

function CVSheet({ content, profile, subtitle }: { content: string; profile?: ReturnType<typeof useProfile>['data']; subtitle?: string }) {
  return (
    <div className="mx-auto w-full max-w-[794px] overflow-hidden rounded-2xl bg-white text-slate-900 shadow-xl" style={{ fontFamily: 'Inter, system-ui, sans-serif', colorScheme: 'light' }}>
      {/* Header banner — same as /cv */}
      <div className="relative" style={{ minHeight: '120px' }}>
        <img
          src="/images/resume-header.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none"
        />
        <div className="relative z-10 px-8 py-6 text-center text-black">
          <h2 className="text-2xl font-black tracking-tight">{profile?.full_name ?? ''}</h2>
          {(() => {
            const line = subtitle ?? profile?.job_titles?.slice(0, 4).join(' · ')
            return line ? <p className="mt-0.5 text-sm font-bold text-black/75">{line}</p> : null
          })()}
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs font-medium text-black/60">
            {profile?.location && <span>{profile.location}</span>}
            {profile?.email && <><span>·</span><a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-black">{profile.email}</a></>}
            {profile?.github_url && <><span>·</span><a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">GitHub</a></>}
            {profile?.linkedin_url && <><span>·</span><a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">LinkedIn</a></>}
            {profile?.portfolio_url && <><span>·</span><a href={profile.portfolio_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black">Portfolio</a></>}
          </div>
        </div>
      </div>
      <div className="p-8">
        <div className={proseCls}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}

function A4CV({ cv, originalContent, profile, applyUrl, onApply }: {
  cv: TailoredCV
  originalContent?: string
  profile?: ReturnType<typeof useProfile>['data']
  applyUrl?: string
  onApply?: () => void
}) {
  const [editing, setEditing]   = useState(false)
  const [draft, setDraft]       = useState(cv.cv_content)
  const [comparing, setComparing] = useState(false)
  const { mutate: update, isPending: saving } = useUpdateTailoredCV()

  // keep draft in sync if cv_content changes (e.g. after save)
  useEffect(() => { if (!editing) setDraft(cv.cv_content) }, [cv.cv_content, editing])

  function handleSave() {
    update({ id: cv.id, data: { cv_content: draft } }, { onSuccess: () => setEditing(false) })
  }

  return (
    <div className="space-y-3">
      {/* Action bar */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        {!editing ? (
          <>
            {originalContent && (
              <button
                onClick={() => setComparing(c => !c)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${comparing ? 'border-brand-400 bg-brand-50 text-brand-700 dark:bg-brand-900/20' : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}
              >
                <SplitSquareHorizontal size={13} /> {comparing ? 'Hide compare' : 'Compare vs Original'}
              </button>
            )}
            <button
              onClick={() => { setDraft(cv.cv_content); setEditing(true); setComparing(false) }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Edit3 size={13} /> Edit
            </button>
            <button
              onClick={() => { navigator.clipboard.writeText(cv.cv_content); toast.success('Copied') }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Copy size={13} /> Copy
            </button>
            <button
              onClick={() => downloadCVAsPDF(
              cv.cv_content,
              `CV${cv.job_title ? `_${cv.job_title.replace(/[^a-z0-9]/gi, '_')}` : ''}${cv.company ? `_${cv.company.replace(/[^a-z0-9]/gi, '_')}` : ''}.pdf`,
              profile as Parameters<typeof downloadCVAsPDF>[2],
              profile?.cv_header_style ?? 'blue',
            )}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download size={13} /> Download PDF
            </button>
            {applyUrl && (
              <button
                onClick={() => {
                  window.open(applyUrl, '_blank', 'noopener,noreferrer')
                  onApply?.()
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <ExternalLink size={13} /> Apply Now
              </button>
            )}
          </>
        ) : (
          <>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
            >
              {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />} Save
            </button>
            <button
              onClick={() => { setEditing(false); setDraft(cv.cv_content) }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <X size={13} /> Cancel
            </button>
          </>
        )}
      </div>

      {/* Edit textarea */}
      {editing && (
        <textarea
          value={draft}
          onChange={e => setDraft(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          style={{ minHeight: '600px', resize: 'vertical' }}
        />
      )}

      {/* Compare view */}
      {!editing && comparing && originalContent && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-slate-400">Original</p>
            <CVSheet content={originalContent} profile={profile} />
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-500">Tailored</p>
            <CVSheet content={cv.cv_content} profile={profile} subtitle={cv.job_title ?? undefined} />
          </div>
        </div>
      )}

      {/* Normal view */}
      {!editing && !comparing && <CVSheet content={cv.cv_content} profile={profile} subtitle={cv.job_title ?? undefined} />}
    </div>
  )
}

function TailorPage() {
  const { jd: jdParam, jobTitle: jobTitleParam, company: companyParam, applyUrl: applyUrlParam, workMode: workModeParam, salaryMin: salaryMinParam, jobId: jobIdParam } = Route.useSearch()

  const [jd, setJd]             = useState(jdParam)
  const [jobTitle, setJobTitle] = useState(jobTitleParam)
  const [company, setCompany]   = useState(companyParam)
  const [applyUrl, setApplyUrl] = useState(applyUrlParam)
  const [notes, setNotes]       = useState('')
  const [result, setResult]     = useState<TailoredCV | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [applyModal, setApplyModal] = useState(false)
  const [applyDate, setApplyDate] = useState(() => new Date().toISOString().split('T')[0])
  const [applyWorkMode, setApplyWorkMode] = useState(workModeParam)
  const [applySalary, setApplySalary] = useState<string>(salaryMinParam ? String(salaryMinParam) : '')
  const [applyFollowUp, setApplyFollowUp] = useState('')
  const [applyNotes, setApplyNotes] = useState('')
  const [applyJobId] = useState(jobIdParam)

  useEffect(() => {
    if (jdParam) setJd(jdParam)
    if (jobTitleParam) setJobTitle(jobTitleParam)
    if (companyParam) setCompany(companyParam)
    if (applyUrlParam) setApplyUrl(applyUrlParam)
    if (workModeParam) setApplyWorkMode(workModeParam)
    if (salaryMinParam) setApplySalary(String(salaryMinParam))
  }, [jdParam, jobTitleParam, companyParam, applyUrlParam, workModeParam, salaryMinParam])

  const { data: history }             = useTailoredCVs()
  const { mutate: tailor, isPending } = useTailorCV()
  const { mutate: deleteCv }          = useDeleteTailoredCV()
  const { data: cvMeta }              = useCV()
  const { data: profile }             = useProfile()
  const { mutate: createApp, isPending: savingApp } = useCreateApplication()
  const originalContent               = cvMeta?.cv_content ?? undefined

  function handleTailor() {
    if (!jd.trim()) { toast.error('Paste a job description first'); return }
    tailor(
      { job_description: jd, job_title: jobTitle || undefined, company: company || undefined, notes: notes || undefined },
      { onSuccess: (data) => { setResult(data); setExpanded(null) } }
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
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-500 dark:text-slate-400">
            Additional notes <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="e.g. My BSc Computer Science & Informatics is equivalent to BSc CS/Engineering. I have 5 years AWS experience. Emphasise my FastAPI work…"
            rows={3}
            className={`${inputCls} resize-none dark:placeholder-slate-500`}
          />
          <p className="mt-1 text-xs text-slate-400">Use this to clarify equivalences, correct gaps, or guide the AI on what to emphasise.</p>
        </div>
        <button onClick={handleTailor} disabled={isPending} className="primary-button w-full">
          {isPending
            ? <><Loader2 size={16} className="animate-spin" /> Tailoring your CV…</>
            : <><Sparkles size={16} /> Tailor My CV</>}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="space-y-4">
          <A4CV cv={result} originalContent={originalContent} profile={profile} applyUrl={applyUrl || undefined} onApply={() => setApplyModal(true)} />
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
                  <span key={k} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">{k}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* History */}
      {history && history.filter(cv => cv.id !== result?.id).length > 0 && (
        <div className="surface-card p-0 md:p-6">
          <h2 className="mb-4 font-bold text-ink dark:text-slate-100 px-4 pt-4 md:px-0 md:pt-0">Previous tailored CVs</h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 md:divide-y-0 md:space-y-2">
            {history.filter(cv => cv.id !== result?.id).map(cv => (
              <div key={cv.id} className="md:rounded-xl md:border md:border-slate-100 dark:md:border-slate-700">
                <button
                  onClick={() => setExpanded(expanded === cv.id ? null : cv.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left"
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
                    <A4CV cv={cv} originalContent={originalContent} profile={profile} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Apply modal */}
      {applyModal && result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setApplyModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl dark:bg-slate-900 flex flex-col max-h-[90vh]">

            {/* Header */}
            <div className="flex items-center gap-3 px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30">
                <CheckCircle2 size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-ink dark:text-slate-100">Track this application</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Save to your Applications tracker</p>
              </div>
              <button onClick={() => setApplyModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <X size={18} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-4 space-y-4">

              {/* Role + Company — read only, pre-filled */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Role</label>
                  <p className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-semibold text-ink dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    {result.job_title ?? 'Unknown role'}
                  </p>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Company</label>
                  <p className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-sm font-semibold text-ink dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                    {result.company ?? 'Unknown company'}
                  </p>
                </div>
              </div>

              {/* Date applied + Work mode */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Date applied <span className="text-red-400">*</span></label>
                  <input
                    type="date"
                    value={applyDate}
                    onChange={e => setApplyDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Work mode</label>
                  <select
                    value={applyWorkMode}
                    onChange={e => setApplyWorkMode(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <option value="">— Select —</option>
                    <option value="remote">Remote</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="onsite">Onsite</option>
                  </select>
                </div>
              </div>

              {/* Salary + Follow-up date */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Salary offered (ZAR)</label>
                  <input
                    type="number"
                    value={applySalary}
                    onChange={e => setApplySalary(e.target.value)}
                    placeholder="e.g. 65000"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-500">Follow-up date</label>
                  <input
                    type="date"
                    value={applyFollowUp}
                    onChange={e => setApplyFollowUp(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Notes</label>
                <textarea
                  value={applyNotes}
                  onChange={e => setApplyNotes(e.target.value)}
                  placeholder="e.g. Spoke to recruiter, referral from John..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-2 px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => createApp({
                  job_id: applyJobId || null,
                  job_title: result.job_title ?? 'Unknown role',
                  company: result.company ?? 'Unknown company',
                  apply_url: applyUrl || null,
                  status: 'applied',
                  applied_date: applyDate,
                  follow_up_date: applyFollowUp || null,
                  tailored_cv_id: result.id,
                  notes: applyNotes || null,
                  salary_offered: applySalary ? Number(applySalary) : null,
                }, { onSuccess: () => { toast.success('Application saved!'); setApplyModal(false) } })}
                disabled={savingApp}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
              >
                {savingApp ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                Save Application
              </button>
              <button
                onClick={() => setApplyModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
