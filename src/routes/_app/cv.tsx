import { createFileRoute } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  CheckCircle2, Clock, Download, Edit3, Eye, FileText,
  Loader2, RefreshCw, Save, Trash2, UploadCloud, X, XCircle,
} from 'lucide-react'
import { useCV, useUploadCV, useDeleteCV, useSyncCV, useUpdateCVContent } from '@/features/cv'
import { useProfile } from '@/features/profile'
import { downloadCVAsPDF } from '@/lib/download-cv'

export const Route = createFileRoute('/_app/cv')({
  component: CVPage,
})

const syncConfig = {
  synced:  { icon: CheckCircle2, label: 'Synced to AI',  classes: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400' },
  pending: { icon: Clock,        label: 'Sync pending',  classes: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20 dark:text-amber-400' },
  failed:  { icon: XCircle,      label: 'Sync failed',   classes: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400' },
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function CVPage() {
  const { data: cv, isLoading } = useCV()
  const { data: profile } = useProfile()
  const { mutate: upload, isPending: uploading } = useUploadCV()
  const { mutate: deleteCV, isPending: deleting } = useDeleteCV()
  const { mutate: sync, isPending: syncing } = useSyncCV()
  const { mutate: saveContent, isPending: saving } = useUpdateCVContent()
  const inputRef = useRef<HTMLInputElement>(null)

  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')

  function startEdit() {
    setDraft(cv?.cv_content ?? '')
    setEditing(true)
  }

  function handleSave() {
    saveContent(draft, { onSuccess: () => setEditing(false) })
  }

  function handleFile(file: File) {
    if (file.type !== 'application/pdf') { alert('Only PDF files are accepted'); return }
    if (file.size > 10 * 1024 * 1024) { alert('File must be under 10MB'); return }
    upload(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">My CV</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Your master CV — JobFit AI uses it to score jobs and tailor applications
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 size={24} className="animate-spin text-brand-500" />
        </div>
      ) : cv ? (
        <>
          {/* ── Info + actions bar — outside the A4 sheet ── */}
          <div className="surface-card flex flex-wrap items-center justify-between gap-3 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/30">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink dark:text-slate-100">{cv.file_name}</p>
                <p className="text-xs text-slate-400">
                  {formatBytes(cv.file_size_bytes)} · {new Date(cv.created_at).toLocaleDateString('en-ZA')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(() => {
                const { icon: Icon, label, classes } = syncConfig[cv.kb_sync_status]
                return (
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${classes}`}>
                    <Icon size={12} /> {label}
                  </span>
                )
              })()}

              {!editing ? (
                <button
                  onClick={startEdit}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-1.5 text-xs font-medium text-brand-600 transition hover:bg-brand-50 dark:border-brand-800 dark:hover:bg-brand-900/20"
                >
                  <Edit3 size={13} /> Edit CV
                </button>
              ) : (
                <>
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
                  >
                    {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                    Save
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                  >
                    <X size={13} /> Cancel
                  </button>
                </>
              )}

              <button
                onClick={() => sync()}
                disabled={syncing}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {syncing ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
                Re-sync
              </button>

              {cv.cv_content && (
                <button
                  onClick={() => downloadCVAsPDF(
                    cv.cv_content!,
                    `CV_${profile?.full_name?.replace(/\s+/g, '_') ?? 'JobFit'}.pdf`,
                    profile as Parameters<typeof downloadCVAsPDF>[2],
                    profile?.cv_header_style ?? 'blue',
                  )}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Download size={13} /> Download PDF
                </button>
              )}

              <button
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <UploadCloud size={13} /> Replace
              </button>

              <button
                onClick={() => deleteCV()}
                disabled={deleting}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-900/20"
              >
                {deleting ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                Delete
              </button>
            </div>
          </div>

          {/* ── A4 sheet ── */}
          <div className="mx-auto w-full max-w-[794px] overflow-hidden rounded-2xl bg-white text-slate-900 shadow-xl" style={{ fontFamily: 'Inter, system-ui, sans-serif', colorScheme: 'light' }}>

            {/* Header banner */}
            <div className="relative" style={{ minHeight: '120px' }}>
              <img
                src="/images/resume-header.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none"
              />
              <div className="relative z-10 px-8 py-6 text-center text-black">
                <h2 className="text-2xl font-black tracking-tight">{profile?.full_name ?? ''}</h2>
                {profile?.job_titles?.length ? (
                  <p className="mt-0.5 text-sm font-bold text-black/75">{profile.job_titles.slice(0, 4).join(' · ')}</p>
                ) : null}
                <div className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs font-medium text-black/60">
                  {profile?.location && <span>{profile.location}</span>}
                  {profile?.email && <><span>·</span><a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:text-black">{profile.email}</a></>}
                  {profile?.github_url && <><span>·</span><a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black cursor-pointer">GitHub</a></>}
                  {profile?.linkedin_url && <><span>·</span><a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black cursor-pointer">LinkedIn</a></>}
                  {profile?.portfolio_url && <><span>·</span><a href={profile.portfolio_url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-black cursor-pointer">Portfolio</a></>}
                </div>
              </div>
            </div>

            {/* CV content */}
            <div className="p-8">
              {editing ? (
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  style={{ minHeight: '600px', resize: 'vertical' }}
                />
              ) : cv.cv_content ? (
                <div className="prose prose-sm max-w-none
                  [&_p]:text-justify [&_li]:text-justify [&_p]:hyphens-auto [&_li]:hyphens-auto
                  prose-h1:text-xl prose-h1:font-black prose-h1:text-ink prose-h1:mb-1
                  prose-h2:text-xs prose-h2:font-bold prose-h2:tracking-widest prose-h2:uppercase prose-h2:text-brand-600 prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-1 prose-h2:mt-6 prose-h2:mb-3
                  prose-h3:text-sm prose-h3:font-semibold prose-h3:text-slate-800 prose-h3:mt-4 prose-h3:mb-1
                  prose-p:text-xs prose-p:text-slate-600 prose-p:leading-relaxed
                  prose-ul:my-1 prose-ul:space-y-0.5 prose-ul:list-disc prose-ul:pl-4
                  prose-li:text-xs prose-li:text-slate-600 prose-li:leading-relaxed prose-li:marker:text-brand-500
                  prose-strong:text-slate-800 prose-strong:font-semibold">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{cv.cv_content}</ReactMarkdown>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-2 py-12 text-slate-400">
                  <Eye size={28} className="opacity-40" />
                  <p className="text-sm">No CV content — click Edit CV to add your content</p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="surface-card flex cursor-pointer flex-col items-center justify-center gap-4 p-12 text-center transition hover:border-brand-300 hover:bg-brand-50/30 dark:hover:bg-brand-900/10"
        >
          {uploading ? (
            <Loader2 size={36} className="animate-spin text-brand-500" />
          ) : (
            <UploadCloud size={36} className="text-brand-400" />
          )}
          <div>
            <p className="font-semibold text-ink dark:text-slate-100">
              {uploading ? 'Uploading…' : 'Drop your CV here or click to upload'}
            </p>
            <p className="mt-1 text-sm text-slate-400">PDF only · Max 10MB</p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />
    </div>
  )
}
