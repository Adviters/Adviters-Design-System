import type { TextareaHTMLAttributes } from 'react'
import { cx } from '../cx'

export function Textarea({
  invalid = false,
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cx(
        'w-full min-w-0 max-w-full resize-y rounded-md border bg-surface px-3 py-2 text-sm text-text placeholder:text-placeholder outline-none focus:ring-2 disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg disabled:text-muted read-only:cursor-default read-only:bg-bg read-only:text-muted',
        invalid
          ? 'border-danger focus:border-danger focus:ring-danger/20'
          : 'border-border focus:border-primary focus:ring-primary/20',
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}
