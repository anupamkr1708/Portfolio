'use client'

import { useRef } from 'react'
import { useInView } from '@/hooks/useInView'
import { useCountUp } from '@/hooks/useCountUp'

interface CountUpProps {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
}

export function CountUp({
  value,
  suffix = '',
  prefix = '',
  duration = 2000,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, 0.1)
  const current = useCountUp(value, duration, inView)

  const formatted =
    value % 1 === 0 ? Math.round(current) : current.toFixed(2)

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
