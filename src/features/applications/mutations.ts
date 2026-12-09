import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createApplication, updateApplication, deleteApplication } from './api'
import { appKeys } from './queries'
import type { Application } from '@/types'

export const useCreateApplication = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Application>) => createApplication(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: appKeys.all }),
  })
}

export const useUpdateApplication = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Application> }) => updateApplication(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: appKeys.all }),
  })
}

export const useDeleteApplication = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteApplication(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: appKeys.all }),
  })
}
