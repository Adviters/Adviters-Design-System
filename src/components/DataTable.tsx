import type { ReactNode } from 'react'
import { cx } from '../cx'

export type DataTableHeader =
  | string
  | { label: string; align?: 'left' | 'right' | 'center'; className?: string }

const alignClass = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
} as const

export function DataTable({
  headers,
  children,
  className,
  layout = 'fixed',
}: {
  headers: DataTableHeader[]
  children: ReactNode
  className?: string
  layout?: 'fixed' | 'auto'
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-[var(--ds-shadow-card)]">
      <table className={cx('w-full text-left text-sm', layout === 'fixed' ? 'table-fixed' : 'table-auto', className)}>
        <thead className="border-b border-border bg-bg text-xs uppercase tracking-wide text-muted">
          <tr>
            {headers.map((header, index) => {
              const label = typeof header === 'string' ? header : header.label
              const align = typeof header === 'string' ? 'left' : (header.align ?? 'left')
              const extra = typeof header === 'string' ? '' : header.className
              return (
                <th key={`${label}-${index}`} className={cx('px-3 py-2 font-medium', alignClass[align], extra)}>
                  {label}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">{children}</tbody>
      </table>
    </div>
  )
}
