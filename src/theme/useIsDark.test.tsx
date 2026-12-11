import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useThemeStore } from './theme.store'
import { useIsDark } from './useIsDark'

describe('useIsDark', () => {
  it('reads the dark class on the document', () => {
    useThemeStore.getState().setTheme('light')
    const light = renderHook(() => useIsDark())
    expect(light.result.current).toBe(false)

    useThemeStore.getState().setTheme('dark')
    const dark = renderHook(() => useIsDark())
    expect(dark.result.current).toBe(true)
  })
})
