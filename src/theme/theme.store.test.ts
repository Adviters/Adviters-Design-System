import { describe, expect, it } from 'vitest'
import { useThemeStore } from './theme.store'

describe('theme store', () => {
  it('persists the mode and sets the dark class', () => {
    useThemeStore.getState().setTheme('dark')

    expect(localStorage.getItem('adviters.theme')).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
