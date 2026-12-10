import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api-client'
import type { UserProfile } from '@/types'
import { toast } from 'sonner'

const profileKeys = { all: ['profile'] as const }

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.all,
    queryFn: () => api.get<UserProfile>('/users/me/profile'),
  })
}

export function useUpdateProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<UserProfile>): Promise<UserProfile> => {
      const { id: _id, user_id: _uid, updated_at: _ua, ...fields } = data as UserProfile & { user_id?: string; updated_at?: string }
      return api.patch('/users/me/profile', fields)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: profileKeys.all }); toast.success('Profile saved') },
    onError: (err: Error) => {
      // Parse Pydantic 422 validation errors into readable messages
      try {
        const body = JSON.parse(err.message)
        if (Array.isArray(body?.detail)) {
          const msgs = body.detail.map((e: { loc: string[]; msg: string }) =>
            `${e.loc.at(-1)}: ${e.msg.replace('Value error, ', '')}`
          ).join('\n')
          toast.error(msgs, { duration: 6000 })
          return
        }
        if (body?.detail?.message) { toast.error(body.detail.message); return }
      } catch {}
      toast.error(err.message)
    },
  })
}
