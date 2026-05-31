'use client'

import { useRef, useEffect } from 'react'
import { useInView } from '@/hooks/useInView'
import { gsap } from '@/lib/gsap'
import styles from './FadeUp.module.css'

interface FadeUpProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function FadeUp({ children, delay = 0, className = '' }: FadeUpProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, 0.1)

  useEffect(() => {
    if (inView && ref.current) {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out' }
      )
    }
  }, [inView, delay])

  return (
    <div ref={ref} className={`${styles.fadeUp} ${className}`}>
      {children}
    </div>
  )
}
