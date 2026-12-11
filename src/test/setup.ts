import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { DEFAULT_BRAND } from '../theme/theme'
import { useThemeStore } from '../theme/theme.store'

if (typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }),
  })
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
  delete document.documentElement.dataset.brand
  useThemeStore.setState({ theme: 'system', brand: DEFAULT_BRAND })
})

afterEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('dark')
})
