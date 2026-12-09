import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { mockCV, delay } from '@/data/mock'
import type { CVMeta } from '@/types'
import { toast } from 'sonner'

let _cv: CVMeta | null = { ...mockCV }

const cvKeys = { all: ['cv'] as const }

export function useCV() {
  return useQuery({
    queryKey: cvKeys.all,
    queryFn: async (): Promise<CVMeta | null> => { await delay(); return _cv },
  })
}

export function useUploadCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (file: File): Promise<CVMeta> => {
      await delay(1200)
      _cv = {
        id: `cv_${Date.now()}`,
        file_name: file.name,
        file_size_bytes: file.size,
        status: 'active',
        kb_sync_status: 'pending',
        kb_synced_at: null,
        created_at: new Date().toISOString(),
      }
      return _cv
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV uploaded successfully') },
    onError: () => toast.error('Upload failed — please try again'),
  })
}

export function useDeleteCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async () => { await delay(500); _cv = null },
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV deleted') },
  })
}

export function useSyncCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      await delay(1500)
      if (_cv) _cv = { ..._cv, kb_sync_status: 'synced', kb_synced_at: new Date().toISOString() }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV synced to AI knowledge base') },
  })
}

export function useUpdateCVContent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (content: string): Promise<void> => {
      await delay(600)
      if (_cv) _cv = { ..._cv, cv_content: content, kb_sync_status: 'pending' }
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: cvKeys.all }); toast.success('CV saved — re-sync to update AI') },
    onError: () => toast.error('Failed to save CV'),
  })
}
