import { useEffect, useState } from 'react'
import { Icon } from './Icons.tsx'

const system = window.matchMedia('(prefers-color-scheme: dark)')
const page = document.documentElement
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
// index.html sets this only when the reader has already chosen a theme.
let preference = page.dataset.theme

function applyTheme() {
  const theme = preference ?? (system.matches ? 'dark' : 'light')
  // Switch all the SVG fills in the same frame as the page background.
  if (page.dataset.theme && page.dataset.theme !== theme) {
    page.classList.add('switching-theme')
    requestAnimationFrame(() => page.classList.remove('switching-theme'))
  }
  page.dataset.theme = theme
  if (themeColor) themeColor.content = getComputedStyle(page).backgroundColor
  return theme
}

applyTheme()

export function ThemeToggle() {
  const [theme, setTheme] = useState(page.dataset.theme)
  useEffect(() => {
    function sync() {
      setTheme(applyTheme())
    }
    function onStorage(event: StorageEvent) {
      if (event.key !== 'shrincs-theme' && event.key !== null) return
      const value = event.newValue
      preference = value === 'light' || value === 'dark' ? value : undefined
      sync()
    }
    if (!preference) sync()
    system.addEventListener('change', sync)
    window.addEventListener('storage', onStorage)
    return () => {
      system.removeEventListener('change', sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const next = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${next} mode`
  return <button type="button" className="theme-toggle" title={label} aria-label={label}
    onClick={() => {
      preference = next
      setTheme(applyTheme())
      try { localStorage.setItem('shrincs-theme', next) } catch { /* Keep the in-memory choice. */ }
    }}>
    <Icon name={next === 'dark' ? 'moon' : 'sun'} size={19} />
  </button>
}
