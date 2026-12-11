'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './SystemBridge.module.css'

const STAGES = [
  { name: 'RETRIEVE', meta: 'hybrid search' },
  { name: 'REASON', meta: 'evaluation' },
  { name: 'ACT', meta: 'execution' },
]

export function SystemBridge() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      const words = section.querySelectorAll<HTMLElement>('[data-stage]')
      const arrows = section.querySelectorAll<HTMLElement>('[data-arrow]')
      const metas = section.querySelectorAll<HTMLElement>('[data-meta]')

      if (reducedMotion) {
        gsap.set(words, { opacity: 1, scale: 1 })
        gsap.set(arrows, { opacity: 1 })
        gsap.set(metas, { opacity: 1 })
        return
      }

      gsap.set(words, { opacity: 0.15, scale: 0.94 })
      gsap.set(arrows, { opacity: 0 })
      gsap.set(metas, { opacity: 0, y: 4 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 40%',
          scrub: 0.5,
        },
      })

      words.forEach((word, i) => {
        tl.to(word, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, i * 0.32)
        tl.to(metas[i], { opacity: 1, y: 0, duration: 0.25 }, i * 0.32 + 0.08)
        if (arrows[i]) {
          tl.to(arrows[i], { opacity: 1, duration: 0.2 }, i * 0.32 + 0.15)
        }
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div ref={sectionRef} className={styles.bridge} aria-hidden="true">
      <div className={styles.glow} />
      <div className={styles.line}>
        {!reducedMotion && <span className={styles.pulse} />}
      </div>

      <div className={styles.row}>
        {STAGES.map((stage, i) => (
          <div key={stage.name} className={styles.stageGroup}>
            <div className={styles.stage}>
              <span className={styles.marker} />
              <span data-stage className={styles.word}>
                {stage.name}
              </span>
              <span data-meta className={styles.meta}>
                {stage.meta}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <span data-arrow className={styles.arrow}>
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
