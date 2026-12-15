'use client'

import { useEffect, useState } from 'react'

/** Returns the id of the section that currently contains a horizontal anchor line (a fraction of viewport height). */
export function useScrollSpy(ids: readonly string[], anchor = 0.4): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let raf = 0
    const compute = () => {
      const y = window.innerHeight * anchor
      let found: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom >= y) {
          found = id
          break
        }
      }
      setActive((prev) => (prev === found ? prev : found))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, anchor])

  return active
}
