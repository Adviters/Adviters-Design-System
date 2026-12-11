import { useMemo } from 'react'
import { barY, defineChart } from '@tanstack/charts'
import { tooltip } from '@tanstack/charts/tooltip'
import { Chart } from '@tanstack/react-charts'
import { scaleBand, scaleLinear } from 'd3-scale'
import { ChartFrame } from './ChartFrame'
import { useChartColors } from './useChartColors'

export type ChartPoint = {
  label: string
  value: number
}

export function BarChart({
  data,
  ariaLabel,
  emptyMessage = 'No data',
  height = 240,
}: {
  data: ChartPoint[]
  ariaLabel: string
  emptyMessage?: string
  height?: number
}) {
  const paint = useChartColors()

  const definition = useMemo(() => {
    if (data.length === 0) return null
    const yMax = Math.max(1, ...data.map((point) => point.value))
    return defineChart({
      marks: [
        barY(data, {
          x: 'label',
          y1: 0,
          y2: 'value',
          fill: paint.primary,
          inset: 1,
          key: (point) => point.label,
        }),
      ],
      x: {
        scale: () => scaleBand<string>().paddingInner(0.28).paddingOuter(0.12),
        axis: { ticks: { format: String } },
      },
      y: {
        scale: () => scaleLinear().domain([0, yMax]),
        nice: true,
        grid: true,
        axis: { ticks: { count: 5 } },
      },
      theme: { foreground: paint.label, muted: paint.label, grid: paint.grid },
      margin: { top: 16 },
      focusRing: false,
      tooltip: {
        use: tooltip,
        sticky: false,
        format: (point) => {
          const row = point.datum as ChartPoint
          return `${row.label}: ${row.value}`
        },
      },
    })
  }, [data, paint])

  if (!definition) return <ChartFrame height={height} empty={emptyMessage} />

  return (
    <ChartFrame height={height}>
      <Chart definition={definition} height={height} ariaLabel={ariaLabel} />
    </ChartFrame>
  )
}
