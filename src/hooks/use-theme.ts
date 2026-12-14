import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// localStorage can throw (blocked site data, private modes): never let that break the page.
function readStored(): string | null {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

function store(theme: Theme) {
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // choice just isn't remembered
  }
}

function initialTheme(): Theme {
  const stored = readStored()
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Light/dark theme: stored choice wins, otherwise the system setting. Only an explicit toggle is stored. */
export function useTheme(): { theme: Theme; toggle: () => void } {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggle = useCallback(() => {
    const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
    store(next)
    setTheme(next)
  }, [])

  return { theme, toggle }
}
