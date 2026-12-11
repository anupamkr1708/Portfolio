'use client'

import { useEffect, useRef, useState } from 'react'

interface UseScrollSpyOptions {
  /** Section element ids to track, in document order. */
  ids: string[]
  /** Reference line as a fraction of viewport height (0 = top, 1 = bottom). */
  anchor?: number
}

/**
 * Determines the single "dominant" section by checking, on every scroll frame,
 * which observed element's bounding rect currently contains a fixed horizontal
 * reference line (the "anchor"). This is fully deterministic: at most one
 * section can contain that line at a time, and when none do (above the first
 * section, or in an untracked gap between sections) the result is `null`.
 *
 * Recomputed via a single rAF-throttled scroll/resize listener rather than
 * per-section IntersectionObservers, so there is no entry-ordering race.
 */
export function useScrollSpy({ ids, anchor = 0.35 }: UseScrollSpyOptions): string | null {
  const [active, setActive] = useState<string | null>(null)
  const frameRef = useRef(0)
  const idsRef = useRef(ids)
  idsRef.current = ids

  useEffect(() => {
    const compute = () => {
      const anchorY = window.innerHeight * anchor
      let found: string | null = null

      for (const id of idsRef.current) {
        const el = document.getElementById(id)
        if (!el) continue

        const rect = el.getBoundingClientRect()
        if (rect.top <= anchorY && rect.bottom >= anchorY) {
          found = id
          break
        }
      }

      setActive((prev) => (prev === found ? prev : found))
    }

    const onScrollOrResize = () => {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [anchor])

  return active
}
