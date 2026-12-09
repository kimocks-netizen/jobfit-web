import { api } from '@/lib/api-client'
import type { Application } from '@/types'

interface ListResponse { data: Application[]; total: number; offset: number }

export const getApplications = (): Promise<Application[]> =>
  api.get<ListResponse>('/applications').then(r => r.data)

export const getApplication = (id: string): Promise<Application> =>
  api.get(`/applications/${id}`)

export const createApplication = (data: Partial<Application>): Promise<Application> =>
  api.post('/applications', data)

export const updateApplication = (id: string, data: Partial<Application>): Promise<Application> =>
  api.patch(`/applications/${id}`, data)

export const deleteApplication = (id: string): Promise<void> =>
  api.delete(`/applications/${id}`)
