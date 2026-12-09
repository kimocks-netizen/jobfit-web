import { Link } from '@tanstack/react-router'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CallToAction() {
  return (
    <section className="relative overflow-hidden pb-16">
      <div className="relative px-6 py-12 text-center text-white sm:px-12">
        {/* Strip image — full width cover */}
        <img
          src="/images/strip.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Dim overlay for text legibility */}
        <div className="absolute inset-0 bg-blue-900/50" />

        <div className="relative">
          <Sparkles className="mx-auto mb-4" size={30} />
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Your next opportunity starts here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-200">
            Build your profile, discover better matches, and apply with confidence.
          </p>
          <Link
            to="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-700 transition hover:bg-slate-100"
          >
            Get Started Free <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  )
}
