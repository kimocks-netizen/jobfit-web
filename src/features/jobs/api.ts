import { api } from '@/lib/api-client'
import type { JobResult, SearchSession } from '@/types'

interface JobsResponse { data: JobResult[]; total: number; offset: number }
interface SessionResponse extends SearchSession {}

export const getJobs = (params?: { fit_threshold?: number; work_mode?: string }): Promise<JobResult[]> => {
  const qs = new URLSearchParams()
  if (params?.fit_threshold) qs.set('fit_threshold', String(params.fit_threshold))
  if (params?.work_mode) qs.set('work_mode', params.work_mode)
  const query = qs.toString() ? `?${qs}` : ''
  return api.get<JobsResponse>(`/jobs${query}`).then(r => r.data)
}

export const getJob = (id: string): Promise<JobResult> =>
  api.get(`/jobs/${id}`)

export const starJob = (id: string): Promise<{ starred: boolean }> =>
  api.patch(`/jobs/${id}/star`)

export const triggerSearch = (body: {
  query: string
  location?: string
  work_mode?: string
  fit_threshold?: number
  job_source?: string
}): Promise<{ session_id: string; message: string }> =>
  api.post('/jobs/search', body)

export const getSession = (sessionId: string): Promise<SessionResponse> =>
  api.get(`/jobs/session/${sessionId}`)
