'use client'

import { useState, useEffect, RefObject } from 'react'
import { usePortfolioStore } from '@/store/usePortfolioStore'
import styles from './VideoControls.module.css'

interface VideoControlsProps {
  videoRef: RefObject<HTMLVideoElement | null>
}

export function VideoControls({ videoRef }: VideoControlsProps) {
  const {
    videoMuted,
    videoPaused,
    toggleMute,
    togglePause,
  } = usePortfolioStore()

  const [showSoundHint, setShowSoundHint] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSoundHint(false)
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    video.muted = videoMuted
  }, [videoRef, videoMuted])

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    if (videoPaused) {
      video.pause()
    } else {
      video.play()
    }
  }, [videoRef, videoPaused])

  return (
    <>
      <div className={styles.controls}>
        <button
          className={styles.iconButton}
          onClick={togglePause}
          aria-label={videoPaused ? 'Play video' : 'Pause video'}
        >
          {videoPaused ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          )}
        </button>

        <button
          className={styles.iconButton}
          onClick={toggleMute}
          aria-label={videoMuted ? 'Enable sound' : 'Mute sound'}
        >
          {videoMuted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {showSoundHint && videoMuted && (
        <div className={styles.soundHint}>
          Enable sound for the full experience
        </div>
      )}
    </>
  )
}