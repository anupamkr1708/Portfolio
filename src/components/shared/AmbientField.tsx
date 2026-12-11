'use client'

import { useEffect, useRef } from 'react'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useIsTouchDevice } from '@/hooks/useIsTouchDevice'
import styles from './AmbientField.module.css'

const ZONE_IDS = ['hero', 'about', 'signals', 'experience', 'projects', 'skills', 'contact']

const MOOD_BY_ZONE: Record<string, string> = {
  hero: 'warm',
  about: 'neutral',
  signals: 'signal',
  experience: 'neutral',
  projects: 'technical',
  skills: 'technical',
  contact: 'warm',
}

export function AmbientField() {
  const fieldRef = useRef<HTMLDivElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)
  const moodRef = useRef('warm')
  const reducedMotion = useReducedMotion()
  const isTouch = useIsTouchDevice()

  // Broad "which part of the page are we in" signal, reusing the same
  // deterministic anchor-line logic as nav/project tracking. A wider anchor
  // (viewport center) and looser purpose here — this only ever drives a slow
  // opacity transition, never a hard cut.
  const dominantZone = useScrollSpy({ ids: ZONE_IDS, anchor: 0.5 })

  useEffect(() => {
    if (!dominantZone) return
    const mood = MOOD_BY_ZONE[dominantZone]
    if (!mood) return
    moodRef.current = mood
    fieldRef.current?.setAttribute('data-mood', mood)
  }, [dominantZone])

  useEffect(() => {
    if (reducedMotion || isTouch) return

    const wrapper = parallaxRef.current
    if (!wrapper) return

    let raf = 0
    let targetX = 0
    let targetY = 0

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      targetX = nx * 15
      targetY = ny * 15

      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        wrapper.style.setProperty('--px', `${targetX}px`)
        wrapper.style.setProperty('--py', `${targetY}px`)
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [reducedMotion, isTouch])

  return (
    <div ref={fieldRef} className={styles.field} data-mood="warm" aria-hidden="true">
      <div ref={parallaxRef} className={styles.parallax}>
        <div className={`${styles.blob} ${styles.blobA}`} />
        <div className={`${styles.blob} ${styles.blobB}`} />
        <div className={`${styles.blob} ${styles.blobC}`} />
      </div>
    </div>
  )
}
