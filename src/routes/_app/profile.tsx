import { Link } from '@tanstack/react-router'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { FileText, Info, Loader2, Plus, Save, X } from 'lucide-react'
import type { CVHeaderStyle, JobSource, UserProfile, WorkMode } from '@/types'
import { useProfile, useUpdateProfile } from '@/features/profile'

export const Route = createFileRoute('/_app/profile')({
  component: ProfilePage,
})

// ── Helpers ───────────────────────────────────────────────────────────────────
const inputCls = (err?: string) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition bg-white dark:bg-slate-800 dark:text-slate-100 ${
    err
      ? 'border-red-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 dark:border-red-500'
      : 'border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700'
  }`

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return <p className="mt-1 text-xs text-red-500">{msg}</p>
}

function CharCount({ value, max }: { value: string; max: number }) {
  const len = value.length
  if (len < max - 40) return null
  return <p className={`mt-1 text-right text-xs ${len > max ? 'text-red-500' : 'text-slate-400'}`}>{len}/{max}</p>
}

const URL_RE = /^https?:\/\/.+/
const EMAIL_RE = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/

type Errors = Partial<Record<keyof UserProfile, string>>

function validate(form: UserProfile): Errors {
  const e: Errors = {}
  if (form.full_name && form.full_name.length > 100) e.full_name = 'Max 100 characters'
  if (form.email && !EMAIL_RE.test(form.email)) e.email = 'Invalid email address'
  if (form.email && form.email.length > 254) e.email = 'Max 254 characters'
  if (form.location && form.location.length > 100) e.location = 'Max 100 characters'
  if (form.summary && form.summary.length > 1000) e.summary = 'Max 1000 characters'
  if (form.github_url && !URL_RE.test(form.github_url)) e.github_url = 'Must start with http:// or https://'
  if (form.linkedin_url && !URL_RE.test(form.linkedin_url)) e.linkedin_url = 'Must start with http:// or https://'
  if (form.portfolio_url && !URL_RE.test(form.portfolio_url)) e.portfolio_url = 'Must start with http:// or https://'
  if (form.years_experience != null && (form.years_experience < 0 || form.years_experience > 50)) e.years_experience = 'Must be between 0 and 50'
  if (form.min_salary_zar != null && form.min_salary_zar < 0) e.min_salary_zar = 'Must be a positive number'
  if (form.min_salary_usd != null && form.min_salary_usd < 0) e.min_salary_usd = 'Must be a positive number'
  return e
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="surface-card p-6">
      <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-600">{title}</h2>
      {children}
    </div>
  )
}

function TagList({
  items, onRemove, onAdd, placeholder, max,
}: {
  items: string[]
  onRemove: (i: number) => void
  onAdd: (v: string) => void
  placeholder: string
  max?: number
}) {
  const [val, setVal] = useState('')
  const atMax = max !== undefined && items.length >= max

  function add() {
    const trimmed = val.trim()
    if (!trimmed || items.includes(trimmed) || atMax) return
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
          placeholder={atMax ? `Max ${max} reached` : placeholder}
          disabled={atMax}
          className={`${inputCls} flex-1 disabled:opacity-50 disabled:cursor-not-allowed`}
        />
        <button onClick={add} disabled={atMax} className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 px-3 py-2 text-xs font-medium text-brand-600 hover:bg-brand-50 disabled:opacity-40 disabled:cursor-not-allowed dark:border-brand-800 dark:hover:bg-brand-900/20">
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
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  if (profile && !form) setForm({ ...profile })

  if (isLoading || !form) {
    return <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-brand-500" /></div>
  }

  const set = <K extends keyof UserProfile>(k: K, v: UserProfile[K]) => {
    setForm(f => {
      if (!f) return f
      const next = { ...f, [k]: v }
      if (submitted) setErrors(validate(next))
      return next
    })
  }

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
        <button onClick={() => {
          const errs = validate(form)
          setErrors(errs)
          setSubmitted(true)
          if (Object.keys(errs).length > 0) return
          save(form)
        }} disabled={saving} className="primary-button !py-2 !px-4 !text-xs">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          <span className="hidden sm:inline">Save Profile</span>
          <span className="sm:hidden">Save</span>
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
            <input value={form.full_name ?? ''} onChange={e => set('full_name', e.target.value)} className={inputCls(errors.full_name)} />
            <CharCount value={form.full_name ?? ''} max={100} />
            <FieldError msg={errors.full_name} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Email</label>
            <input value={form.email ?? ''} onChange={e => set('email', e.target.value)} className={inputCls(errors.email)} />
            <FieldError msg={errors.email} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Location</label>
            <input value={form.location ?? ''} onChange={e => set('location', e.target.value || null)} placeholder="e.g. Pretoria, South Africa" className={inputCls(errors.location)} />
            <CharCount value={form.location ?? ''} max={100} />
            <FieldError msg={errors.location} />
          </div>
        </div>
        <div className="mt-4">
          <label className="mb-1 block text-xs font-medium text-slate-500">Professional Summary</label>
          <textarea
            value={form.summary ?? ''}
            onChange={e => set('summary', e.target.value)}
            rows={4}
            className={`${inputCls(errors.summary)} resize-none`}
          />
          <CharCount value={form.summary ?? ''} max={1000} />
          <FieldError msg={errors.summary} />
        </div>
      </SectionCard>

      <SectionCard title="Online Presence">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">GitHub URL</label>
            <input value={form.github_url ?? ''} onChange={e => set('github_url', e.target.value || null)} placeholder="https://github.com/username" className={inputCls(errors.github_url)} />
            <FieldError msg={errors.github_url} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">LinkedIn URL</label>
            <input value={form.linkedin_url ?? ''} onChange={e => set('linkedin_url', e.target.value || null)} placeholder="https://linkedin.com/in/username" className={inputCls(errors.linkedin_url)} />
            <FieldError msg={errors.linkedin_url} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Portfolio URL</label>
            <input value={form.portfolio_url ?? ''} onChange={e => set('portfolio_url', e.target.value || null)} placeholder="https://yourportfolio.com" className={inputCls(errors.portfolio_url)} />
            <FieldError msg={errors.portfolio_url} />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Job Preferences">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Years Experience</label>
            <input
              type="number" min={0} max={50}
              value={form.years_experience ?? ''}
              onChange={e => set('years_experience', e.target.value ? Number(e.target.value) : null)}
              className={inputCls(errors.years_experience)}
            />
            <FieldError msg={errors.years_experience} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Seniority Level</label>
            <select value={form.seniority_level ?? ''} onChange={e => set('seniority_level', e.target.value as UserProfile['seniority_level'])} className={inputCls()}>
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
              className={inputCls(errors.min_salary_zar)}
            />
            <FieldError msg={errors.min_salary_zar} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Min Salary (USD)</label>
            <input
              type="number"
              value={form.min_salary_usd ?? ''}
              onChange={e => set('min_salary_usd', e.target.value ? Number(e.target.value) : null)}
              placeholder="e.g. 3500"
              className={inputCls(errors.min_salary_usd)}
            />
            <FieldError msg={errors.min_salary_usd} />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Job Search Source</label>
            <select
              value={form.job_source_preference}
              onChange={e => set('job_source_preference', e.target.value as JobSource)}
              className={inputCls()}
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
        <p className="mb-3 text-xs text-slate-400">Maximum 4 job titles — shown on your CV banner.</p>
        <TagList items={form.job_titles} onRemove={i => removeFromList('job_titles', i)} onAdd={v => addToList('job_titles', v)} placeholder="e.g. AI Engineer" max={4} />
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

      <SectionCard title="CV Header Style">
        <p className="mb-4 text-xs text-slate-400">Choose how your name and contact info appear at the top of downloaded CVs.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {([
            {
              value: 'blue' as CVHeaderStyle,
              label: 'Classic Blue',
              description: 'Clean blue gradient background — works on all devices',
              preview: (
                <div className="h-14 w-full rounded-lg" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' }}>
                  <div className="flex h-full flex-col items-center justify-center">
                    <div className="h-2 w-24 rounded bg-slate-700/40" />
                    <div className="mt-1 h-1.5 w-16 rounded bg-blue-600/40" />
                  </div>
                </div>
              ),
            },
            {
              value: 'image' as CVHeaderStyle,
              label: 'Custom Banner',
              description: 'Your resume-header.png image — matches the CV page view',
              preview: (
                <div className="relative h-14 w-full overflow-hidden rounded-lg">
                  <img src="/images/resume-header.png" alt="" className="h-full w-full object-cover object-center" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="h-2 w-24 rounded bg-black/30" />
                    <div className="mt-1 h-1.5 w-16 rounded bg-black/20" />
                  </div>
                </div>
              ),
            },
          ] as const).map(({ value, label, description, preview }) => (
            <button
              key={value}
              onClick={() => set('cv_header_style', value)}
              className={`rounded-xl border-2 p-3 text-left transition ${
                form.cv_header_style === value
                  ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                  : 'border-slate-200 hover:border-brand-300 dark:border-slate-700'
              }`}
            >
              {preview}
              <div className="mt-2.5 flex items-center gap-2">
                <div className={`h-3.5 w-3.5 rounded-full border-2 ${
                  form.cv_header_style === value
                    ? 'border-brand-500 bg-brand-500'
                    : 'border-slate-300 dark:border-slate-600'
                }`} />
                <span className="text-xs font-semibold text-ink dark:text-slate-100">{label}</span>
              </div>
              <p className="mt-0.5 pl-5 text-xs text-slate-400">{description}</p>
            </button>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Avoid Keywords">
        <p className="mb-3 text-xs text-slate-400">Jobs containing these keywords will be ranked lower or hidden.</p>
        <TagList items={form.avoid_keywords} onRemove={i => removeFromList('avoid_keywords', i)} onAdd={v => addToList('avoid_keywords', v)} placeholder="e.g. call centre" />
      </SectionCard>
    </div>
  )
}
