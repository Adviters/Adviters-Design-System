import { useState } from 'react'
import { cx } from '../cx'

function initials(name: string): string {
  const cleaned = name.trim()
  if (!cleaned) return '?'
  const parts = cleaned.split(/\s+/).filter(Boolean)
  const first = parts[0]
  const second = parts[1]
  if (first && second) return `${first[0] ?? ''}${second[0] ?? ''}`.toUpperCase()
  return cleaned.slice(0, 2).toUpperCase()
}

const sizeClass = {
  sm: 'size-8 text-[11px]',
  md: 'size-9 text-xs',
} as const

const sizePx = { sm: 32, md: 36 } as const

export function Avatar({
  name,
  src,
  size = 'md',
  className,
}: {
  name: string
  src?: string | null
  size?: keyof typeof sizeClass
  className?: string
}) {
  const [broken, setBroken] = useState(false)
  const showImage = Boolean(src) && !broken
  const px = sizePx[size]

  return (
    <div className={cx('relative shrink-0 overflow-hidden rounded-full', sizeClass[size], className)}>
      {showImage && src ? (
        <img
          src={src}
          alt=""
          width={px}
          height={px}
          className="size-full object-cover"
          onError={() => setBroken(true)}
        />
      ) : (
        <div
          className="flex size-full items-center justify-center bg-primary font-semibold tracking-wide text-white"
          aria-hidden="true"
        >
          {initials(name)}
        </div>
      )}
    </div>
  )
}
