import { mockTailoredCVs, delay } from '@/data/mock'
import type { TailoredCV } from '@/types'

let _cvs = [...mockTailoredCVs]

export async function getTailoredCVs(): Promise<TailoredCV[]> {
  await delay()
  return _cvs
}

export async function getTailoredCV(id: string): Promise<TailoredCV> {
  await delay(300)
  const cv = _cvs.find((c) => c.id === id)
  if (!cv) throw new Error('Tailored CV not found')
  return cv
}

export async function tailorCV(data: { job_description: string; job_title?: string; company?: string }): Promise<TailoredCV> {
  await delay(2000) // simulate AI processing
  const result: TailoredCV = {
    id: `tcv_${Date.now()}`,
    job_title: data.job_title ?? null,
    company: data.company ?? null,
    cv_content: `BRYNE T. CHIKOMO
AI Engineer | Full-Stack Software Engineer | Cloud & Data
kimocks12@gmail.com | +27 61 658 3827 | Pretoria, South Africa

PROFESSIONAL SUMMARY
[AI-tailored summary based on: "${data.job_description.slice(0, 80)}..."]

AI-focused Full-Stack Software Engineer with 4+ years delivering production cloud-native platforms and applied Generative AI solutions. Proven expertise in Python, React, AWS and Amazon Bedrock, directly aligned with the requirements of this role.

EXPERIENCE
Senior Full-Stack Software Engineer & DevOps — Planet42 (Apr 2026–Present)
• Architect and develop enterprise loan management platform on AWS ECS Fargate, RDS PostgreSQL and Terraform
• Built production AI assistant using Google Gemini and RAG techniques
• Led migration of 26,000+ contracts and 670,000+ payment records

Software Engineer — FuseBox Online (Jul 2025–Mar 2026)
• Built Next.js payment platform on AWS Lambda, API Gateway, DynamoDB and S3
• Developed AI-powered financial intelligence using Amazon Bedrock

SKILLS
AWS (Lambda, ECS Fargate, RDS, S3, IAM, CloudFormation, Terraform, Bedrock)
Python, FastAPI, Django, TypeScript, React, Node.js
PostgreSQL, DynamoDB, Docker, CI/CD, Celery, Redis`,
    gaps_identified: [
      'Kubernetes experience not present — mention container orchestration knowledge',
      'Terraform not in stack — highlight CloudFormation as equivalent IaC tool',
    ],
    keywords_added: ['cloud-native', 'scalable architecture', 'CI/CD', 'infrastructure as code'],
    model_used: 'claude-3-5-haiku',
    created_at: new Date().toISOString(),
  }
  _cvs = [result, ..._cvs]
  return result
}

export async function deleteTailoredCV(id: string): Promise<void> {
  await delay(400)
  _cvs = _cvs.filter((c) => c.id !== id)
}
