import { useMutation, useQueryClient } from '@tanstack/react-query'
import { triggerSearch } from './api'
import { jobKeys } from './queries'

export const useTriggerSearch = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: triggerSearch,
    onSuccess: () => qc.invalidateQueries({ queryKey: jobKeys.all }),
  })
}
