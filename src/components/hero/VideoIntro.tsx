'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { HeroContent } from './HeroContent'
import { VideoControls } from './VideoControls'
import { ScrollIndicator } from './ScrollIndicator'
import { SystemReadout } from './SystemReadout'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './VideoIntro.module.css'

const CinematicLayer = dynamic(
  () =>
    import('./CinematicLayer').then((mod) => ({
      default: mod.CinematicLayer,
    })),
  {
    ssr: false,
  }
)

export function VideoIntro() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgVideoRef = useRef<HTMLVideoElement>(null)
  const fgVideoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    // Reduced-motion users get a still frame, not a looping video.
    if (!reducedMotion) return
    ;[bgVideoRef.current, fgVideoRef.current].forEach((video) => {
      if (!video) return
      video.pause()
    })
  }, [reducedMotion])

  return (
    <section ref={sectionRef} className={styles.hero} id="hero">
      <CinematicLayer />

      <video
        ref={bgVideoRef}
        className={styles.bgVideo}
        src="/assets/hero-video.mp4"
        autoPlay={!reducedMotion}
        muted
        loop={!reducedMotion}
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className={styles.overlayLeft} />
      <div className={styles.overlayBottom} />
      <div className={styles.overlayRadial} />

      <video
        ref={fgVideoRef}
        className={styles.fgVideo}
        src="/assets/hero-video.mp4"
        autoPlay={!reducedMotion}
        muted
        loop={!reducedMotion}
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <HeroContent />
      <SystemReadout />

      <VideoControls videoRef={fgVideoRef} />

      <ScrollIndicator />
    </section>
  )
}
