import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { login, register, logout } from './api'
import { useAuthStore } from '@/stores/useAuthStore'

const REFRESH_KEY = 'jobfit_refresh'

export function useLogin() {
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token, data.refresh_token)
      navigate({ to: '/dashboard' })
    },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useRegister() {
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: ({ full_name, email, password }: { full_name: string; email: string; password: string }) =>
      register(full_name, email, password),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token, data.refresh_token)
      navigate({ to: '/dashboard' })
    },
    onError: (err: Error) => toast.error(err.message),
  })
}

export function useLogout() {
  const { logout: clearAuth } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: () => {
      const refresh_token = localStorage.getItem(REFRESH_KEY) ?? ''
      return logout(refresh_token)
    },
    onSuccess: () => {
      clearAuth()
      navigate({ to: '/login' })
    },
  })
}
