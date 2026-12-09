import { mockApplications, delay } from '@/data/mock'
import type { Application } from '@/types'

let _apps = [...mockApplications]

export async function getApplications(): Promise<Application[]> {
  await delay()
  return _apps
}

export async function getApplication(id: string): Promise<Application> {
  await delay(300)
  const app = _apps.find((a) => a.id === id)
  if (!app) throw new Error('Application not found')
  return app
}

export async function createApplication(data: Partial<Application>): Promise<Application> {
  await delay(500)
  const newApp: Application = {
    id: `app_${Date.now()}`,
    job_title: data.job_title ?? '',
    company: data.company ?? '',
    apply_url: data.apply_url ?? null,
    status: data.status ?? 'applied',
    applied_date: data.applied_date ?? new Date().toISOString(),
    follow_up_date: data.follow_up_date ?? null,
    tailored_cv_id: null,
    notes: data.notes ?? null,
    outcome: null,
    salary_offered: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  _apps = [newApp, ..._apps]
  return newApp
}

export async function updateApplication(id: string, data: Partial<Application>): Promise<Application> {
  await delay(400)
  _apps = _apps.map((a) => a.id === id ? { ...a, ...data, updated_at: new Date().toISOString() } : a)
  return _apps.find((a) => a.id === id)!
}

export async function deleteApplication(id: string): Promise<void> {
  await delay(400)
  _apps = _apps.filter((a) => a.id !== id)
}
