import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChevronDown, ChevronUp, Copy, Download, Edit3, ExternalLink, Loader2, Save, Sparkles, SplitSquareHorizontal, Trash2, X, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useTailoredCVs, useTailorCV, useDeleteTailoredCV, useUpdateTailoredCV } from '@/features/tailor/mutations'
import { useCV } from '@/features/cv'
import { useProfile } from '@/features/profile'
import type { TailoredCV } from '@/types'

export const Route = createFileRoute('/_app/tailor')({
  validateSearch: (s: Record<string, unknown>) => ({
    jd:       typeof s.jd       === 'string' ? s.jd       : '',
    jobTitle: typeof s.jobTitle === 'string' ? s.jobTitle : '',
    company:  typeof s.company  === 'string' ? s.company  : '',
    applyUrl: typeof s.applyUrl === 'string' ? s.applyUrl : '',
  }),
  component: TailorPage,
})

async function downloadCV(cv: TailoredCV) {
  const { jsPDF } = await import('jspdf')
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
  const W = pdf.internal.pageSize.getWidth()
  const H = pdf.internal.pageSize.getHeight()
  const L = 14, R = W - 14
  const SAFE_B = H - 14
  let y = 14, page = 1

  const hex = (h: string): [number, number, number] => [
    parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16),
  ]

  const drawFooter = () => {
    pdf.setDrawColor(...hex('#e5e7eb'))
    pdf.setLineWidth(0.3)
    pdf.line(L, H - 12, R, H - 12)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(7)
    pdf.setTextColor(150, 150, 150)
    pdf.text(`Page ${page}`, W / 2, H - 5, { align: 'center' })
  }

  const addPage = () => { drawFooter(); pdf.addPage(); page++; y = 14 }
  const need = (mm: number) => { if (y + mm > SAFE_B) addPage() }

  for (const raw of cv.cv_content.split('\n')) {
    const line = raw.trimEnd()
    if (line.startsWith('# ')) {
      need(10); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(16); pdf.setTextColor(...hex('#0f172a'))
      pdf.text(line.slice(2), W / 2, y, { align: 'center' }); y += 8
    } else if (line.startsWith('## ')) {
      need(10); y += 2; pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(...hex('#2563eb'))
      pdf.text(line.slice(3).toUpperCase(), L, y)
      pdf.setDrawColor(...hex('#e2e8f0')); pdf.setLineWidth(0.3); pdf.line(L, y + 1.5, R, y + 1.5); y += 6
    } else if (line.startsWith('### ')) {
      need(7); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(...hex('#1e293b'))
      pdf.text(line.slice(4), L, y); y += 5
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      const text = line.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')
      const wrapped = pdf.splitTextToSize(`• ${text}`, R - L - 4)
      need(wrapped.length * 4.5 + 1); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(...hex('#475569'))
      pdf.text(wrapped, L + 3, y); y += wrapped.length * 4.5 + 1
    } else if (line.trim() === '' || line.trim() === '---') {
      y += 2
    } else {
      const text = line.replace(/\*\*(.*?)\*\*/g, '$1')
      const wrapped = pdf.splitTextToSize(text, R - L)
      need(wrapped.length * 4.5 + 1); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(...hex('#475569'))
      pdf.text(wrapped, L, y); y += wrapped.length * 4.5 + 1
    }
  }

  drawFooter()
  const filename = `CV${cv.job_title ? `_${cv.job_title.replace(/[^a-z0-9]/gi, '_')}` : ''}${cv.company ? `_${cv.company.replace(/[^a-z0-9]/gi, '_')}` : ''}.pdf`
  const blob = pdf.output('blob')
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 10000)
  toast.success('CV downloaded')
}

const proseCls = `prose prose-sm max-w-none [&_p]:text-justify [&_li]:text-justify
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
      <div className="relative overflow-hidden" style={{ minHeight: '120px' }}>
        <img
          src="/images/resume-header.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="relative z-10 px-8 py-6 text-center text-black">
          <h2 className="text-2xl font-black tracking-tight">{profile?.full_name ?? ''}</h2>
          {(() => {
            const line = subtitle ?? profile?.job_titles?.slice(0, 4).join(' · ')
            return line ? <p className="mt-0.5 text-sm font-bold text-black/75">{line}</p> : null
          })()}
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs font-medium text-black/60">
            {profile?.location && <span>{profile.location}</span>}
            {profile?.email && <><span>·</span><span>{profile.email}</span></>}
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

function A4CV({ cv, originalContent, profile, applyUrl }: { cv: TailoredCV; originalContent?: string; profile?: ReturnType<typeof useProfile>['data']; applyUrl?: string }) {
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
              onClick={() => downloadCV(cv)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Download size={13} /> Download PDF
            </button>
            {applyUrl && (
              <a
                href={applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                <ExternalLink size={13} /> Apply Now
              </a>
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
  const { jd: jdParam, jobTitle: jobTitleParam, company: companyParam, applyUrl: applyUrlParam } = Route.useSearch()

  const [jd, setJd]             = useState(jdParam)
  const [jobTitle, setJobTitle] = useState(jobTitleParam)
  const [company, setCompany]   = useState(companyParam)
  const [applyUrl, setApplyUrl] = useState(applyUrlParam)
  const [notes, setNotes]       = useState('')
  const [result, setResult]     = useState<TailoredCV | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    if (jdParam) setJd(jdParam)
    if (jobTitleParam) setJobTitle(jobTitleParam)
    if (companyParam) setCompany(companyParam)
    if (applyUrlParam) setApplyUrl(applyUrlParam)
  }, [jdParam, jobTitleParam, companyParam, applyUrlParam])

  const { data: history }             = useTailoredCVs()
  const { mutate: tailor, isPending } = useTailorCV()
  const { mutate: deleteCv }          = useDeleteTailoredCV()
  const { data: cvMeta }              = useCV()
  const { data: profile }             = useProfile()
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
          <A4CV cv={result} originalContent={originalContent} profile={profile} applyUrl={applyUrl || undefined} />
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
    </div>
  )
}
