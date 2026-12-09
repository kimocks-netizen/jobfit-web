import { mockUser, MOCK_EMAIL, MOCK_PASSWORD, delay } from '@/data/mock'
import type { AuthResponse, PublicUser } from '@/types'

export async function login(email: string, password: string): Promise<AuthResponse> {
  await delay(700)
  if (email !== MOCK_EMAIL || password !== MOCK_PASSWORD) {
    throw new Error('Invalid email or password')
  }
  return {
    user: mockUser,
    access_token: 'mock_access_token_jobfit',
    refresh_token: 'mock_refresh_token_jobfit',
  }
}

export async function register(full_name: string, email: string, _password: string): Promise<AuthResponse> {
  await delay(800)
  if (email === MOCK_EMAIL) throw new Error('An account with this email already exists')
  return {
    user: { ...mockUser, full_name, email, avatar_initials: full_name.split(' ').map((n) => n[0]).join('').toUpperCase() },
    access_token: 'mock_access_token_jobfit',
    refresh_token: 'mock_refresh_token_jobfit',
  }
}

export async function me(): Promise<PublicUser> {
  await delay(300)
  return mockUser
}

export async function logout(): Promise<void> {
  await delay(300)
}
