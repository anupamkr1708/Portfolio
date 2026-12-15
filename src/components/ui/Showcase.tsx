'use client'

import { useId, useState } from 'react'
import type { Panel } from '@/content/work'
import { QueryFlow } from './QueryFlow'
import { FlowCover } from './FlowCover'
import { ZoomableImage } from './ZoomableImage'

/**
 * Tabbed project media in a browser frame. All panels share one grid cell, so switching tabs never shifts the layout.
 * Diagrams fill the frame; screenshots sit inset on a soft stage so differing aspect ratios look intentional.
 */
export function Showcase({ panels, address, title }: { panels: Panel[]; address: string; title: string }) {
  const [active, setActive] = useState(panels[0].id)
  const uid = useId()
  const multi = panels.length > 1

  const onKey = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (index + (e.key === 'ArrowRight' ? 1 : -1) + panels.length) % panels.length
    setActive(panels[next].id)
    document.getElementById(`${uid}-tab-${panels[next].id}`)?.focus()
  }

  return (
    <div>
      {multi && (
      <div role="tablist" aria-label={`${title} views`} className="mb-3 flex flex-wrap gap-1.5">
        {panels.map((p, i) => (
          <button
            key={p.id}
            id={`${uid}-tab-${p.id}`}
            role="tab"
            type="button"
            aria-selected={active === p.id}
            aria-controls={`${uid}-panel-${p.id}`}
            tabIndex={active === p.id ? 0 : -1}
            onClick={() => setActive(p.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              active === p.id ? 'border-bone bg-bone text-ink' : 'border-line text-muted hover:border-line-strong hover:text-bone'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      )}

      <div className="surface overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 truncate rounded bg-ink/60 px-3 py-0.5 text-xs text-dim">{address}</span>
        </div>

        <div className="grid">
          {panels.map((p) => {
            const isAnimation = p.kind === 'animation'
            const shot = !isAnimation && p.variant === 'screenshot'
            return (
              <div
                key={p.id}
                id={`${uid}-panel-${p.id}`}
                role={multi ? 'tabpanel' : undefined}
                aria-labelledby={multi ? `${uid}-tab-${p.id}` : undefined}
                inert={active !== p.id}
                className={`col-start-1 row-start-1 flex items-center transition-opacity duration-300 ${
                  shot ? 'bg-[radial-gradient(ellipse_at_center,rgba(154,170,255,0.09),transparent_70%)] p-4 md:p-7' : 'bg-ink/30'
                } ${active === p.id ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
              >
                {isAnimation ? (
                  <div className="w-full">
                    {p.kind === 'animation' && p.flow ? <FlowCover id={p.flow} active={active === p.id} /> : <QueryFlow active={active === p.id} />}
                  </div>
                ) : (
                  <div className={shot ? 'w-full overflow-hidden rounded border border-line shadow-[0_18px_50px_-12px_rgba(0,0,0,0.7)]' : 'w-full'}>
                    <ZoomableImage
                      src={p.src}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
