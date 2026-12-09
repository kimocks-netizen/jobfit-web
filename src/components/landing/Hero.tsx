import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'

function MatchScore() {
  return (
    <div className="w-48 rounded-2xl border border-white/80 bg-white/95 p-4 shadow-2xl backdrop-blur sm:w-56">
      <p className="text-sm font-semibold text-slate-700">Your Job Fit Score</p>

      <div className="my-3 flex items-center justify-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[conic-gradient(#10B981_0%_96%,#D1FAE5_96%_100%)]">
          <div className="absolute inset-[8px] rounded-full bg-white" />
          <span className="relative text-2xl font-extrabold text-ink">96%</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-emerald-600">
        <CheckCircle2 size={16} />
        Perfect Match
      </div>

      <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
        {['Your skills match', 'Your experience fits', 'Ready to apply'].map((item) => (
          <div key={item} className="flex items-center gap-2 text-xs text-slate-600">
            <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden" style={{ height: '65vh', minHeight: '560px', paddingTop: '100px' }}>

      {/* Background image — full cover */}
      <img
        src="/images/hero-careers.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-top"
        style={{ objectPosition: '50% 15%' }}
      />



      {/* Subtle dim overlay */}
      <div className="absolute inset-0 bg-black/25" />
      <div className="container-width relative z-10 flex h-full items-center">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-black sm:text-4xl lg:text-5xl">
            Stop applying for jobs you won't get.
            <span className="mt-1 block text-brand-600">
              Start applying only for jobs built for you.
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">
            JobFit AI finds and ranks the jobs where you are a strong match,
            using advanced AI on Amazon Bedrock.
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {['Smart Fit Matching', 'CV Tailoring', 'Career Insights'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {item}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/register" className="primary-button">
              <Search size={16} />
              Find My Perfect Jobs
              <ArrowRight size={16} />
            </Link>
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
              <Play size={15} />
              How It Works
            </a>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm sm:text-sm">
            <Sparkles size={15} />
            AI-Powered Job Fit Intelligence
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-emerald-400" />
              Your data stays secure
            </span>
            <span className="flex items-center gap-1.5">
              <Zap size={15} className="text-brand-300" />
              Powered by AWS
            </span>
          </div>
        </div>

        {/* Match score card — bottom right */}
        <div className="absolute bottom-6 right-6 hidden lg:block">
          <MatchScore />
        </div>
      </div>
    </section>
  )
}
