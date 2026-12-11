export type ThemeMode = 'light' | 'dark' | 'system'

export const THEME_STORAGE_KEY = 'adviters.theme'
export const DEFAULT_BRAND = 'siga'

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function loadThemePreference(): ThemeMode {
  if (typeof localStorage === 'undefined') return 'system'
  const value = localStorage.getItem(THEME_STORAGE_KEY)
  return isThemeMode(value) ? value : 'system'
}

export function resolveIsDark(theme: ThemeMode): boolean {
  if (theme === 'dark') return true
  if (theme === 'light') return false
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function applyDocumentTheme(theme: ThemeMode): void {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', resolveIsDark(theme))
}

export function applyDocumentBrand(brand: string): void {
  if (typeof document === 'undefined') return
  if (brand === '' || brand === DEFAULT_BRAND) {
    delete document.documentElement.dataset.brand
    return
  }
  document.documentElement.dataset.brand = brand
}

export function readCssColor(cssVarName: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(cssVarName).trim()
  return value || fallback
}
