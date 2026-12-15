'use client'

import { useId, useState } from 'react'
import type { OtherProject } from '@/content/work'
import { IS_DEV, SHOW_PLACEHOLDERS } from '@/content/flags'
import { Modal } from './Modal'
import { SlideViewer } from './SlideViewer'
import { MediaPlaceholder, VideoSlot } from './VideoSlot'

const tabs = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'video', label: 'Walkthrough' },
] as const

/** Architecture diagram and walkthrough video for a project, opened from its card so the page itself stays short. */
export function ProjectDetail({ project }: { project: OtherProject }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<(typeof tabs)[number]['id']>('architecture')
  const uid = useId()

  const hasDiagram = project.architecture.length > 0
  const hasVideo = Boolean(project.video.src)
  if (!hasDiagram && !hasVideo && !SHOW_PLACEHOLDERS) return null

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setTab(hasDiagram || !hasVideo ? 'architecture' : 'video')
          setOpen(true)
        }}
        className="link text-sm text-bone"
      >
        Architecture and walkthrough
      </button>

      <Modal open={open} onClose={() => setOpen(false)} label={`${project.title}: architecture and walkthrough`} className="h-[94vh] w-[96vw]">
        <div className="flex h-full flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
            <div>
              <h3 className="text-2xl">{project.title}</h3>
              <p className="mt-0.5 text-sm text-muted">{project.tag}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="shrink-0 rounded-full bg-bone px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-white"
            >
              Close
            </button>
          </div>

          <div role="tablist" aria-label="Project media" className="flex gap-1.5 px-5 pt-4">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`${uid}-${t.id}-tab`}
                aria-selected={tab === t.id}
                aria-controls={`${uid}-${t.id}-panel`}
                onClick={() => setTab(t.id)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  tab === t.id ? 'border-bone bg-bone text-ink' : 'border-line text-muted hover:border-line-strong hover:text-bone'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="min-h-0 flex-1 overflow-auto p-5">
            {tab === 'architecture' ? (
              <div role="tabpanel" id={`${uid}-architecture-panel`} aria-labelledby={`${uid}-architecture-tab`}>
                {hasDiagram ? (
                  <SlideViewer slides={project.architecture} />
                ) : (
                  <MediaPlaceholder label="Architecture diagrams" hint="add slides to `architecture` for this project in src/content/work.ts" />
                )}
              </div>
            ) : (
              <div role="tabpanel" id={`${uid}-video-panel`} aria-labelledby={`${uid}-video-tab`} className="mx-auto max-w-4xl">
                <VideoSlot video={project.video} />
                <p className="mt-4 text-sm text-muted">{project.video.caption}</p>
                {IS_DEV && !hasVideo && <span className="sr-only">Video not added yet</span>}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  )
}
