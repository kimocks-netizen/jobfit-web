import { createFileRoute } from '@tanstack/react-router'
import { Construction, ScrollText } from 'lucide-react'

export const Route = createFileRoute('/_app/tenders')({
  component: TendersPage,
})

function TendersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Tenders</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Government and corporate tenders matched to your profile
        </p>
      </div>

      <div className="surface-card flex flex-col items-center justify-center gap-5 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-900/20">
          <Construction size={32} />
        </div>
        <div>
          <p className="text-lg font-extrabold text-ink dark:text-slate-100">Coming in MVP 2</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm">
            AI-powered tender scanning, fit scoring, and draft response generation — launching soon.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {[
            { icon: ScrollText, label: 'Tender scanning' },
            { icon: ScrollText, label: 'Fit scoring' },
            { icon: ScrollText, label: 'Draft responses' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400">
              <Icon size={12} /> {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_app/tenders')({
  component: TendersPage,
})

// ── Mock query (swap for real API later) ──────────────────────────────────────
function useTenders() {
  return useQuery({
    queryKey: ['tenders'],
    queryFn: async (): Promise<Tender[]> => { await delay(); return mockTenders },
  })
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const RECOMMENDATION_STYLE = {
  bid:              { label: 'Bid',              classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
  bid_with_partner: { label: 'Bid with Partner', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
  do_not_bid:       { label: 'Do Not Bid',       classes: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
}

const FIT_COLOR = (pct: number) => {
  if (pct >= 75) return 'bg-emerald-500'
  if (pct >= 55) return 'bg-brand-500'
  if (pct >= 40) return 'bg-amber-400'
  return 'bg-red-400'
}

function daysUntil(iso: string) {
  const diff = Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000)
  if (diff < 0) return { label: 'Expired', urgent: true }
  if (diff === 0) return { label: 'Due today', urgent: true }
  if (diff <= 3) return { label: `${diff}d left`, urgent: true }
  return { label: `${diff}d left`, urgent: false }
}

function ResponseDraftModal({ tender, onClose }: { tender: Tender; onClose: () => void }) {
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl bg-white shadow-2xl dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
            <div>
              <h2 className="font-bold text-ink dark:text-slate-100">Response Draft</h2>
              <p className="text-xs text-slate-400">{tender.title}</p>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-5 font-mono text-xs leading-6 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              {tender.response_draft}
            </pre>
          </div>
        </div>
      </div>
    </>
  )
}

function TenderCard({ tender }: { tender: Tender }) {
  const [expanded, setExpanded] = useState(false)
  const [showDraft, setShowDraft] = useState(false)
  const rec = tender.recommendation ? RECOMMENDATION_STYLE[tender.recommendation] : null
  const deadline = tender.deadline ? daysUntil(tender.deadline) : null

  return (
    <>
      <div className="surface-card overflow-hidden">
        {/* Top section */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                {rec && (
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${rec.classes}`}>
                    {rec.label}
                  </span>
                )}
                {deadline && (
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${deadline.urgent ? 'text-red-500' : 'text-slate-400'}`}>
                    <Calendar size={11} /> {deadline.label}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-ink dark:text-slate-100 leading-snug">{tender.title}</h3>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{tender.issuing_body}</p>
              {tender.reference_number && (
                <p className="mt-0.5 text-xs text-slate-400">Ref: {tender.reference_number}</p>
              )}
            </div>

            {/* Fit score ring */}
            {tender.fit_pct !== null && (
              <div className="shrink-0 flex flex-col items-center gap-1">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ background: `conic-gradient(${tender.fit_pct >= 75 ? '#10B981' : tender.fit_pct >= 55 ? '#3b82f6' : tender.fit_pct >= 40 ? '#f59e0b' : '#ef4444'} 0% ${tender.fit_pct}%, #e2e8f0 ${tender.fit_pct}% 100%)` }}>
                  <div className="absolute inset-[5px] rounded-full bg-white dark:bg-slate-900" />
                  <span className="relative text-sm font-extrabold text-ink dark:text-slate-100">{tender.fit_pct}%</span>
                </div>
                <span className="text-[10px] font-medium text-slate-400">Fit Score</span>
              </div>
            )}
          </div>

          {/* Value + deadline row */}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            {tender.value_estimate && (
              <span className="font-semibold text-ink dark:text-slate-200">{tender.value_estimate}</span>
            )}
            {tender.deadline && (
              <span>Deadline: {new Date(tender.deadline).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            )}
          </div>

          {/* Fit bar */}
          {tender.fit_pct !== null && (
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={`h-full rounded-full transition-all ${FIT_COLOR(tender.fit_pct)}`} style={{ width: `${tender.fit_pct}%` }} />
            </div>
          )}
        </div>

        {/* Expandable why/disqualifiers */}
        <div className="border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => setExpanded(v => !v)}
            className="flex w-full items-center justify-between px-5 py-3 text-xs font-semibold text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
          >
            Why this fit?
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>

          {expanded && (
            <div className="space-y-4 px-5 pb-5">
              {tender.why_fit.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-emerald-600">Why you fit</p>
                  <ul className="space-y-1.5">
                    {tender.why_fit.map(w => (
                      <li key={w} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald-500" /> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tender.disqualifiers.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-red-500">Disqualifiers / Risks</p>
                  <ul className="space-y-1.5">
                    {tender.disqualifiers.map(d => (
                      <li key={d} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <AlertTriangle size={13} className="mt-0.5 shrink-0 text-red-400" /> {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2 border-t border-slate-100 px-5 py-3 dark:border-slate-800">
          {tender.response_draft && (
            <button
              onClick={() => setShowDraft(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-1.5 text-xs font-medium text-brand-600 hover:bg-brand-50 dark:border-brand-800 dark:hover:bg-brand-900/20"
            >
              <FileText size={13} /> View Draft Response
            </button>
          )}
          {tender.apply_url && (
            <a
              href={tender.apply_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ExternalLink size={13} /> Apply
            </a>
          )}
        </div>
      </div>

      {showDraft && <ResponseDraftModal tender={tender} onClose={() => setShowDraft(false)} />}
    </>
  )
}

function TendersPage() {
  const { data: tenders = [], isLoading } = useTenders()

  const bid = tenders.filter(t => t.recommendation === 'bid')
  const partner = tenders.filter(t => t.recommendation === 'bid_with_partner')
  const skip = tenders.filter(t => t.recommendation === 'do_not_bid')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink dark:text-slate-100">Tenders</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Government and corporate tenders matched to your profile
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <div className="animate-spin rounded-full h-6 w-6 border-2 border-brand-500 border-t-transparent" />
        </div>
      ) : tenders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <ScrollText size={40} className="mb-4 text-slate-300 dark:text-slate-600" />
          <p className="font-semibold text-slate-600 dark:text-slate-400">No tenders found</p>
          <p className="mt-1 text-sm text-slate-400">Tenders matched to your profile will appear here</p>
        </div>
      ) : (
        <>
          {/* Summary strip */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Bid', count: bid.length, color: 'text-emerald-600' },
              { label: 'Bid with Partner', count: partner.length, color: 'text-amber-600' },
              { label: 'Do Not Bid', count: skip.length, color: 'text-red-500' },
            ].map(s => (
              <div key={s.label} className="surface-card px-5 py-4 text-center">
                <p className={`text-2xl font-extrabold ${s.color}`}>{s.count}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Cards */}
          <div className="grid gap-4 lg:grid-cols-2">
            {tenders.map(t => <TenderCard key={t.id} tender={t} />)}
          </div>
        </>
      )}
    </div>
  )
}
