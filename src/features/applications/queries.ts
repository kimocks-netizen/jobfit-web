import { useQuery } from '@tanstack/react-query'
import { getApplications, getApplication } from './api'

export const appKeys = {
  all: ['applications'] as const,
  list: () => [...appKeys.all, 'list'] as const,
  detail: (id: string) => [...appKeys.all, 'detail', id] as const,
}

export const useApplications = () =>
  useQuery({ queryKey: appKeys.list(), queryFn: getApplications })

export const useApplication = (id: string) =>
  useQuery({ queryKey: appKeys.detail(id), queryFn: () => getApplication(id), enabled: !!id })
