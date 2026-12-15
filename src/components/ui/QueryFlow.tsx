'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { QueryFlowScene } from './QueryFlowScene'

// How long each stage is held before moving on; stage 4 (the finished answer) lingers so it can be read.
const HOLD_MS = [1100, 1500, 2100, 2300, 4800]
const FINAL = 4

/** Loops one example question through the pipeline. Runs only while this tab is selected and on screen. */
export function QueryFlow({ active }: { active: boolean }) {
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [stage, setStage] = useState(FINAL) // The finished state is also what no-JS and reduced-motion visitors see.

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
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
    <div ref={root} className="aspect-video w-full">
      <QueryFlowScene stage={stage} />
    </div>
  )
}
