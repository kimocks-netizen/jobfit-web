import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { ShieldCheck, Database, Lock, Mail, Eye, Trash2 } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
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

function PrivacyPage() {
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
              <ShieldCheck size={30} className="text-brand-600" />
            </motion.div>
            <h1 className="text-4xl font-extrabold tracking-tight text-ink dark:text-slate-100">Privacy Policy</h1>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Last updated: {LAST_UPDATED}</p>
          </div>

          {/* Intro */}
          <div className="mb-10 rounded-2xl border border-brand-100 bg-brand-50 px-6 py-5 dark:border-brand-900/40 dark:bg-brand-900/20">
            <p className="text-sm leading-7 text-brand-800 dark:text-brand-300">
              JobFit AI is operated by <strong>KIMOCKS AT ONLINE (PTY) LTD</strong> (Reg: 2024/265021/07), registered in South Africa.
              This policy explains how we collect, use and protect your personal information when you use JobFit AI.
            </p>
          </div>

          <Section title="1. Information We Collect" icon={Database}>
            <p>We collect information you provide directly when using JobFit AI:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Account information — full name, email address, password (hashed, never stored in plain text)</li>
              <li>CV content — the text of your CV that you upload or edit within the platform</li>
              <li>Job preferences — skills, experience, seniority, salary expectations, preferred locations</li>
              <li>Application records — jobs you track, statuses, notes, follow-up dates</li>
              <li>Usage data — search queries, sessions, tailored CVs generated</li>
            </ul>
            <p>We do <strong>not</strong> collect payment information — JobFit AI is currently free to use.</p>
          </Section>

          <Section title="2. How We Use Your Information" icon={Eye}>
            <p>Your data is used solely to provide and improve the JobFit AI service:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Matching you to relevant job listings using AI fit scoring</li>
              <li>Tailoring your CV to specific job descriptions via Amazon Bedrock (Claude)</li>
              <li>Storing your application history and follow-up reminders</li>
              <li>Improving search relevance and AI model prompts</li>
            </ul>
            <p>We do <strong>not</strong> sell, rent or share your personal data with third parties for marketing purposes.</p>
          </Section>

          <Section title="3. AI Processing" icon={ShieldCheck}>
            <p>
              JobFit AI uses <strong>Amazon Bedrock (Claude)</strong> to score job fit and tailor CVs.
              Your CV content and job descriptions are sent to Amazon Bedrock in <strong>us-east-1</strong> for processing.
              Amazon does not use your data to train foundation models. See{' '}
              <a href="https://aws.amazon.com/bedrock/faqs/" target="_blank" rel="noopener noreferrer" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">
                AWS Bedrock FAQ
              </a>.
            </p>
            <p>
              Job listings are sourced from <strong>JSearch (RapidAPI)</strong> and <strong>Adzuna</strong>.
              Your search queries are sent to these APIs. No personal profile data is shared with job APIs.
            </p>
          </Section>

          <Section title="4. Data Storage & Security" icon={Lock}>
            <p>Your data is stored in:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li><strong>Supabase (PostgreSQL)</strong> — account, profile, applications, CV metadata</li>
              <li><strong>Amazon S3 (us-east-1)</strong> — CV PDF files, accessible only via time-limited signed URLs</li>
              <li><strong>AWS SSM Parameter Store (af-south-1)</strong> — API keys and secrets, encrypted at rest</li>
            </ul>
            <p>All data is transmitted over HTTPS/TLS. Passwords are hashed with bcrypt. Access tokens expire after 60 minutes.</p>
          </Section>

          <Section title="5. Data Retention">
            <p>
              Job search results are automatically deleted after <strong>7 days</strong> — they are temporary by design.
              Your account, CV, profile and application history are retained until you delete your account.
            </p>
          </Section>

          <Section title="6. Your Rights" icon={Trash2}>
            <p>Under POPIA (South Africa) and applicable data protection law, you have the right to:</p>
            <ul className="ml-4 space-y-1.5 list-disc">
              <li>Access the personal data we hold about you</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your account and all associated data</li>
              <li>Object to processing of your data</li>
            </ul>
            <p>
              To exercise any of these rights, email us at{' '}
              <a href="mailto:privacy@jobfitai.co.za" className="text-brand-600 underline underline-offset-2 hover:text-brand-700">
                privacy@jobfitai.co.za
              </a>.
            </p>
          </Section>

          <Section title="7. Contact" icon={Mail}>
            <div className="rounded-xl border border-slate-100 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
              <p><strong>KIMOCKS AT ONLINE (PTY) LTD</strong></p>
              <p>Trading as: JobFit AI</p>
              <p>Registration: 2024/265021/07 — South Africa</p>
              <p>Email: <a href="mailto:privacy@jobfitai.co.za" className="text-brand-600 hover:underline">privacy@jobfitai.co.za</a></p>
              <p>Website: <a href="https://jobfitai.co.za" className="text-brand-600 hover:underline">jobfitai.co.za</a></p>
            </div>
          </Section>

          <div className="mt-8 text-center text-sm text-slate-400">
            <Link to="/terms" className="text-brand-600 hover:underline">View Terms of Service</Link>
            {' · '}
            <Link to="/" className="hover:text-brand-600">Back to Home</Link>
          </div>

        </motion.div>
      </main>
      <Footer />
    </div>
  )
}
