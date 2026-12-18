import { useSyncExternalStore } from 'react'
import type { Theme } from '../types/athena'

const KEY = 'athena-theme'
const listeners = new Set<() => void>()

function initialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* storage blocked */ }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

let current: Theme = typeof window === 'undefined' ? 'dark' : initialTheme()
if (typeof document !== 'undefined') document.documentElement.dataset.theme = current

function setTheme(next: Theme) {
  current = next
  document.documentElement.dataset.theme = next
  try { window.localStorage.setItem(KEY, next) } catch { /* storage blocked */ }
  listeners.forEach((l) => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => { listeners.delete(l) }
}

// Shared across pages; the choice is remembered between visits.
export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, () => current, () => 'dark' as Theme)
  return {
    theme,
    isLight: theme === 'light',
    toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
  }
}
