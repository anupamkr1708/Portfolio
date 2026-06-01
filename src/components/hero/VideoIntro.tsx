'use client'

import { useRef } from 'react'
import dynamic from 'next/dynamic'
import { HeroContent } from './HeroContent'
import { VideoControls } from './VideoControls'
import { ScrollIndicator } from './ScrollIndicator'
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

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      id="hero"
    >
      <CinematicLayer />

      <video
        ref={bgVideoRef}
        className={styles.bgVideo}
        src="/assets/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className={styles.overlayLeft} />
      <div className={styles.overlayBottom} />
      <div className={styles.overlayRadial} />

      <video
        ref={fgVideoRef}
        className={styles.fgVideo}
        src="/assets/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <HeroContent />

      <VideoControls videoRef={fgVideoRef} />

      <ScrollIndicator />
    </section>
  )
}