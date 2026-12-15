'use client'

import { useRef, useState } from 'react'
import type { VideoAsset } from '@/content/work'
import { IS_DEV, SHOW_PLACEHOLDERS } from '@/content/flags'

function Player({ video }: { video: VideoAsset }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)

  return (
    <div className="surface p-1.5">
      <div className="relative aspect-video overflow-hidden rounded-[3px] bg-ink">
        <video
          ref={ref}
          poster={video.poster}
          preload="none"
          playsInline
          controls={started}
          className="h-full w-full object-contain"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        >
          <source src={video.src} type="video/mp4" />
          {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
        </video>

        {!playing && (
          <button
            type="button"
            aria-label={`Play: ${video.title}`}
            onClick={() => {
              setStarted(true)
              void ref.current?.play()
            }}
            className="group absolute inset-0 grid place-items-center bg-ink/30 transition-colors hover:bg-ink/10"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full border border-bone/70 bg-ink/60 backdrop-blur transition-transform group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-0.5 text-bone">
                <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  )
}

export function MediaPlaceholder({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="surface grid aspect-video place-items-center border-dashed !border-line-strong p-6 text-center">
      <div>
        <p className="font-serif text-2xl text-bone">{label}</p>
        <p className="mt-2 text-sm text-muted">Coming soon</p>
        {IS_DEV && hint && <p className="mt-4 text-xs text-dim">Dev only: {hint}</p>}
      </div>
    </div>
  )
}

/** Renders the player when a video file is set. Without one, shows a placeholder in development and nothing in production. */
export function VideoSlot({ video }: { video: VideoAsset }) {
  if (video.src) return <Player video={video} />
  if (!SHOW_PLACEHOLDERS) return null
  return <MediaPlaceholder label={video.title} hint="add the file to public/videos and set `src` for this project in src/content/work.ts" />
}
