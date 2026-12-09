import { Link } from '@tanstack/react-router'
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Clock3, Laptop, MapPin } from 'lucide-react'

export function FeaturedJob() {
  return (
    <section id="jobs" className="container-width py-16 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Your next opportunity
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink dark:text-slate-100 sm:text-4xl">
            Discover jobs that fit you.
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-slate-600 dark:text-slate-400">
            Your profile helps JobFit AI understand what you bring to the table,
            so you can focus on roles worth your time.
          </p>
          <Link to="/register" className="primary-button mt-7 w-fit">
            Get Started Free <ArrowRight size={17} />
          </Link>
        </div>

        <div className="surface-card overflow-hidden p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-bold text-ink dark:text-slate-100">
              <BriefcaseBusiness size={19} className="text-brand-600" />
              Example Job Match
            </h3>
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
              96% Match
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
              <span className="text-lg font-extrabold tracking-tight">aws</span>
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-ink dark:text-slate-100">Senior Full Stack Engineer</h4>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Example Cloud Technology Company</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1"><MapPin size={14} /> Remote</span>
                <span className="flex items-center gap-1"><Clock3 size={14} /> Full-time</span>
                <span className="flex items-center gap-1"><Laptop size={14} /> Flexible</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-bold text-ink dark:text-slate-100">Why you're a fit</p>
              {[
                'Strong technical skills match',
                'Relevant experience',
                'Career goals alignment',
              ].map((item) => (
                <p key={item} className="mb-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
                  {item}
                </p>
              ))}
            </div>
            <div className="rounded-xl bg-brand-50 p-4">
              <p className="text-sm font-bold text-brand-800">Your fit analysis</p>
              <p className="mt-2 text-sm leading-6 text-brand-700">
                See how your skills and experience align with this role, along
                with areas you may want to highlight in your application.
              </p>
            </div>
          </div>

          <Link
            to="/register"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Find Your Matches <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
