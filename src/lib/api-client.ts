const TOKEN_KEY = 'jobfit_token'

export function getToken(): string | undefined {
  return localStorage.getItem(TOKEN_KEY) ?? undefined
}
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token)
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    }
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`

    const res = await fetch(`${this.baseUrl}${endpoint}`, { ...options, headers })

    if (res.status === 401) {
      clearToken()
      window.location.href = '/login'
      throw new Error('Session expired')
    }
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: { message: res.statusText } }))
      if (res.status === 422) throw new Error(JSON.stringify(error))
      throw new Error(error.detail?.message || `API error: ${res.status}`)
    }
    if (res.status === 204) return undefined as T
    return res.json()
  }

  get<T>(endpoint: string) { return this.request<T>(endpoint, { method: 'GET' }) }
  post<T>(endpoint: string, data?: unknown) { return this.request<T>(endpoint, { method: 'POST', body: JSON.stringify(data) }) }
  patch<T>(endpoint: string, data?: unknown) { return this.request<T>(endpoint, { method: 'PATCH', body: JSON.stringify(data) }) }
  delete<T>(endpoint: string) { return this.request<T>(endpoint, { method: 'DELETE' }) }

  async upload<T>(endpoint: string, formData: FormData): Promise<T> {
    const token = getToken()
    const headers: Record<string, string> = {}
    if (token) headers['Authorization'] = `Bearer ${token}`
    const res = await fetch(`${this.baseUrl}${endpoint}`, { method: 'POST', headers, body: formData })
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: { message: res.statusText } }))
      throw new Error(error.detail?.message || `Upload error: ${res.status}`)
    }
    return res.json()
  }
}

export const api = new ApiClient(import.meta.env.VITE_API_URL ?? 'http://localhost:8000')
