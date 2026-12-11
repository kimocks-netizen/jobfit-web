import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ScrollText, AlertTriangle, CheckCircle2, Ban, Mail } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
})

const LAST_UPDATED = 'December 2026'

function Section({ title, icon: Icon, children }: { title: string; icon?: React.ElementType; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 flex items-center gap-2.5 text-xl font-bold text-ink dark:text-slate-100">
        {Icon && <Icon size={20} className="text-brand-600" />}
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{children}</div>
    </section>
  )
}

function TermsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

          {/* Header */}
          <div className="mb-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 dark:bg-brand-900/30"
            >
              <ScrollText size={30} className="text-brand-600" />
            </motion.div>
            <h1 className="text-4xl font-extrabold tracking-tight text-ink dark:text-slate-100">Terms of Service</h1>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Last updated: {LAST_UPDATED}</p>
          </div>

          {/* Intro */}
          <div className="mb-10 rounded-2xl border border-brand-100 bg-brand-50 px-6 py-5 dark:border-brand-900/40 dark:bg-brand-900/20">
            <p className="text-sm leading-7 text-brand-800 dark:text-brand-300">
              By using JobFit AI, you agree to these Terms of Service. JobFit AI is operated by{' '}
              <strong>KIMOCKS AT ONLINE (PTY) LTD</strong> (Reg: 2024/265021/07), registered in South Africa.
              If you do not agree to these terms, please do not use the service.
            </p>
          </div>

          <Section title="1. The Service" icon={CheckCircle2}>
            <p>
              JobFit AI is an AI-powered job search and career tool that helps you find relevant job listings,
              score your fit against roles, tailor your CV, and track your applications.
            </p>
            <p>
              The service is currently provided free of charge. We reserve the right to introduce paid tiers
              in the future with advance notice to existing users.
            </p>
          </Section>

          <Section title="2. Your Account">
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>You must provide accurate information when registering</li>
              <li>You are responsible for keeping your password secure</li>
              <li>You must be at least 18 years old to use JobFit AI</li>
              <li>One account per person — do not share accounts</li>
              <li>You may delete your account at any time from your profile settings</li>
            </ul>
          </Section>

          <Section title="3. Acceptable Use" icon={CheckCircle2}>
            <p>You agree to use JobFit AI only for lawful job search and career management purposes. You may:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Upload your own CV and personal career information</li>
              <li>Search for jobs and use AI fit scoring for your own job search</li>
              <li>Generate tailored CVs for roles you are genuinely applying to</li>
              <li>Track your own job applications</li>
            </ul>
          </Section>

          <Section title="4. Prohibited Use" icon={Ban}>
            <p>You may not:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Use the service to scrape, harvest or collect data about other users or job listings at scale</li>
              <li>Attempt to reverse-engineer, decompile or access the underlying AI models or APIs</li>
              <li>Use the service to generate CVs or applications for other people commercially</li>
              <li>Abuse the AI tailoring feature to generate misleading or fraudulent CVs</li>
              <li>Attempt to circumvent rate limits, authentication or security measures</li>
              <li>Upload content that is illegal, harmful or violates third-party rights</li>
            </ul>
          </Section>

          <Section title="5. AI-Generated Content" icon={AlertTriangle}>
            <p>
              JobFit AI uses Amazon Bedrock (Claude) to generate tailored CVs and fit scores.
              AI-generated content is provided as a <strong>starting point</strong> — you are responsible for
              reviewing, editing and verifying all content before submitting it to employers.
            </p>
            <p>
              We do not guarantee the accuracy of fit scores, gap analysis or CV suggestions.
              Job fit percentages are estimates based on your profile and the job description — they are not
              guarantees of interview success or employment.
            </p>
          </Section>

          <Section title="6. Job Listings">
            <p>
              Job listings are sourced from third-party APIs (JSearch, Adzuna). We do not post, verify or
              endorse any job listing. We are not responsible for the accuracy, availability or legitimacy
              of any job advertisement. Always verify opportunities directly with the employer.
            </p>
            <p>Job search results are temporary and automatically deleted after 7 days.</p>
          </Section>

          <Section title="7. Intellectual Property">
            <p>
              Your CV content, profile data and application records remain <strong>yours</strong>.
              You grant JobFit AI a limited licence to process this data solely to provide the service.
            </p>
            <p>
              The JobFit AI platform, branding, code and AI prompts are owned by KIMOCKS AT ONLINE (PTY) LTD.
              You may not copy, reproduce or redistribute any part of the platform.
            </p>
          </Section>

          <Section title="8. Limitation of Liability" icon={AlertTriangle}>
            <p>
              JobFit AI is provided <strong>"as is"</strong> without warranties of any kind.
              To the maximum extent permitted by law, KIMOCKS AT ONLINE (PTY) LTD is not liable for:
            </p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Any loss of employment opportunity or career outcome</li>
              <li>Inaccuracies in AI-generated CV content or fit scores</li>
              <li>Downtime, data loss or service interruptions</li>
              <li>Actions taken by employers based on your applications</li>
            </ul>
          </Section>

          <Section title="9. Changes to These Terms">
            <p>
              We may update these Terms from time to time. Continued use of JobFit AI after changes
              are posted constitutes acceptance of the updated Terms. Material changes will be
              communicated via email or an in-app notice.
            </p>
          </Section>

          <Section title="10. Contact" icon={Mail}>
            <div className="rounded-xl border border-slate-100 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
              <p><strong>KIMOCKS AT ONLINE (PTY) LTD</strong></p>
              <p>Trading as: JobFit AI</p>
              <p>Registration: 2024/265021/07 — South Africa</p>
              <p>Email: <a href="mailto:legal@jobfitai.co.za" className="text-brand-600 hover:underline">legal@jobfitai.co.za</a></p>
              <p>Website: <a href="https://jobfitai.co.za" className="text-brand-600 hover:underline">jobfitai.co.za</a></p>
            </div>
          </Section>

          <div className="mt-8 text-center text-sm text-slate-400">
            <Link to="/privacy" className="text-brand-600 hover:underline">View Privacy Policy</Link>
            {' · '}
            <Link to="/" className="hover:text-brand-600">Back to Home</Link>
          </div>

        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
