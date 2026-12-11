import { useEffect, type ReactNode } from 'react'
import { applyDocumentTheme, THEME_STORAGE_KEY } from './theme'
import { useThemeStore } from './theme.store'

export function ThemeProvider({
  children,
  brand,
}: {
  children: ReactNode
  brand?: string
}) {
  const setBrand = useThemeStore((state) => state.setBrand)

  useEffect(() => {
    if (brand !== undefined) setBrand(brand)
  }, [brand, setBrand])

  useEffect(() => {
    applyDocumentTheme(useThemeStore.getState().theme)

    if (typeof window.matchMedia !== 'function') return

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onMedia = () => {
      if (useThemeStore.getState().theme === 'system') applyDocumentTheme('system')
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return
      useThemeStore.getState().hydrateFromStorage()
    }

    media.addEventListener('change', onMedia)
    window.addEventListener('storage', onStorage)
    return () => {
      media.removeEventListener('change', onMedia)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  return children
}
