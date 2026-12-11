import { api } from '@/lib/api-client'
import type { TailoredCV } from '@/types'

interface ListResponse { data: TailoredCV[]; total: number; offset: number }

export const getTailoredCVs = (): Promise<TailoredCV[]> =>
  api.get<ListResponse>('/tailored-cvs').then(r => r.data)

export const getTailoredCV = (id: string): Promise<TailoredCV> =>
  api.get(`/tailored-cvs/${id}`)

export const tailorCV = (data: {
  job_description: string
  job_title?: string
  company?: string
  job_id?: string
  notes?: string
}): Promise<TailoredCV> =>
  api.post('/tailor', data)

export const deleteTailoredCV = (id: string): Promise<void> =>
  api.delete(`/tailored-cvs/${id}`)

export const updateTailoredCV = (id: string, data: { cv_content?: string; job_title?: string; company?: string }): Promise<TailoredCV> =>
  api.patch(`/tailored-cvs/${id}`, data)
