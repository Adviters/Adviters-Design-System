import { useMemo } from 'react'
import { readCssColor } from '../../theme/theme'
import { useThemeStore } from '../../theme/theme.store'
import { useIsDark } from '../../theme/useIsDark'

const SERIES_VARS = [
  '--ds-chart-0',
  '--ds-chart-1',
  '--ds-chart-2',
  '--ds-chart-3',
  '--ds-chart-4',
  '--ds-chart-5',
  '--ds-chart-6',
  '--ds-chart-7',
  '--ds-chart-8',
] as const

export function useChartColors() {
  const isDark = useIsDark()
  const brand = useThemeStore((state) => state.brand)

  return useMemo(
    () => ({
      primary: readCssColor('--ds-primary', '#1d4ed8'),
      label: readCssColor('--ds-chart-label', '#0f172a'),
      grid: readCssColor('--ds-chart-grid', '#e2e8f0'),
      series: SERIES_VARS.map((name, index) => readCssColor(name, index === 0 ? '#4f46e5' : '#2563eb')),
    }),
    [isDark, brand],
  )
}
