import { useQuery } from '@tanstack/react-query'
import { getJobs, getJob, getSession } from './api'

export const jobKeys = {
  all: ['jobs'] as const,
  list: () => [...jobKeys.all, 'list'] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
  session: (id: string) => [...jobKeys.all, 'session', id] as const,
}

export const useJobs = (params?: { fit_threshold?: number; work_mode?: string }) =>
  useQuery({ queryKey: [...jobKeys.list(), params], queryFn: () => getJobs(params) })

export const useJob = (id: string) =>
  useQuery({ queryKey: jobKeys.detail(id), queryFn: () => getJob(id), enabled: !!id })

export const useSearchSession = (sessionId: string | null) =>
  useQuery({
    queryKey: jobKeys.session(sessionId!),
    queryFn: () => getSession(sessionId!),
    enabled: !!sessionId,
    refetchInterval: (query) =>
      query.state.data?.status === 'running' ? 2000 : false,
  })
