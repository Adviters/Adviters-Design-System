import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cx } from '../cx'

export type MenuItem = {
  id: string
  label: string
  href?: string
  onClick?: () => void
}

export function Menu({
  label,
  items,
  trigger,
}: {
  label: string
  items: MenuItem[]
  trigger?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <div className="relative inline-flex" ref={rootRef}>
      <button
        type="button"
        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-sm font-medium text-text hover:bg-bg"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger ?? label}
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="absolute top-full right-0 z-50 mt-1 w-48 overflow-hidden rounded-lg border border-border bg-surface shadow-[var(--ds-shadow-card)]"
        >
          {items.map((item) => {
            const className = 'flex w-full cursor-pointer items-center px-3 py-2 text-left text-sm text-text hover:bg-bg'
            if (item.href) {
              return (
                <a key={item.id} href={item.href} role="menuitem" className={className} onClick={() => { item.onClick?.(); close() }}>
                  {item.label}
                </a>
              )
            }
            return (
              <button key={item.id} type="button" role="menuitem" className={cx(className, 'border-0 bg-transparent')} onClick={() => { item.onClick?.(); close() }}>
                {item.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
