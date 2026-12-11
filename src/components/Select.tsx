import type { SelectHTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx'

export function Select({
  autoWidth = false,
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { autoWidth?: boolean; children?: ReactNode }) {
  return (
    <select
      className={cx(
        'h-9 rounded-md border border-border bg-surface px-2 text-sm text-text outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg disabled:text-muted',
        autoWidth ? 'w-auto' : 'w-full min-w-0 max-w-full',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}
