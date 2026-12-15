'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { Slide } from '@/content/work'
import { ArrowIcon } from './Icons'
import { ZoomableImage } from './ZoomableImage'

/** A multi-diagram viewer: thumbnail rail plus a large stage, with arrow-key, button, and click-to-enlarge navigation. */
export function SlideViewer({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const total = slides.length

  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      // Only react while focus is inside this viewer's own dialog, not a nested enlarged-image dialog.
      const mine = root.current?.closest('dialog')
      const focused = document.activeElement as Element | null
      if (!mine || focused?.closest('dialog') !== mine) return
      e.preventDefault()
      go(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  const slide = slides[index]

  return (
    <div ref={root} className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <div role="tablist" aria-label="Architecture diagrams" className="flex gap-2.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {slides.map((s, n) => (
          <button
            key={s.id}
            role="tab"
            type="button"
            aria-selected={n === index}
            aria-controls="slide-stage"
            onClick={() => setIndex(n)}
            className={`group w-44 shrink-0 rounded border p-1.5 text-left transition-colors lg:w-full ${
              n === index ? 'border-bone bg-white/5' : 'border-line hover:border-line-strong'
            }`}
          >
            <span className="block aspect-[16/10] overflow-hidden rounded-[3px] bg-ink/70">
              <Image src={s.thumb ?? s.src} alt="" width={320} height={200} unoptimized className="h-full w-full object-contain" />
            </span>
            <span className={`mt-1.5 block px-0.5 text-xs leading-snug ${n === index ? 'text-bone' : 'text-muted group-hover:text-bone'}`}>
              {n + 1}. {s.title}
            </span>
          </button>
        ))}
      </div>

      <div id="slide-stage" role="tabpanel" className="min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h4 className="font-serif text-2xl text-bone">{slide.title}</h4>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">{slide.caption}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="mr-1 text-xs tabular-nums text-dim" aria-live="polite">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous diagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-bone"
            >
              <ArrowIcon className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next diagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-bone"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>

        <div key={slide.id} className="surface fade-in mt-4 overflow-hidden">
          <ZoomableImage src={slide.src} alt={slide.alt} width={slide.width} height={slide.height} sizes="(min-width: 1024px) 80vw, 96vw" className="h-auto w-full" />
        </div>
      </div>
    </div>
  )
}
