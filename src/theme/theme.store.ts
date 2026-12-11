import { create } from 'zustand'
import { persist, type StorageValue } from 'zustand/middleware'
import {
  applyDocumentBrand,
  applyDocumentTheme,
  DEFAULT_BRAND,
  isThemeMode,
  loadThemePreference,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './theme'

type ThemeState = {
  theme: ThemeMode
  brand: string
  setTheme: (theme: ThemeMode) => void
  setBrand: (brand: string) => void
  hydrateFromStorage: () => void
}

type PersistedTheme = Pick<ThemeState, 'theme'>

const themePersistStorage = {
  getItem: (name: string): StorageValue<PersistedTheme> | null => {
    void name
    const theme = localStorage.getItem(THEME_STORAGE_KEY)
    if (!isThemeMode(theme)) return null
    return { state: { theme }, version: 0 }
  },
  setItem: (name: string, value: StorageValue<PersistedTheme>): void => {
    void name
    if (isThemeMode(value.state.theme)) {
      localStorage.setItem(THEME_STORAGE_KEY, value.state.theme)
    }
  },
  removeItem: (name: string): void => {
    void name
    localStorage.removeItem(THEME_STORAGE_KEY)
  },
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: loadThemePreference(),
      brand: DEFAULT_BRAND,

      setTheme(theme) {
        if (!isThemeMode(theme)) return
        set({ theme })
        applyDocumentTheme(theme)
      },

      setBrand(brand) {
        set({ brand })
        applyDocumentBrand(brand)
      },

      hydrateFromStorage() {
        const theme = loadThemePreference()
        set({ theme })
        applyDocumentTheme(theme)
      },
    }),
    {
      name: THEME_STORAGE_KEY,
      storage: themePersistStorage,
      partialize: (state): PersistedTheme => ({ theme: state.theme }),
      onRehydrateStorage: () => (state) => {
        if (state?.theme) applyDocumentTheme(state.theme)
      },
    },
  ),
)

if (typeof document !== 'undefined') {
  applyDocumentTheme(useThemeStore.getState().theme)
  applyDocumentBrand(useThemeStore.getState().brand)
}
