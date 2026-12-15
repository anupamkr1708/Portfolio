'use client'

import { useState } from 'react'
import type { Slide } from '@/content/work'
import { ArrowIcon } from './Icons'
import { Modal } from './Modal'
import { SlideViewer } from './SlideViewer'

/** A full-width button under a project's main diagram that opens every architecture diagram as a slide viewer. */
export function DiagramGallery({ title, summary, slides }: { title: string; summary: string; slides: Slide[] }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group mt-4 flex w-full items-center justify-between gap-6 rounded border border-line px-5 py-4 text-left transition-colors hover:border-line-strong"
      >
        <span>
          <span className="block font-serif text-lg text-bone">Explore all {slides.length} architecture diagrams</span>
          <span className="mt-0.5 block text-sm text-muted">{summary}</span>
        </span>
        <ArrowIcon className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-bone" />
      </button>

      <Modal open={open} onClose={() => setOpen(false)} label={title} className="h-[94vh] w-[96vw]">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
            <h3 className="text-2xl">{title}</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="shrink-0 rounded-full bg-bone px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-white"
            >
              Close
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto p-5">
            <SlideViewer slides={slides} />
          </div>
        </div>
      </Modal>
    </>
  )
}
