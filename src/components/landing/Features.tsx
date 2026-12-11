import { motion } from 'motion/react'
import { BarChart3, FileText, Target, Zap } from 'lucide-react'

const features = [
  { icon: Target,   title: 'Precision Matching',   description: 'Only see jobs where you are a strong fit.',                              color: 'bg-blue-50 text-blue-600' },
  { icon: Zap,      title: 'AI-Powered Insights',  description: 'Get detailed fit analysis and personalised recommendations.',            color: 'bg-emerald-50 text-emerald-500' },
  { icon: FileText, title: 'Tailored CV',           description: 'Instantly adapt your CV for each job.',                                 color: 'bg-purple-50 text-purple-600' },
  { icon: BarChart3,title: 'Career Insights',       description: 'Track your progress and discover better opportunities.',                color: 'bg-orange-50 text-orange-500' },
]

export function Features() {
  return (
    <section id="about" className="container-width py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="mb-10 text-center"
      >
        <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
          Your AI career companion
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink dark:text-slate-100 sm:text-4xl">
          A smarter way to find your next job
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
          Spend less time searching and more time applying to opportunities
          that match your experience and goals.
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description, color }, i) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="surface-card group p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft"
          >
            <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 ${color}`}>
              <Icon size={28} />
            </div>
            <h3 className="text-lg font-bold text-ink dark:text-slate-100">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
