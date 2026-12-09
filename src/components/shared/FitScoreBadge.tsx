import type { FitLabel } from '@/types'

const config: Record<FitLabel, { label: string; classes: string }> = {
  perfect_match: { label: 'Perfect Match', classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
  excellent_fit:  { label: 'Excellent Fit',  classes: 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400' },
  strong_fit:     { label: 'Strong Fit',     classes: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
  good_fit:       { label: 'Good Fit',       classes: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  stretch_role:   { label: 'Stretch Role',   classes: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
}

export function FitScoreBadge({ label, pct }: { label: FitLabel; pct: number }) {
  const { label: text, classes } = config[label]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${classes}`}>
      {pct}% · {text}
    </span>
  )
}
