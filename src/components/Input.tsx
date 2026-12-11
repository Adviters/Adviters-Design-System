import type { InputHTMLAttributes } from 'react'
import { cx } from '../cx'

const controlClass =
  'h-9 w-full min-w-0 max-w-full rounded-md border border-border bg-surface px-3 text-sm text-text placeholder:text-placeholder outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg disabled:text-muted read-only:cursor-default read-only:bg-bg read-only:text-muted'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(controlClass, className)} {...props} />
}
