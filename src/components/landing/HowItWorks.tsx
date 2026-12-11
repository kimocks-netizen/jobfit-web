import { motion } from 'motion/react'
import { FileText, Rocket, Search, UserRound } from 'lucide-react'

const steps = [
  { number: '01', icon: UserRound, title: 'Create Your Profile',      description: 'Add your skills, experience and career preferences.' },
  { number: '02', icon: Search,    title: 'Discover Perfect Matches',  description: 'Let our AI find the best jobs for you.' },
  { number: '03', icon: FileText,  title: 'Review Opportunities',      description: "See why you're a great fit before applying." },
  { number: '04', icon: Rocket,    title: 'Apply with Confidence',     description: 'Submit your tailored application.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-brand-50/70 py-16 dark:bg-slate-800/50 sm:py-20">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Simple. Smart. Personalised.
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink dark:text-slate-100 sm:text-4xl">
            How JobFit AI works
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Four simple steps to a more confident job search.</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ number, icon: Icon, title, description }, i) => (
            <motion.article
              key={number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl border border-blue-100 bg-white p-6 shadow-card dark:border-slate-700 dark:bg-slate-800"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon size={25} />
                </div>
                <span className="text-sm font-extrabold text-brand-200">{number}</span>
              </div>
              <h3 className="font-bold text-ink dark:text-slate-100">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
