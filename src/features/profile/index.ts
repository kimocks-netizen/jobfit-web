import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api-client'
import type { UserProfile } from '@/types'
import { useAuthStore } from '@/stores/useAuthStore'
import { toast } from 'sonner'

const profileKeys = { all: ['profile'] as const }

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.all,
    queryFn: async (): Promise<UserProfile> => {
      const [profile, user] = await Promise.all([
        api.get<Record<string, unknown>>('/users/me/profile'),
        Promise.resolve(useAuthStore.getState().user),
      ])
      return {
        ...profile,
        full_name: user?.full_name ?? '',
        email: user?.email ?? '',
      } as UserProfile
    },
  })
}

export function useUpdateProfile() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<UserProfile>): Promise<UserProfile> => {
      const { full_name: _fn, email: _em, id: _id, ...profileFields } = data as UserProfile
      return api.patch('/users/me/profile', profileFields)
    },
    onSuccess: () => { qc.invalidateQueries({ queryKey: profileKeys.all }); toast.success('Profile saved') },
    onError: (err: Error) => toast.error(err.message),
  })
}
