export interface PublicUser {
  id: string
  full_name: string
  email: string
  avatar_initials: string
  status: 'active' | 'suspended'
  role: 'user' | 'admin'
  created_at: string
}

export type FitLabel = 'perfect_match' | 'excellent_fit' | 'strong_fit' | 'good_fit' | 'stretch_role'
export type AppStatus = 'applied' | 'interview' | 'offer' | 'rejected' | 'withdrawn'
export type WorkMode = 'onsite' | 'remote' | 'hybrid'
export type TimeFilter = 'today' | 'last_3_days' | 'last_week' | 'last_2_weeks' | 'last_month'

export interface FitScore {
  fit_label: FitLabel
  fit_pct: number
  why_fit: string[]
  gaps: string[]
  recommendation: string
}

export interface JobResult {
  id: string
  title: string
  company: string
  location: string
  city: string
  country: string
  work_mode: WorkMode
  employment_type: string
  salary_min: number | null
  salary_max: number | null
  salary_currency: string
  salary_raw: string | null
  apply_url: string
  employer_logo: string | null
  posted_at: string
  source: string
  publisher: string
  description: string
  starred: boolean
  applied: boolean
  fit_score: FitScore | null
}

export interface Application {
  id: string
  job_id: string | null
  job_title: string
  company: string
  apply_url: string | null
  status: AppStatus
  applied_date: string
  follow_up_date: string | null
  tailored_cv_id: string | null
  notes: string | null
  outcome: string | null
  salary_offered: number | null
  created_at: string
  updated_at: string
}

export interface TailoredCV {
  id: string
  job_title: string | null
  company: string | null
  cv_content: string
  gaps_identified: string[]
  keywords_added: string[]
  model_used: string
  created_at: string
  apply_url?: string | null
}

export interface Tender {
  id: string
  title: string
  issuing_body: string
  reference_number: string | null
  value_estimate: string | null
  deadline: string | null
  apply_url: string | null
  fit_label: FitLabel | null
  fit_pct: number | null
  why_fit: string[]
  disqualifiers: string[]
  recommendation: 'bid' | 'bid_with_partner' | 'do_not_bid' | null
  response_draft: string | null
  scored_at: string | null
}

export interface SearchSession {
  id: string
  status: 'running' | 'completed' | 'failed'
  jobs_fetched: number
  jobs_scored: number
  jobs_shown: number
  triggered_at: string
  completed_at: string | null
  error: string | null
}

export interface CVMeta {
  id: string
  file_name: string
  file_size_bytes: number
  file_url?: string
  cv_content?: string
  status: 'active' | 'archived'
  kb_sync_status: 'pending' | 'synced' | 'failed'
  kb_synced_at: string | null
  created_at: string
}

export type JobSource = 'auto' | 'jsearch' | 'adzuna' | 'careerjet'

export type CVHeaderStyle = 'blue' | 'image'

export interface UserProfile {
  id: string
  full_name: string
  email: string
  location: string | null
  github_url: string | null
  linkedin_url: string | null
  portfolio_url: string | null
  job_titles: string[]
  skills: string[]
  certifications: string[]
  years_experience: number | null
  seniority_level: 'junior' | 'mid' | 'senior' | 'lead' | null
  preferred_locations: string[]
  work_modes: WorkMode[]
  min_salary_zar: number | null
  min_salary_usd: number | null
  avoid_keywords: string[]
  summary: string | null
  job_source_preference: JobSource
  cv_header_style: CVHeaderStyle
}

export interface AuthResponse {
  user: PublicUser
  access_token: string
  refresh_token: string
}
