'use client'

interface RailItem {
  slug: string
  index: string
  title: string
}

export function ProjectRail({
  items,
  activeSlug,
  onSelect,
}: {
  items: RailItem[]
  activeSlug: string
  onSelect: (slug: string) => void
}) {
  return (
    <nav
      aria-label="Project index"
      className="sticky top-32 hidden flex-col gap-1 md:flex"
    >
      {items.map((item) => {
        const active = activeSlug === item.slug
        return (
          <button
            key={item.slug}
            type="button"
            onClick={() => onSelect(item.slug)}
            data-cursor="link"
            className="group flex items-center gap-3 py-2 text-left"
          >
            <span
              className="h-px shrink-0 bg-current transition-all duration-base ease-out"
              style={{
                width: active ? 20 : 8,
                color: active ? 'var(--c-accent)' : 'var(--c-border-bright)',
              }}
            />
            <span
              className="font-mono text-[11px] tracking-[0.08em] transition-colors duration-fast"
              style={{ color: active ? 'var(--c-text)' : 'var(--c-subtle)' }}
            >
              {item.index} {item.title}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
