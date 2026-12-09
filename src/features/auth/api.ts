import { api } from '@/lib/api-client'
import type { AuthResponse, PublicUser } from '@/types'

export const login = (email: string, password: string): Promise<AuthResponse> =>
  api.post('/auth/login', { email, password })

export const register = (full_name: string, email: string, password: string): Promise<AuthResponse> =>
  api.post('/auth/register', { full_name, email, password })

export const me = (): Promise<PublicUser> =>
  api.get('/auth/me')

export const logout = (refresh_token: string): Promise<void> =>
  api.post('/auth/logout', { refresh_token })
