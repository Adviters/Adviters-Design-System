import type { ReactNode } from 'react'
import { Text } from '../Text'

export function ChartFrame({
  height,
  empty,
  children,
}: {
  height: number
  empty?: string
  children?: ReactNode
}) {
  if (empty) {
    return (
      <Text tone="muted" size="sm" className="py-10 text-center">
        {empty}
      </Text>
    )
  }

  return (
    <div className="w-full [&_svg]:outline-none" style={{ height }}>
      {children}
    </div>
  )
}
