'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import type { FlowId } from '@/content/flows'
import { FlowScene } from './FlowScene'

// Time each stage is held; the last (finished) stage lingers so the outcome can be read.
const HOLD_MS = [900, 1600, 1700, 1700, 3800]
const FINAL = 4

/** Loops an example request through a project's pipeline. Runs only while on screen (and, if given, while `active`). */
export function FlowCover({ id, active = true }: { id: FlowId; active?: boolean }) {
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [stage, setStage] = useState(FINAL) // The finished state is also what no-JS and reduced-motion visitors see.

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) {
      setStage(FINAL)
      return
    }
    if (!active || !visible) return
    let s = 0
    let timer = 0
    const step = () => {
      setStage(s)
      timer = window.setTimeout(() => {
        s = (s + 1) % (FINAL + 1)
        step()
      }, HOLD_MS[s])
    }
    step()
    return () => window.clearTimeout(timer)
  }, [active, visible, reduce])

  return (
    <div ref={root} className="aspect-[16/10] w-full">
      <FlowScene id={id} stage={stage} />
    </div>
  )
}
