import type { JobResult, Application, TailoredCV, Tender, CVMeta, UserProfile, PublicUser } from '@/types'

// ─── Mock Auth User ───────────────────────────────────────────────────────────
export const mockUser: PublicUser = {
  id: 'usr_01',
  full_name: 'Bryne Chikomo',
  email: 'bryne@dev.com',
  avatar_initials: 'BC',
  status: 'active',
  role: 'user',
  created_at: '2026-11-01T08:00:00Z',
}

export const MOCK_EMAIL = 'bryne@dev.com'
export const MOCK_PASSWORD = '243546'

// ─── Mock Jobs ────────────────────────────────────────────────────────────────
export const mockJobs: JobResult[] = [
  {
    id: 'job_01',
    title: 'Senior AWS Cloud Engineer',
    company: 'FNB Technology',
    location: 'Johannesburg, Gauteng',
    city: 'Johannesburg',
    country: 'ZA',
    work_mode: 'hybrid',
    employment_type: 'full_time',
    salary_min: 65000,
    salary_max: 85000,
    salary_currency: 'ZAR',
    salary_raw: 'ZAR 65 000 – 85 000 per month',
    job_id: null,
  apply_url: 'https://za.indeed.com/viewjob?jk=abc123',
    employer_logo: null,
    posted_at: '2026-12-08T09:00:00Z',
    source: 'jsearch',
    publisher: 'Indeed',
    starred: false,
    applied: false,
    description: `We are looking for a Senior AWS Cloud Engineer

Key Responsibilities:
• Design, deploy and maintain AWS infrastructure using CloudFormation and Terraform
• Lead cloud migration projects from on-premise to AWS
• Implement security best practices and compliance controls (POPIA, PCI-DSS)
• Mentor junior engineers and conduct code reviews
• Collaborate with DevOps teams on CI/CD pipeline improvements

Requirements:
• 4+ years of hands-on AWS experience
• AWS Solutions Architect Professional or Associate certification (required)
• Strong Python and Bash scripting skills
• Experience with ECS, Lambda, RDS, S3, CloudFront, VPC
• Knowledge of Terraform or CloudFormation (IaC)
• Financial services experience preferred
• Team lead or mentoring experience advantageous`,
    fit_score: {
      fit_label: 'excellent_fit',
      fit_pct: 82,
      why_fit: [
        'You have 4 years AWS experience (they want 3+)',
        'You hold AWS Solutions Architect certification (required)',
        'You have Python experience (listed as required)',
        'You have worked in financial services (preferred industry)',
      ],
      gaps: [
        'They mention Terraform (you have CloudFormation — similar, mention it)',
        'Team lead experience preferred (you have not led a team yet)',
      ],
      recommendation: 'Apply with tailored CV — strong application',
    },
  },
  {
    id: 'job_02',
    title: 'Full Stack Developer (React + Node)',
    company: 'Opennetworks',
    location: 'Bryanston, Gauteng',
    city: 'Johannesburg',
    country: 'ZA',
    work_mode: 'hybrid',
    employment_type: 'full_time',
    salary_min: 45000,
    salary_max: 65000,
    salary_currency: 'ZAR',
    salary_raw: 'ZAR 45 000 – 65 000 per month',
    job_id: null,
  apply_url: 'https://za.simplyhired.com/job/xyz456',
    employer_logo: null,
    posted_at: '2026-12-07T14:30:00Z',
    source: 'jsearch',
    publisher: 'SimplyHired',
    starred: false,
    applied: false,
    description: `Opennetworks is looking for a Full Stack Developer to build and maintain enterprise web applications for South Africa's leading brands.

Key Responsibilities:
• Build responsive React frontends with TypeScript
• Develop RESTful APIs using Node.js and Express
• Work with PostgreSQL and MongoDB databases
• Integrate with third-party APIs and payment gateways
• Participate in agile ceremonies and sprint planning

Requirements:
• 3+ years full stack development experience
• Strong React, TypeScript, Node.js skills
• PostgreSQL or MySQL experience
• Git, CI/CD pipeline experience
• AWS or cloud deployment experience advantageous
• Tailwind CSS or similar CSS framework`,
    fit_score: {
      fit_label: 'perfect_match',
      fit_pct: 94,
      why_fit: [
        'Strong React + TypeScript match (core requirement)',
        'Node.js and Express experience aligns perfectly',
        'PostgreSQL experience matches their stack',
        'AWS deployment experience is a bonus they value',
        'Tailwind CSS experience is a direct match',
      ],
      gaps: [
        'MongoDB not in your stack (PostgreSQL is — mention it)',
      ],
      recommendation: 'Apply today — this job was written for you',
    },
  },
  {
    id: 'job_03',
    title: 'DevOps Engineer',
    company: 'Nedbank',
    location: 'Sandton, Gauteng',
    city: 'Johannesburg',
    country: 'ZA',
    work_mode: 'onsite',
    employment_type: 'full_time',
    salary_min: 55000,
    salary_max: 75000,
    salary_currency: 'ZAR',
    salary_raw: 'ZAR 55 000 – 75 000 per month',
    job_id: null,
  apply_url: 'https://za.indeed.com/viewjob?jk=def789',
    employer_logo: null,
    posted_at: '2026-12-06T11:00:00Z',
    source: 'adzuna',
    publisher: 'Adzuna',
    starred: false,
    applied: false,
    description: `Nedbank is seeking a DevOps Engineer to support our cloud infrastructure and CI/CD pipelines.

Key Responsibilities:
• Manage and improve CI/CD pipelines using Jenkins and GitHub Actions
• Maintain Kubernetes clusters on AWS EKS
• Implement infrastructure as code using Terraform
• Monitor systems using Datadog and CloudWatch
• Collaborate with development teams on deployment strategies

Requirements:
• 3+ years DevOps or SRE experience
• Kubernetes administration experience (required)
• Terraform IaC experience (required)
• AWS experience (EKS, EC2, RDS, S3)
• Jenkins or GitHub Actions CI/CD
• Linux system administration
• CISSP or AWS DevOps certification advantageous`,
    fit_score: {
      fit_label: 'strong_fit',
      fit_pct: 71,
      why_fit: [
        'AWS experience matches their infrastructure stack',
        'CI/CD pipeline experience with GitHub Actions',
        'Linux administration skills align',
        'IaC experience with CloudFormation (similar to Terraform)',
      ],
      gaps: [
        'Kubernetes required — not in your current skill set',
        'Terraform required — you have CloudFormation (mention transferability)',
        'Onsite only — confirm you are comfortable with this',
      ],
      recommendation: 'Apply with a well-tailored CV highlighting IaC and AWS depth',
    },
  },
  {
    id: 'job_04',
    title: 'Python Backend Developer',
    company: 'Network Recruitment',
    location: 'Cape Town, Western Cape',
    city: 'Cape Town',
    country: 'ZA',
    work_mode: 'remote',
    employment_type: 'full_time',
    salary_min: 40000,
    salary_max: 60000,
    salary_currency: 'ZAR',
    salary_raw: 'ZAR 40 000 – 60 000 per month',
    job_id: null,
  apply_url: 'https://jobviewtrack.com/v2/abc',
    employer_logo: null,
    posted_at: '2026-12-05T08:00:00Z',
    source: 'careerjet',
    publisher: 'CareerJet',
    starred: false,
    applied: false,
    description: `We are placing a Python Backend Developer for a fintech client based in Cape Town (fully remote).

Key Responsibilities:
• Build and maintain FastAPI microservices
• Design and optimise PostgreSQL schemas
• Integrate with payment APIs (Stripe, PayFast)
• Write unit and integration tests (pytest)
• Deploy to AWS Lambda using SAM or Serverless Framework

Requirements:
• 2+ years Python development experience
• FastAPI or Django REST Framework
• PostgreSQL database design
• AWS Lambda and serverless architecture
• Docker containerisation
• Payment gateway integration experience advantageous`,
    fit_score: {
      fit_label: 'excellent_fit',
      fit_pct: 88,
      why_fit: [
        'Python + FastAPI is your primary backend stack',
        'PostgreSQL experience is a direct match',
        'AWS Lambda + SAM deployment experience matches exactly',
        'Remote role suits your work preference',
      ],
      gaps: [
        'Payment gateway integration not in your portfolio yet',
        'pytest testing experience — mention any testing you have done',
      ],
      recommendation: 'Apply with tailored CV — very strong application',
    },
  },
  {
    id: 'job_05',
    title: 'Junior Cloud Engineer',
    company: 'Upspire Talent',
    location: 'Johannesburg, Gauteng',
    city: 'Johannesburg',
    country: 'ZA',
    work_mode: 'hybrid',
    employment_type: 'full_time',
    salary_min: 25000,
    salary_max: 35000,
    salary_currency: 'ZAR',
    salary_raw: 'ZAR 25 000 – 35 000 per month',
    job_id: null,
  apply_url: 'https://www.adzuna.co.za/land/ad/5920820371',
    employer_logo: null,
    posted_at: '2026-12-09T07:00:00Z',
    source: 'adzuna',
    publisher: 'Adzuna',
    starred: false,
    applied: false,
    description: `Entry-level cloud engineering role for a candidate looking to grow in AWS infrastructure.

Requirements:
• 1+ years cloud or IT experience
• Basic AWS knowledge (EC2, S3, IAM)
• Scripting in Python or Bash
• Willingness to study towards AWS certification
• CompTIA Cloud+ or AWS Cloud Practitioner advantageous`,
    fit_score: {
      fit_label: 'good_fit',
      fit_pct: 55,
      why_fit: [
        'AWS knowledge exceeds their requirements',
        'Python scripting is a strong match',
        'You already hold AWS certification (they only want it as advantageous)',
      ],
      gaps: [
        'Role is junior — you are overqualified, which may concern them',
        'Salary is significantly below your minimum',
      ],
      recommendation: 'Apply only if the role excites you — you are overqualified',
    },
  },
]

// ─── Mock Applications ────────────────────────────────────────────────────────
export const mockApplications: Application[] = [
  {
    id: 'app_01',
    job_title: 'Senior AWS Cloud Engineer',
    company: 'FNB Technology',
    job_id: null,
  apply_url: 'https://za.indeed.com/viewjob?jk=abc123',
    status: 'interview',
    applied_date: '2026-12-05T10:00:00Z',
    follow_up_date: '2026-12-12T09:00:00Z',
    tailored_cv_id: 'tcv_01',
    notes: 'Had a great first call with the recruiter. Technical interview scheduled for next week.',
    outcome: null,
    salary_offered: null,
    created_at: '2026-12-05T10:00:00Z',
    updated_at: '2026-12-08T14:00:00Z',
  },
  {
    id: 'app_02',
    job_title: 'Full Stack Developer',
    company: 'Opennetworks',
    job_id: null,
  apply_url: 'https://za.simplyhired.com/job/xyz456',
    status: 'applied',
    applied_date: '2026-12-07T09:00:00Z',
    follow_up_date: '2026-12-14T09:00:00Z',
    tailored_cv_id: null,
    notes: 'Applied via their website. Waiting to hear back.',
    outcome: null,
    salary_offered: null,
    created_at: '2026-12-07T09:00:00Z',
    updated_at: '2026-12-07T09:00:00Z',
  },
  {
    id: 'app_03',
    job_title: 'Python Developer',
    company: 'TechCorp SA',
    job_id: null,
  apply_url: null,
    status: 'rejected',
    applied_date: '2026-11-20T08:00:00Z',
    follow_up_date: null,
    tailored_cv_id: null,
    notes: 'Rejected after first round. They wanted more Kubernetes experience.',
    outcome: 'rejected_after_screening',
    salary_offered: null,
    created_at: '2026-11-20T08:00:00Z',
    updated_at: '2026-11-28T11:00:00Z',
  },
  {
    id: 'app_04',
    job_title: 'Cloud Solutions Architect',
    company: 'Standard Bank',
    job_id: null,
  apply_url: 'https://standardbank.co.za/careers',
    status: 'offer',
    applied_date: '2026-11-15T08:00:00Z',
    follow_up_date: null,
    tailored_cv_id: 'tcv_02',
    notes: 'Received offer! Negotiating salary. They offered R72k, I want R80k.',
    outcome: null,
    salary_offered: 72000,
    created_at: '2026-11-15T08:00:00Z',
    updated_at: '2026-12-08T16:00:00Z',
  },
]

// ─── Mock Tailored CVs ────────────────────────────────────────────────────────
export const mockTailoredCVs: TailoredCV[] = [
  {
    id: 'tcv_01',
    job_title: 'Senior AWS Cloud Engineer',
    company: 'FNB Technology',
    cv_content: `BRYNE T. CHIKOMO
AI Engineer | Full-Stack Software Engineer | Cloud & Data
kimocks12@gmail.com | +27 61 658 3827 | Pretoria, South Africa

PROFESSIONAL SUMMARY
AI-focused Full-Stack Software Engineer with 4+ years of experience designing and operating cloud-native platforms and applied Generative AI solutions. AWS Certified Solutions Architect with deep expertise in CloudFormation, Lambda, ECS Fargate and RDS. Proven track record delivering production infrastructure for financial services platforms processing 100,000+ monthly transactions.

EXPERIENCE
Senior Full-Stack Software Engineer & DevOps — Planet42 (Apr 2026–Present)
• Architect and develop CORE, an enterprise loan management platform on AWS ECS Fargate, RDS PostgreSQL, S3 and Terraform IaC
• Led migration of 26,000+ contracts and 670,000+ payment records
• Built production AI assistant using Google Gemini and RAG techniques
• Implement POPIA-aware data handling and PII sanitisation across financial workflows

Software Engineer — FuseBox Online (Jul 2025–Mar 2026)
• Built Next.js payment platform on AWS Lambda, API Gateway, DynamoDB and S3
• Developed AI-powered financial intelligence using Amazon Bedrock

CERTIFICATIONS
AWS Certified Solutions Architect — Associate
AWS Certified Developer — Associate
AWS Certified Machine Learning Engineer — Associate
AWS Certified Generative AI Developer — Professional
AWS Certified Data Engineer — Associate

SKILLS
AWS (Lambda, ECS Fargate, RDS, S3, IAM, CloudFormation, Terraform, Bedrock)
Python, FastAPI, Django, Node.js, React, TypeScript, PostgreSQL, Docker, CI/CD`,
    gaps_identified: [
      'Terraform mentioned as primary IaC — you have both CloudFormation and Terraform',
      'Team lead experience preferred — highlight Planet42 architecture ownership',
    ],
    keywords_added: ['cloud migration', 'POPIA compliance', 'financial services', 'IaC', 'ECS Fargate'],
    model_used: 'claude-3-5-haiku',
    created_at: '2026-12-05T10:30:00Z',
  },
  {
    id: 'tcv_02',
    job_title: 'Cloud Solutions Architect',
    company: 'Standard Bank',
    cv_content: `BRYNE T. CHIKOMO
Cloud Solutions Architect | AWS Certified
kimocks12@gmail.com | +27 61 658 3827 | Pretoria, South Africa

PROFESSIONAL SUMMARY
Strategic Cloud Solutions Architect with 4+ years designing enterprise-grade AWS architectures for financial institutions. Specialises in secure, scalable cloud solutions with deep expertise in multi-service AWS environments, cost optimisation, regulatory compliance and applied AI integration using Amazon Bedrock.`,
    gaps_identified: ['Multi-cloud experience (Azure/GCP) not present — focus on AWS depth'],
    keywords_added: ['solutions architecture', 'enterprise cloud', 'cost optimisation', 'Amazon Bedrock'],
    model_used: 'claude-3-5-haiku',
    created_at: '2026-11-15T09:00:00Z',
  },
]

// ─── Mock Tenders ─────────────────────────────────────────────────────────────
export const mockTenders: Tender[] = [
  {
    id: 'ten_01',
    title: 'Cloud Infrastructure Modernisation — SITA',
    issuing_body: 'State Information Technology Agency (SITA)',
    reference_number: 'SITA/RFP/2026/047',
    value_estimate: 'R 2 500 000 – R 5 000 000',
    deadline: '2027-01-15T17:00:00Z',
    job_id: null,
  apply_url: 'https://www.sita.co.za/tenders',
    fit_label: 'excellent_fit',
    fit_pct: 79,
    why_fit: [
      'AWS cloud infrastructure experience matches core requirement',
      'Python development capability aligns with automation requirements',
      'Previous government/public sector adjacent work',
      'AWS certifications meet mandatory qualification criteria',
    ],
    disqualifiers: [],
    recommendation: 'bid',
    response_draft: `TECHNICAL PROPOSAL — SITA Cloud Infrastructure Modernisation

1. EXECUTIVE SUMMARY
Adequate Strategies proposes a phased cloud modernisation approach leveraging AWS services to deliver a secure, scalable, and cost-effective infrastructure solution for SITA...

2. TECHNICAL APPROACH
Phase 1: Assessment & Architecture Design (Weeks 1–4)
• Current state infrastructure audit
• AWS Well-Architected Framework review
• Target architecture design with security controls

Phase 2: Migration Execution (Weeks 5–16)
• Lift-and-shift of non-critical workloads
• Re-platforming of core systems to managed AWS services
• Implementation of POPIA-compliant data controls`,
    scored_at: '2026-12-08T10:00:00Z',
  },
  {
    id: 'ten_02',
    title: 'Software Development Services — City of Johannesburg',
    issuing_body: 'City of Johannesburg Metropolitan Municipality',
    reference_number: 'COJ/ICT/2026/112',
    value_estimate: 'R 800 000 – R 1 500 000',
    deadline: '2026-12-31T17:00:00Z',
    job_id: null,
  apply_url: 'https://www.joburg.org.za/tenders',
    fit_label: 'strong_fit',
    fit_pct: 68,
    why_fit: [
      'Full stack development capability (React + Node/Python)',
      'PostgreSQL database experience matches their stack',
      'Previous web application delivery experience',
    ],
    disqualifiers: [
      'BBBEE Level 2 or higher required — confirm current rating',
    ],
    recommendation: 'bid_with_partner',
    response_draft: null,
    scored_at: '2026-12-07T14:00:00Z',
  },
  {
    id: 'ten_03',
    title: 'Cybersecurity Audit & Penetration Testing — ABSA',
    issuing_body: 'ABSA Group Limited',
    reference_number: 'ABSA/SEC/2026/089',
    value_estimate: 'R 500 000 – R 1 200 000',
    deadline: '2026-12-20T17:00:00Z',
    job_id: null,
  apply_url: null,
    fit_label: 'good_fit',
    fit_pct: 42,
    why_fit: [
      'Cloud security experience (AWS IAM, security groups)',
      'Understanding of financial services compliance requirements',
    ],
    disqualifiers: [
      'CREST or OSCP certification required — not currently held',
      'Minimum 5 years dedicated cybersecurity experience required',
    ],
    recommendation: 'do_not_bid',
    response_draft: null,
    scored_at: '2026-12-06T09:00:00Z',
  },
]

// ─── Mock CV ──────────────────────────────────────────────────────────────────
export const mockCV: CVMeta = {
  id: 'cv_01',
  file_name: 'Bryne_T_Chikomo_CV.pdf',
  file_size_bytes: 312400,
  file_url: '/Bryne_T_Chikomo_CV.pdf',
  cv_content: `# BRYNE T. CHIKOMO

**AI ENGINEER | FULL-STACK SOFTWARE ENGINEER | CLOUD & DATA**

Pretoria, South Africa | kimocks12@gmail.com | GitHub: github.com/kimocks-netizen | LinkedIn: linkedin.com/in/brynetinashechikomo

## PROFESSIONAL PROFILE

AI-focused Full-Stack Software Engineer with 4+ years of experience designing, building and operating production software, cloud-native platforms and applied Generative AI solutions. Hands-on experience developing LLM-powered assistants, Retrieval-Augmented Generation (RAG) use cases, AI knowledge retrieval, natural-language data querying and predictive financial analytics using Google Gemini and Amazon Bedrock.

## CORE TECHNICAL SKILLS

- **AI / Generative AI:** LLMs, RAG, AI assistants, prompt engineering, predictive analytics, Google Gemini, Amazon Bedrock.
- **Python & Backend:** Python, Django, Django REST Framework, FastAPI, Node.js, Express.js, REST APIs, Celery, Redis.
- **Data & Databases:** SQL, PostgreSQL, MySQL, DynamoDB, Supabase, Elasticsearch, data modelling, query optimisation.
- **AWS & Cloud:** AWS Lambda, API Gateway, ECS Fargate, ECR, S3, RDS, DynamoDB, IAM, Amazon Bedrock, CloudWatch, Terraform.
- **MLOps / DevOps:** Docker, CI/CD, Infrastructure as Code, production monitoring, Git, GitLab, Bitbucket, Bamboo.
- **Application & Security:** Next.js, React, Angular, Spring Boot, WebSockets, JWT, RBAC, OWASP Top 10, PCI-DSS, POPIA.

## PROFESSIONAL EXPERIENCE

### Senior Full-Stack Software Engineer & DevOps | Planet42
**Apr 2026 – Present | Hybrid | Rosebank, Johannesburg**

- Architect and develop CORE, an enterprise loan management and collections platform replacing Snowflake and Swordfish.
- Build and operate AWS infrastructure using ECS Fargate, RDS PostgreSQL, ECR, S3, IAM, SES, CloudWatch, Terraform IaC.
- Led migration of 26,000+ contracts and 670,000+ payment records.
- Develop a production AI assistant using Google Gemini and RAG techniques for business knowledge retrieval.
- Enable natural-language querying over financial and operational data with PII sanitisation and POPIA-aware handling.

### Software Engineer | FuseBox Online
**Jul 2025 – Mar 2026 | Hybrid | Sandton, South Africa**

- Built a Next.js payment platform on AWS Lambda, API Gateway, DynamoDB, S3 processing 100,000+ monthly transactions.
- Developed AI-powered financial intelligence using Amazon Bedrock for natural-language earnings queries.
- Integrated Stripe, North.com, SEON and Fraud Deflect for payment processing and fraud detection.

### Full-Stack Software Developer | RapiDev
**Dec 2023 – Jun 2025 | Remote | Cape Town, South Africa**

- Built REST APIs using Node.js and Express, integrating PostgreSQL with React and Angular frontends.
- Implemented Elasticsearch search across 1M+ transaction records.

### Information Systems Officer | United Nations (UNECE)
**Apr 2023 – Oct 2023 | On-site | Geneva, Switzerland**

- Contributed to the UN e-TIR system used across 70+ countries using Java, Spring Boot, React and PostgreSQL.

## EDUCATION

- **MSc Computer Science** | University of Johannesburg | 2026 – Present
- **BSc Honours in Computing** | UNISA | 2024 – 2025
- **BSc Computer Science & Informatics** | University of Johannesburg | 2019 – 2022

## CERTIFICATIONS

- AWS Certified Solutions Architect – Associate
- AWS Certified Developer – Associate
- AWS Certified Machine Learning Engineer – Associate
- AWS Certified Generative AI Developer – Professional
- AWS Certified Data Engineer – Associate

## LANGUAGES

- English (Fluent), French (Beginner)
`,
  status: 'active',
  kb_sync_status: 'synced',
  kb_synced_at: '2026-12-01T08:00:00Z',
  created_at: '2026-12-01T07:45:00Z',
}

// ─── Mock Profile ─────────────────────────────────────────────────────────────
export const mockProfile: UserProfile = {
  id: 'usr_01',
  full_name: 'Bryne Chikomo',
  email: 'bryne@dev.com',
  location: 'Pretoria, South Africa',
  github_url: 'https://github.com/kimocks-netizen',
  linkedin_url: 'https://linkedin.com/in/brynetinashechikomo',
  portfolio_url: null,
  job_source_preference: 'jsearch',
  cv_header_style: 'image',
  job_titles: ['AI Engineer', 'Full-Stack Software Engineer', 'Cloud Engineer', 'Senior Software Engineer'],
  skills: [
    'Python', 'FastAPI', 'Django', 'Django REST Framework', 'Node.js', 'Express.js',
    'React', 'Next.js', 'TypeScript', 'SQL', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Supabase',
    'AWS Lambda', 'API Gateway', 'ECS Fargate', 'S3', 'RDS', 'IAM', 'CloudFormation', 'Terraform',
    'Amazon Bedrock', 'Google Gemini', 'RAG', 'LLMs', 'Prompt Engineering',
    'Docker', 'CI/CD', 'Celery', 'Redis', 'Elasticsearch', 'CloudWatch',
  ],
  certifications: [
    'AWS Certified Solutions Architect — Associate',
    'AWS Certified Developer — Associate',
    'AWS Certified Machine Learning Engineer — Associate',
    'AWS Certified Generative AI Developer — Professional',
    'AWS Certified Data Engineer — Associate',
  ],
  years_experience: 4,
  seniority_level: 'senior',
  preferred_locations: ['Johannesburg', 'Pretoria', 'Remote'],
  work_modes: ['hybrid', 'remote'],
  min_salary_zar: 65000,
  min_salary_usd: null,
  avoid_keywords: ['call centre', 'sales', 'cold calling', 'hardware support'],
  summary: 'AI-focused Full-Stack Software Engineer with 4+ years of experience designing, building and operating production software, cloud-native platforms and applied Generative AI solutions. Hands-on experience with LLM-powered assistants, RAG, Amazon Bedrock and Google Gemini. Strong Python, SQL and AWS engineering background spanning API development, asynchronous data processing, distributed systems, containerised workloads, CI/CD and production observability.',
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function delay(ms = 600): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
