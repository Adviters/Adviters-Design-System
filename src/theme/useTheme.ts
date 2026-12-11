import { useThemeStore } from './theme.store'
import type { ThemeMode } from './theme'

export function useTheme(): { theme: ThemeMode; setTheme: (theme: ThemeMode) => void } {
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)
  return { theme, setTheme }
}
