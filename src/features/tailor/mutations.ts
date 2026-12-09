import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTailoredCVs, tailorCV, deleteTailoredCV } from './api'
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

export function useDeleteTailoredCV() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteTailoredCV,
    onSuccess: () => { qc.invalidateQueries({ queryKey: tailorKeys.all }); toast.success('Tailored CV deleted') },
  })
}
