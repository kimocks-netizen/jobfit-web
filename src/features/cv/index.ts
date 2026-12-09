import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api-client'
import type { CVMeta } from '@/types'
import { toast } from 'sonner'

const cvKeys = { all: ['cv'] as const }

export function useCV() {
  return useQuery({
    queryKey: cvKeys.all,
    queryFn: (): Promise<CVMeta> => api.get('/cv/me'),
    retry: (count, err: Error) => err.message.includes('404') ? false : count < 2,
  })
}

export function useUploadCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => {
      const form = new FormData()
      form.append('file', file)
      return api.upload<CVMeta>('/cv/upload', form)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV uploaded') },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useDeleteCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (): Promise<void> => api.delete('/cv/me'),
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV deleted') },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useSyncCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (): Promise<void> => api.post('/cv/sync'),
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV sync triggered') },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useUpdateCVContent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (content: string): Promise<CVMeta> =>
      api.patch('/cv/me', { cv_content: content, kb_sync_status: 'pending' }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV saved — re-sync to update AI') },
    onError: (err: Error) => toast.error(err.message),
  })
}
