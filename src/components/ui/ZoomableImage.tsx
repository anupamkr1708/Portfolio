'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Modal } from './Modal'

interface Props {
  src: string
  alt: string
  width: number
  height: number
  sizes?: string
  className?: string
}

/** An image that opens full-screen on click, with a fit / actual-size toggle so dense diagrams can be read. */
export function ZoomableImage({ src, alt, width, height, sizes, className }: Props) {
  const [open, setOpen] = useState(false)
  const [actual, setActual] = useState(false)
  const close = () => {
    setOpen(false)
    setActual(false)
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Enlarge: ${alt}`} className="group relative block w-full cursor-zoom-in">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={className} />
        <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-line bg-ink/80 px-3 py-1 text-xs text-muted opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Click to enlarge
        </span>
      </button>

      <Modal open={open} onClose={close} label={alt} className="h-[94vh] w-[96vw]">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
            <p className="truncate text-sm text-muted">{alt}</p>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => setActual((v) => !v)}
                className="rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-line-strong hover:text-bone"
              >
                {actual ? 'Fit to screen' : 'Actual size'}
              </button>
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-bone px-3 py-1 text-xs font-medium text-ink transition-colors hover:bg-white"
              >
                Close
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-3">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              style={actual ? { width, maxWidth: 'none', height: 'auto' } : { width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        </div>
      </Modal>
    </>
  )
}
