import { mockJobs, delay } from '@/data/mock'
import type { JobResult, SearchSession } from '@/types'

export async function getJobs(): Promise<JobResult[]> {
  await delay()
  return mockJobs
}

export async function getJob(id: string): Promise<JobResult> {
  await delay(300)
  const job = mockJobs.find((j) => j.id === id)
  if (!job) throw new Error('Job not found')
  return job
}

export async function triggerSearch(_body: unknown): Promise<{ session_id: string }> {
  await delay(800)
  return { session_id: 'sess_mock_01' }
}

export async function getSession(_sessionId: string): Promise<SearchSession> {
  await delay(300)
  return {
    id: 'sess_mock_01',
    status: 'completed',
    jobs_fetched: 42,
    jobs_scored: 18,
    jobs_shown: 5,
    triggered_at: new Date().toISOString(),
    completed_at: new Date().toISOString(),
    error: null,
  }
}
