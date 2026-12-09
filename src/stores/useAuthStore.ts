import { create } from 'zustand'
import { getToken, setToken, clearToken } from '@/lib/api-client'
import type { PublicUser } from '@/types'

interface AuthState {
  user: PublicUser | null
  isAuthenticated: boolean
  setAuth: (user: PublicUser, token: string, refreshToken: string) => void
  logout: () => void
}

const USER_KEY = 'jobfit_user'
const REFRESH_KEY = 'jobfit_refresh'

function getInitialAuth(): Pick<AuthState, 'user' | 'isAuthenticated'> {
  const token = getToken()
  const stored = localStorage.getItem(USER_KEY)
  if (token && stored) {
    try { return { user: JSON.parse(stored), isAuthenticated: true } }
    catch { clearToken(); localStorage.removeItem(USER_KEY) }
  }
  return { user: null, isAuthenticated: false }
}

export const useAuthStore = create<AuthState>((set) => ({
  ...getInitialAuth(),
  setAuth: (user, token, refreshToken) => {
    setToken(token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    localStorage.setItem(REFRESH_KEY, refreshToken)
    set({ user, isAuthenticated: true })
  },
  logout: () => {
    clearToken()
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(REFRESH_KEY)
    set({ user: null, isAuthenticated: false })
  },
}))
