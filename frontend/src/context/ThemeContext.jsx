import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './themeStore'

const STORAGE_KEY = 'portfolio-theme'
const VALID_MODES = ['light', 'dark', 'system']

function getInitialPreference() {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (VALID_MODES.includes(saved)) return saved
  } catch {
    // ignore storage errors
  }
  return 'light'
}

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [themePreference, setThemePreference] = useState(getInitialPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const resolvedTheme = themePreference === 'system' ? systemTheme : themePreference

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedTheme)
    root.setAttribute('data-theme', resolvedTheme)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTheme === 'dark' ? '#0D0F0C' : '#F4F7F2')
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, themePreference)
    } catch {
      // ignore storage errors
    }
  }, [resolvedTheme, themePreference])

  const setTheme = useCallback((next) => {
    if (VALID_MODES.includes(next)) {
      setThemePreference(next)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setThemePreference((prev) => {
      const current = prev === 'system' ? getSystemTheme() : prev
      return current === 'light' ? 'dark' : 'light'
    })
  }, [])

  const value = useMemo(
    () => ({
      theme: themePreference,
      resolvedTheme,
      isDark: resolvedTheme === 'dark',
      setTheme,
      toggleTheme,
    }),
    [themePreference, resolvedTheme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
