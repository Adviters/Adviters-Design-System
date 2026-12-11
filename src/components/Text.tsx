import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx'

type TextTone = 'default' | 'muted' | 'danger'
type TextSize = 'sm' | 'md'

const toneClass: Record<TextTone, string> = {
  default: 'text-text',
  muted: 'text-muted',
  danger: 'text-danger',
}

const sizeClass: Record<TextSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
}

export function Text({
  as: Tag = 'p',
  tone = 'default',
  size = 'md',
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  as?: 'p' | 'span'
  tone?: TextTone
  size?: TextSize
  children: ReactNode
}) {
  return (
    <Tag className={cx(toneClass[tone], sizeClass[size], className)} {...props}>
      {children}
    </Tag>
  )
}

const headingSize = {
  1: 'text-2xl',
  2: 'text-xl',
  3: 'text-lg',
  4: 'text-base',
} as const

const headingTag = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
} as const

export function Heading({
  level = 1,
  className,
  children,
}: {
  level?: keyof typeof headingTag
  className?: string
  children: ReactNode
}) {
  const Tag = headingTag[level]
  return (
    <Tag className={cx('font-display font-semibold text-text', headingSize[level], className)}>{children}</Tag>
  )
}
