import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Briefcase, Calendar, ChevronRight, ExternalLink,
  Loader2, Plus, Trash2, X,
} from 'lucide-react'
import { toast } from 'sonner'
import { useApplications } from '@/features/applications/queries'
import { useCreateApplication, useUpdateApplication, useDeleteApplication } from '@/features/applications/mutations'
import type { Application, AppStatus } from '@/types'

export const Route = createFileRoute('/_app/applications')({
  component: ApplicationsPage,
})

const TABS: { label: string; value: AppStatus | 'all' }[] = [
  { label: 'All',       value: 'all' },
  { label: 'Applied',   value: 'applied' },
  { label: 'Interview', value: 'interview' },
  { label: 'Offer',     value: 'offer' },
  { label: 'Rejected',  value: 'rejected' },
  { label: 'Withdrawn', value: 'withdrawn' },
]

const STATUS_STYLE: Record<AppStatus, string> = {
  applied:   'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  interview: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  offer:     'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
  rejected:  'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  withdrawn: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
}

const EMPTY_FORM = {
  job_title: '', company: '', apply_url: '',
  status: 'applied' as AppStatus,
  applied_date: new Date().toISOString().slice(0, 10),
  follow_up_date: '', notes: '', salary_offered: '',
}

function fmt(iso: string) {
  return new Date(iso).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })
}

function isOverdue(date: string | null) {
  if (!date) return false
  return new Date(date) < new Date()
}

function ApplicationDialog({
  initial, onClose, onSave, saving,
}: {
  initial: typeof EMPTY_FORM
  onClose: () => void
  onSave: (data: typeof EMPTY_FORM) => void
  saving: boolean
}) {
  const [form, setForm] = useState(initial)
  const set = (k: keyof typeof EMPTY_FORM, v: string) => setForm(f => ({ ...f, [k]: v }))

  const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
            <h2 className="font-bold text-ink dark:text-slate-100">
              {initial.job_title ? 'Edit Application' : 'Add Application'}
            </h2>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X size={18} />
            </button>
          </div>

          <div className="space-y-3 p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Job Title *</label>
                <input value={form.job_title} onChange={e => set('job_title', e.target.value)} placeholder="e.g. Senior AWS Engineer" className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Company *</label>
                <input value={form.company} onChange={e => set('company', e.target.value)} placeholder="e.g. FNB Technology" className={inputCls} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Apply URL</label>
              <input value={form.apply_url} onChange={e => set('apply_url', e.target.value)} placeholder="https://…" className={inputCls} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Status</label>
                <select value={form.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                  <option value="withdrawn">Withdrawn</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Salary Offered (ZAR)</label>
                <input type="number" value={form.salary_offered} onChange={e => set('salary_offered', e.target.value)} placeholder="e.g. 72000" className={inputCls} />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Applied Date</label>
                <input type="date" value={form.applied_date} onChange={e => set('applied_date', e.target.value)} className={inputCls} style={{ colorScheme: 'light' }} />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">Follow-up Date</label>
                <input type="date" value={form.follow_up_date} onChange={e => set('follow_up_date', e.target.value)} className={inputCls} style={{ colorScheme: 'light' }} />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">Notes</label>
              <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="Any notes about this application…" className={`${inputCls} resize-none`} />
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4 dark:border-slate-800">
            <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              Cancel
            </button>
            <button
              onClick={() => { if (!form.job_title || !form.company) { toast.error('Job title and company are required'); return } onSave(form) }}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : null}
              Save
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

function ApplicationsPage() {
  const { data: apps = [], isLoading } = useApplications()
  const { mutate: create, isPending: creating } = useCreateApplication()
  const { mutate: update, isPending: updating } = useUpdateApplication()
  const { mutate: remove } = useDeleteApplication()

  const [tab, setTab] = useState<AppStatus | 'all'>('all')
  const [dialog, setDialog] = useState<{ mode: 'create' | 'edit'; app?: Application } | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = tab === 'all' ? apps : apps.filter(a => a.status === tab)

  const counts = TABS.reduce((acc, t) => {
    acc[t.value] = t.value === 'all' ? apps.length : apps.filter(a => a.status === t.value).length
    return acc
  }, {} as Record<string, number>)

  function openCreate() { setDialog({ mode: 'create' }) }
  function openEdit(app: Application) { setDialog({ mode: 'edit', app }) }

  function handleSave(form: typeof EMPTY_FORM) {
    const payload = {
      job_title: form.job_title,
      company: form.company,
      apply_url: form.apply_url || null,
      status: form.status,
      applied_date: new Date(form.applied_date).toISOString(),
      follow_up_date: form.follow_up_date ? new Date(form.follow_up_date).toISOString() : null,
      notes: form.notes || null,
      salary_offered: form.salary_offered ? Number(form.salary_offered) : null,
    }
    if (dialog?.mode === 'edit' && dialog.app) {
      update({ id: dialog.app.id, data: payload }, {
        onSuccess: () => { toast.success('Application updated'); setDialog(null) },
      })
    } else {
      create(payload, {
        onSuccess: () => { toast.success('Application added'); setDialog(null) },
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Applications</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Track every job you've applied to</p>
        </div>
        <button onClick={openCreate} className="primary-button">
          <Plus size={16} /> Add Application
        </button>
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map(t => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition ${
              tab === t.value
                ? 'bg-brand-600 text-white'
                : 'border border-slate-200 text-slate-600 hover:border-brand-300 hover:text-brand-600 dark:border-slate-700 dark:text-slate-400'
            }`}
          >
            {t.label}
            {counts[t.value] > 0 && (
              <span className={`rounded-full px-1.5 py-0.5 text-xs font-bold ${tab === t.value ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>
                {counts[t.value]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-brand-500" /></div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Briefcase size={40} className="mb-4 text-slate-300 dark:text-slate-600" />
          <p className="font-semibold text-slate-600 dark:text-slate-400">No applications here</p>
          <p className="mt-1 text-sm text-slate-400">Add one to start tracking</p>
        </div>
      ) : (
        <>
          {/* Mobile cards */}
          <div className="space-y-3 md:hidden">
            {filtered.map(app => (
              <div key={app.id} className="surface-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink dark:text-slate-100">{app.job_title}</p>
                    <p className="text-xs text-slate-400">{app.company}</p>
                  </div>
                  <span className={`shrink-0 inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${STATUS_STYLE[app.status]}`}>
                    {app.status}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>Applied {fmt(app.applied_date)}</span>
                  {app.follow_up_date && (
                    <span className={`flex items-center gap-1 ${isOverdue(app.follow_up_date) ? 'text-red-500' : ''}`}>
                      <Calendar size={11} /> Follow-up {fmt(app.follow_up_date)}
                    </span>
                  )}
                  {app.salary_offered && <span>R {app.salary_offered.toLocaleString()}</span>}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {app.apply_url && (
                    <a href={app.apply_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300">
                      <ExternalLink size={12} /> Apply link
                    </a>
                  )}
                  <button onClick={() => openEdit(app)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300">
                    <ChevronRight size={12} /> Edit
                  </button>
                  <button onClick={() => setDeleteId(app.id)}
                    className="ml-auto rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="surface-card hidden overflow-hidden md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  {['Role', 'Status', 'Applied', 'Follow-up', 'Salary', ''].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {filtered.map(app => (
                  <tr key={app.id} className="group hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-ink dark:text-slate-100">{app.job_title}</p>
                      <p className="text-xs text-slate-400">{app.company}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${STATUS_STYLE[app.status]}`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                      {fmt(app.applied_date)}
                    </td>
                    <td className="px-5 py-4">
                      {app.follow_up_date ? (
                        <span className={`inline-flex items-center gap-1 text-xs font-medium ${isOverdue(app.follow_up_date) ? 'text-red-500' : 'text-slate-500 dark:text-slate-400'}`}>
                          <Calendar size={12} />
                          {fmt(app.follow_up_date)}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-300 dark:text-slate-600">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500 dark:text-slate-400">
                      {app.salary_offered ? `R ${app.salary_offered.toLocaleString()}` : '—'}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1 opacity-0 transition group-hover:opacity-100">
                        {app.apply_url && (
                          <a href={app.apply_url} target="_blank" rel="noopener noreferrer"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-700">
                            <ExternalLink size={14} />
                          </a>
                        )}
                        <button onClick={() => openEdit(app)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-brand-600 dark:hover:bg-slate-700">
                          <ChevronRight size={14} />
                        </button>
                        <button onClick={() => setDeleteId(app.id)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Create / Edit dialog */}
      {dialog && (
        <ApplicationDialog
          initial={dialog.app ? {
            job_title: dialog.app.job_title,
            company: dialog.app.company,
            apply_url: dialog.app.apply_url ?? '',
            status: dialog.app.status,
            applied_date: dialog.app.applied_date.slice(0, 10),
            follow_up_date: dialog.app.follow_up_date?.slice(0, 10) ?? '',
            notes: dialog.app.notes ?? '',
            salary_offered: dialog.app.salary_offered?.toString() ?? '',
          } : EMPTY_FORM}
          onClose={() => setDialog(null)}
          onSave={handleSave}
          saving={creating || updating}
        />
      )}

      {/* Delete confirm */}
      {deleteId && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setDeleteId(null)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl dark:bg-slate-900">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
                <Trash2 size={20} className="text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-ink dark:text-slate-100">Delete Application?</h3>
              <p className="mt-2 text-sm text-slate-500">This cannot be undone.</p>
              <div className="mt-6 flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300">Cancel</button>
                <button onClick={() => { remove(deleteId); setDeleteId(null); toast.success('Application deleted') }} className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white hover:bg-red-600">Delete</button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
