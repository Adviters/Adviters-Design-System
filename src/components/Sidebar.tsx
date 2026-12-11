import { useState, type ReactNode } from 'react'
import { cx } from '../cx'
import { BarsIcon } from '../theme/icons'

export type SidebarItem = {
  id: string
  label: string
  href?: string
  icon?: ReactNode
  active?: boolean
  onClick?: () => void
}

export type SidebarGroup = {
  id: string
  label?: string
  items: SidebarItem[]
}

function ItemView({ item, collapsed }: { item: SidebarItem; collapsed: boolean }) {
  const className = cx(
    'flex items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium transition-colors',
    item.active ? 'bg-primary-soft text-primary' : 'text-text hover:bg-bg',
    collapsed && 'justify-center',
  )
  const content = (
    <>
      {item.icon ? <span className="inline-flex size-4 shrink-0">{item.icon}</span> : null}
      {collapsed ? null : <span>{item.label}</span>}
    </>
  )

  if (item.href) {
    return (
      <a href={item.href} className={className} title={item.label} aria-current={item.active ? 'page' : undefined} onClick={item.onClick}>
        {content}
      </a>
    )
  }

  return (
    <button type="button" className={cx(className, 'w-full cursor-pointer text-left')} title={item.label} onClick={item.onClick}>
      {content}
    </button>
  )
}

export function Sidebar({
  groups,
  label = 'Main',
}: {
  groups: SidebarGroup[]
  label?: string
}) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cx(
        'flex shrink-0 flex-col border-r border-border bg-sidebar transition-[width]',
        collapsed ? 'w-14' : 'w-56',
      )}
    >
      <div className="flex items-center justify-end border-b border-border-subtle px-2 py-2">
        <button
          type="button"
          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-muted hover:bg-bg"
          aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
          onClick={() => setCollapsed((value) => !value)}
        >
          <BarsIcon />
        </button>
      </div>
      <nav className="flex flex-col gap-0.5 p-2" aria-label={label}>
        {groups.map((group, index) => (
          <div key={group.id} className="flex flex-col gap-0.5">
            {index > 0 ? <hr className="my-2 border-0 border-t border-border-subtle" /> : null}
            {group.label && !collapsed ? (
              <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted">{group.label}</p>
            ) : null}
            {group.items.map((item) => (
              <ItemView key={item.id} item={item} collapsed={collapsed} />
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
