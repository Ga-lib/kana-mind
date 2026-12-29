import { useSyncExternalStore } from 'react'

// Colour mode, named after what the page is made of: Washi (paper, light), Sumi (ink, dark),
// Omakase ("I'll leave it to you", follows the device). Kept in this browser only.
export type ThemeMode = 'washi' | 'sumi' | 'omakase'
const KEY = 'kanamind:theme' // also read by public/theme.js before first paint
const BAR = { light: '#ECEFE8', dark: '#12151C' }
const device = matchMedia('(prefers-color-scheme: dark)')

function load(): ThemeMode {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'washi' || v === 'sumi' ? v : 'omakase'
  } catch {
    return 'omakase'
  }
}

let mode = load()
const listeners = new Set<() => void>()

function apply() {
  const look = mode === 'sumi' || (mode === 'omakase' && device.matches) ? 'dark' : 'light'
  document.documentElement.dataset.theme = look
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[look]) // phone browser bar
  listeners.forEach((l) => l())
}

export function setTheme(next: ThemeMode) {
  mode = next
  try {
    localStorage.setItem(KEY, next)
  } catch {
    /* storage blocked: the choice lasts until the page closes */
  }
  apply()
}

export function useTheme(): ThemeMode {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => mode,
  )
}

device.addEventListener('change', apply)
addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return
  mode = load()
  apply()
})
apply()
