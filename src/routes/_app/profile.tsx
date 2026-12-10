import { Link } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { FileText, Info, Loader2, Plus, Save, X } from 'lucide-react'
import type { JobSource, UserProfile, WorkMode } from '@/types'
import { useProfile, useUpdateProfile } from '@/features/profile'

export const Route = createFileRoute('/_app/profile')({
  component: ProfilePage,
})

// ── Helpers ───────────────────────────────────────────────────────────────────
const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="surface-card p-6">
      <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-600">{title}</h2>
      {children}
    </div>
  )
}

function TagList({
  items, onRemove, onAdd, placeholder,
}: {
  items: string[]
  onRemove: (i: number) => void
  onAdd: (v: string) => void
  placeholder: string
}) {
  const [val, setVal] = useState('')

  function add() {
    const trimmed = val.trim()
    if (!trimmed || items.includes(trimmed)) return
    onAdd(trimmed)
    setVal('')
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
            {item}
            <button onClick={() => onRemove(i)} className="text-brand-400 hover:text-brand-700 dark:hover:text-brand-200">
              <X size={11} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          placeholder={placeholder}
          className={`${inputCls} flex-1`}
        />
        <button onClick={add} className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 px-3 py-2 text-xs font-medium text-brand-600 hover:bg-brand-50 dark:border-brand-800 dark:hover:bg-brand-900/20">
          <Plus size={13} /> Add
        </button>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
function ProfilePage() {
  const { data: profile, isLoading } = useProfile()
  const { mutate: save, isPending: saving } = useUpdateProfile()

  const [form, setForm] = useState<UserProfile | null>(null)

  if (profile && !form) setForm({ ...profile })

  if (isLoading || !form) {
    return <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-brand-500" /></div>
  }

  const set = <K extends keyof UserProfile>(k: K, v: UserProfile[K]) =>
    setForm(f => f ? { ...f, [k]: v } : f)

  function removeFromList(key: 'job_titles' | 'skills' | 'certifications' | 'preferred_locations' | 'avoid_keywords', i: number) {
    if (!form) return
    set(key, (form[key] as string[]).filter((_, idx) => idx !== i) as UserProfile[typeof key])
  }

  function addToList(key: 'job_titles' | 'skills' | 'certifications' | 'preferred_locations' | 'avoid_keywords', v: string) {
    if (!form) return
    set(key, [...(form[key] as string[]), v] as UserProfile[typeof key])
  }

  function toggleWorkMode(mode: WorkMode) {
    if (!form) return
    const current = form.work_modes
    set('work_modes', current.includes(mode) ? current.filter(m => m !== mode) : [...current, mode])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Profile</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            JobFit AI uses your profile to score and match jobs
          </p>
        </div>
        <button onClick={() => save(form)} disabled={saving} className="primary-button">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          Save Profile
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3 dark:border-brand-900/40 dark:bg-brand-900/20">
        <Info size={15} className="mt-0.5 shrink-0 text-brand-500" />
        <p className="text-xs text-brand-700 dark:text-brand-400">
          Your profile is auto-populated from your CV when you upload or edit it. Edit your{' '}
          <Link to="/cv" className="font-semibold underline underline-offset-2 hover:text-brand-900 dark:hover:text-brand-200">
            <FileText size={11} className="inline mb-0.5" /> My CV
          </Link>{' '}
          to update the source, or adjust fields here manually.
        </p>
      </div>

      <SectionCard title="Personal Info">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Full Name</label>
            <input value={form.full_name} onChange={e => set('full_name', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Email</label>
            <input value={form.email} onChange={e => set('email', e.target.value)} className={inputCls} />
          </div>
        </div>
        <div className="mt-4">
          <label className="mb-1 block text-xs font-medium text-slate-500">Professional Summary</label>
          <textarea
            value={form.summary ?? ''}
            onChange={e => set('summary', e.target.value)}
            rows={4}
            className={`${inputCls} resize-none`}
          />
        </div>
      </SectionCard>

      <SectionCard title="Job Preferences">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Years Experience</label>
            <input
              type="number" min={0} max={40}
              value={form.years_experience ?? ''}
              onChange={e => set('years_experience', e.target.value ? Number(e.target.value) : null)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Seniority Level</label>
            <select value={form.seniority_level ?? ''} onChange={e => set('seniority_level', e.target.value as UserProfile['seniority_level'])} className={inputCls}>
              <option value="">— Select —</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Min Salary (ZAR)</label>
            <input
              type="number"
              value={form.min_salary_zar ?? ''}
              onChange={e => set('min_salary_zar', e.target.value ? Number(e.target.value) : null)}
              placeholder="e.g. 65000"
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Min Salary (USD)</label>
            <input
              type="number"
              value={form.min_salary_usd ?? ''}
              onChange={e => set('min_salary_usd', e.target.value ? Number(e.target.value) : null)}
              placeholder="e.g. 3500"
              className={inputCls}
            />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Job Search Source</label>
            <select
              value={form.job_source_preference}
              onChange={e => set('job_source_preference', e.target.value as JobSource)}
              className={inputCls}
            >
              <option value="jsearch">JSearch (recommended)</option>
              <option value="adzuna">Adzuna</option>
              <option value="careerjet">CareerJet</option>
              <option value="auto">Auto (all sources)</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <label className="mb-2 block text-xs font-medium text-slate-500">Work Modes</label>
          <div className="flex gap-2">
            {(['remote', 'hybrid', 'onsite'] as WorkMode[]).map(mode => (
              <button
                key={mode}
                onClick={() => toggleWorkMode(mode)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
                  form.work_modes.includes(mode)
                    ? 'bg-brand-600 text-white'
                    : 'border border-slate-200 text-slate-500 hover:border-brand-300 dark:border-slate-700 dark:text-slate-400'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Target Job Titles">
        <TagList items={form.job_titles} onRemove={i => removeFromList('job_titles', i)} onAdd={v => addToList('job_titles', v)} placeholder="e.g. AI Engineer" />
      </SectionCard>

      <SectionCard title="Preferred Locations">
        <TagList items={form.preferred_locations} onRemove={i => removeFromList('preferred_locations', i)} onAdd={v => addToList('preferred_locations', v)} placeholder="e.g. Johannesburg" />
      </SectionCard>

      <SectionCard title="Skills">
        <TagList items={form.skills} onRemove={i => removeFromList('skills', i)} onAdd={v => addToList('skills', v)} placeholder="e.g. FastAPI" />
      </SectionCard>

      <SectionCard title="Certifications">
        <TagList items={form.certifications} onRemove={i => removeFromList('certifications', i)} onAdd={v => addToList('certifications', v)} placeholder="e.g. AWS Certified Developer" />
      </SectionCard>

      <SectionCard title="Avoid Keywords">
        <p className="mb-3 text-xs text-slate-400">Jobs containing these keywords will be ranked lower or hidden.</p>
        <TagList items={form.avoid_keywords} onRemove={i => removeFromList('avoid_keywords', i)} onAdd={v => addToList('avoid_keywords', v)} placeholder="e.g. call centre" />
      </SectionCard>
    </div>
  )
}
