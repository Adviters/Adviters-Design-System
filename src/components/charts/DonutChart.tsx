import { useMemo } from 'react'
import { defineChart } from '@tanstack/charts'
import { polar, radialArc } from '@tanstack/charts/polar'
import { tooltip } from '@tanstack/charts/tooltip'
import { Chart } from '@tanstack/react-charts'
import { pie, type PieArcDatum } from 'd3-shape'
import { ChartFrame } from './ChartFrame'
import { useChartColors } from './useChartColors'

export type DonutSlice = {
  key: string
  label: string
  value: number
}

const layout = pie<DonutSlice>().sort(null).value((slice) => slice.value)

function sliceFromPoint(datum: unknown): DonutSlice | null {
  if (!datum || typeof datum !== 'object') return null
  if ('data' in datum) {
    const nested = (datum as PieArcDatum<DonutSlice>).data
    if (nested && typeof nested.value === 'number') return nested
  }
  if ('value' in datum && 'key' in datum) return datum as DonutSlice
  return null
}

export function DonutChart({
  data,
  ariaLabel,
  emptyMessage = 'No data',
  height = 240,
  innerRadiusRatio = 0.58,
}: {
  data: DonutSlice[]
  ariaLabel: string
  emptyMessage?: string
  height?: number
  innerRadiusRatio?: number
}) {
  const paint = useChartColors()
  const total = data.reduce((sum, slice) => sum + slice.value, 0)
  const colors = data.map((_, index) => paint.series[index % paint.series.length] ?? paint.primary)

  const definition = useMemo(() => {
    if (data.length === 0 || total === 0) return null
    return defineChart({
      marks: [
        polar({
          inset: 0,
          radiusRatio: 0.9,
          marks: [
            radialArc(layout(data), {
              startAngle: 'startAngle',
              endAngle: 'endAngle',
              padAngle: 'padAngle',
              innerRadius: ({ radius }: { radius: number }) => radius * innerRadiusRatio,
              color: ({ data: slice }: { data: DonutSlice }) => slice.key,
              key: ({ data: slice }: { data: DonutSlice }) => slice.key,
              stroke: 'transparent',
              strokeWidth: 0,
            }),
          ],
        }),
      ],
      color: {
        domain: data.map((slice) => slice.key),
        range: colors,
      },
      margin: 0,
      focusRing: false,
      tooltip: {
        use: tooltip,
        sticky: false,
        format: (point) => {
          const slice = sliceFromPoint(point.datum)
          if (!slice || total === 0) return ''
          const share = Math.round((slice.value / total) * 100)
          return `${slice.label}: ${slice.value} (${share}%)`
        },
      },
    })
  }, [colors, data, innerRadiusRatio, total])

  if (!definition) return <ChartFrame height={height} empty={emptyMessage} />

  return (
    <div className="space-y-4">
      <ChartFrame height={height}>
        <Chart definition={definition} height={height} ariaLabel={ariaLabel} />
      </ChartFrame>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
        {data.map((slice, index) => (
          <li key={slice.key} className="inline-flex items-center gap-1.5 text-xs text-muted">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: colors[index] }}
              aria-hidden="true"
            />
            <span>
              {slice.label} {slice.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
