'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface MetricNumberProps {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  label: string
  sublabel?: string
  className?: string
}

export function MetricNumber({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  label,
  sublabel,
  className = '',
}: MetricNumberProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useEffect(() => {
    if (!inView || reducedMotion) {
      if (reducedMotion) setDisplay(value)
      return
    }

    const duration = 1100
    const start = performance.now()

    let raf = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reducedMotion, value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <div className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold leading-none tracking-tight text-text tabular-nums">
        {prefix}
        {display.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <motion.span
          aria-hidden="true"
          className="h-1 w-1 shrink-0 rounded-full bg-accent"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.4 }}
          animate={
            reducedMotion ? { opacity: 0.6, scale: 1 } : inView ? { opacity: [0, 1, 0.6], scale: [0.4, 1.8, 1] } : {}
          }
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="u-label text-muted">{label}</div>
      </div>
      {sublabel && <div className="mt-1 text-xs text-subtle">{sublabel}</div>}
    </motion.div>
  )
}
