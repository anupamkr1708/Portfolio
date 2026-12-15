'use client'

import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon, VolumeIcon, VolumeOffIcon } from './Icons'

/**
 * The intro video, dissolved into the page instead of sitting in a box: an elliptical mask fades every edge into the
 * background so the 3D graph shows through. It loops silently on its own; the visitor can pause it or turn sound on.
 */
export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(true) // Optimistic: autoplay is the expected state, corrected below if it isn't.
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      userPaused.current = true // Respect the preference: show the poster until the visitor presses play.
      setPlaying(false)
    } else {
      v.play().catch(() => setPlaying(false)) // Autoplay can be blocked; the play button remains available.
    }

    // Pause while off-screen to save CPU; resume only if the visitor hasn't paused it themselves.
    const io = new IntersectionObserver(
      ([entry]) => {
        const el = ref.current
        if (!el) return
        if (entry.isIntersecting) {
          if (!userPaused.current) el.play().catch(() => undefined)
        } else {
          el.pause()
        }
      },
      { threshold: 0.1 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const togglePlay = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      void v.play()
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  const toggleSound = () => {
    const v = ref.current
    if (!v) return
    const next = !v.muted
    v.muted = next
    setMuted(next)
    if (!next) {
      v.currentTime = 0 // Start from the top when sound is turned on.
      userPaused.current = false
      void v.play()
    }
  }

  // Two edge fades multiplied together (mask-composite: intersect) plus a soft oval. Alpha reaches exactly zero at every
  // edge, so the video's rectangle can never show; the oval keeps the corners from reading as a lighter patch.
  const mask = [
    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 12%, #000 30%, #000 70%, rgba(0,0,0,0.5) 88%, transparent 100%)',
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 12%, #000 30%, #000 66%, rgba(0,0,0,0.45) 84%, transparent 100%)',
    'radial-gradient(ellipse 62% 64% at 52% 48%, #000 52%, rgba(0,0,0,0.5) 78%, transparent 100%)',
  ].join(', ')

  return (
    <div className="relative aspect-video w-full">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Short video introduction"
        className="absolute inset-0 h-full w-full object-cover opacity-90 [filter:saturate(0.92)_brightness(0.96)]"
        style={{ maskImage: mask, WebkitMaskImage: mask, maskComposite: 'intersect', WebkitMaskComposite: 'source-in' }}
      />

      <div className="absolute bottom-[8%] right-[10%] flex items-center gap-1 rounded-full border border-line bg-ink/70 p-1 backdrop-blur">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-bone"
        >
          {playing ? <PauseIcon width={16} height={16} /> : <PlayIcon width={16} height={16} />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          aria-pressed={!muted}
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-bone"
        >
          {muted ? <VolumeOffIcon width={17} height={17} /> : <VolumeIcon width={17} height={17} />}
        </button>
      </div>
    </div>
  )
}
