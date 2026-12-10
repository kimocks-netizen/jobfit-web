import { useMutation, useQueryClient } from '@tanstack/react-query'
import { triggerSearch, starJob } from './api'
import { jobKeys } from './queries'

export const useTriggerSearch = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: triggerSearch,
    onSuccess: () => qc.invalidateQueries({ queryKey: jobKeys.all }),
  })
}

export const useStarJob = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: starJob,
    onSuccess: () => qc.invalidateQueries({ queryKey: jobKeys.all }),
  })
}
