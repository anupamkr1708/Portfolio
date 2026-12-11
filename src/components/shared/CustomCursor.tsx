'use client'

import { useEffect, useRef, useState } from 'react'
import { useIsTouchDevice } from '@/hooks/useIsTouchDevice'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type CursorState = 'default' | 'link' | 'view' | 'open' | 'github'

export function CustomCursor() {
  const isTouch = useIsTouchDevice()
  const reducedMotion = useReducedMotion()
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<CursorState>('default')
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (isTouch || reducedMotion) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let ringX = window.innerWidth / 2
    let ringY = window.innerHeight / 2
    let targetX = ringX
    let targetY = ringY
    let raf = 0

    const move = (e: PointerEvent) => {
      targetX = e.clientX
      targetY = e.clientY
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      setActive(true)

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setState((el?.dataset.cursor as CursorState) || 'default')
    }

    const leave = () => setActive(false)

    const tick = () => {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('mouseleave', leave)
    document.documentElement.setAttribute('data-custom-cursor', 'true')
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('mouseleave', leave)
      document.documentElement.removeAttribute('data-custom-cursor')
    }
  }, [isTouch, reducedMotion])

  if (isTouch || reducedMotion) return null

  const label =
    state === 'view' ? 'VIEW' : state === 'open' ? 'OPEN' : state === 'github' ? '' : ''

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text transition-opacity duration-fast"
        style={{ opacity: active ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[200] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 transition-[width,height,border-color,background-color] duration-fast ease-out"
        style={{
          width: state === 'default' ? 28 : 56,
          height: state === 'default' ? 28 : 56,
          opacity: active ? 1 : 0,
          borderColor: state === 'link' ? 'rgba(232,98,42,0.6)' : 'rgba(255,255,255,0.25)',
          backgroundColor: state === 'default' ? 'transparent' : 'rgba(232,98,42,0.08)',
        }}
      >
        {label && (
          <span className="font-mono text-[9px] tracking-[0.15em] text-text">{label}</span>
        )}
      </div>
    </>
  )
}
