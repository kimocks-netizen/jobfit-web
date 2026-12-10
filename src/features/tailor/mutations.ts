import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTailoredCVs, tailorCV, deleteTailoredCV, updateTailoredCV } from './api'
import { toast } from 'sonner'

const tailorKeys = {
  all: ['tailored-cvs'] as const,
}

export function useTailoredCVs() {
  return useQuery({ queryKey: tailorKeys.all, queryFn: getTailoredCVs })
}

export function useTailorCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: tailorCV,
    onSuccess: () => { qc.invalidateQueries({ queryKey: tailorKeys.all }); toast.success('CV tailored successfully') },
    onError: () => toast.error('Tailoring failed — please try again'),
  })
}

export function useUpdateTailoredCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { cv_content?: string; job_title?: string; company?: string } }) =>
      updateTailoredCV(id, data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: tailorKeys.all }); toast.success('Changes saved') },
    onError: () => toast.error('Save failed'),
  })
}

export function useDeleteTailoredCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteTailoredCV,
    onSuccess: () => { qc.invalidateQueries({ queryKey: tailorKeys.all }); toast.success('Tailored CV deleted') },
  })
}
