import { create } from 'zustand'

interface ThemeState {
  dark: boolean
  toggle: () => void
}

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}

const stored = localStorage.getItem('jobfit_theme')
const initialDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
applyTheme(initialDark)

export const useThemeStore = create<ThemeState>((set) => ({
  dark: initialDark,
  toggle: () =>
    set((s) => {
      const next = !s.dark
      applyTheme(next)
      localStorage.setItem('jobfit_theme', next ? 'dark' : 'light')
      return { dark: next }
    }),
}))
