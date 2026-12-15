'use client'

import { useId, useState } from 'react'
import { caseStudies, type CaseStudy } from '@/content/work'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Showcase } from '@/components/ui/Showcase'
import { VideoSlot } from '@/components/ui/VideoSlot'
import { DiagramGallery } from '@/components/ui/DiagramGallery'
import { SHOW_PLACEHOLDERS } from '@/content/flags'
import { ExternalIcon } from '@/components/ui/Icons'

function Study({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false)
  const uid = useId()

  return (
    <article id={study.id} className="scroll-mt-24 py-12 first:pt-0 md:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex flex-col lg:col-span-5">
          <h3 className="text-4xl md:text-5xl">{study.title}</h3>
          <p className="mt-3 text-lg text-muted">{study.kicker}</p>
          <p className="mt-5 leading-relaxed text-bone/85">{study.summary}</p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-line py-5">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-serif text-3xl tabular-nums text-bone md:text-4xl">{m.value}</dd>
                <p aria-hidden="true" className="mt-1 text-xs leading-snug text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-dim">{study.metricsNote}</p>

          <p className="mt-6 text-sm text-dim">{study.stack.join('  ·  ')}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {study.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`link inline-flex items-center gap-1.5 text-sm ${i === 0 ? 'text-bone' : 'text-muted'}`}
              >
                {l.label}
                <ExternalIcon />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Showcase panels={study.panels} address={study.address} title={study.title} />
          {study.gallery && <DiagramGallery title={study.gallery.title} summary={study.gallery.summary} slides={study.gallery.slides} />}
        </div>
      </div>

      {(study.video.src || SHOW_PLACEHOLDERS) && (
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h4 className="font-serif text-2xl text-bone md:text-3xl">{study.video.title}</h4>
            <p className="mt-3 leading-relaxed text-muted">{study.video.caption}</p>
          </div>
          <div className="lg:col-span-8">
            <VideoSlot video={study.video} />
          </div>
        </div>
      )}

      <div className="mt-12 border-t border-line">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${uid}-decisions`}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-center justify-between py-5 text-left"
        >
          <span className="font-serif text-xl text-bone transition-colors group-hover:text-white">Engineering decisions</span>
          <span aria-hidden="true" className="relative h-4 w-4 text-muted transition-colors group-hover:text-bone">
            <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
            <span className={`absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 ${open ? 'scale-y-0' : ''}`} />
          </span>
        </button>

        <div id={`${uid}-decisions`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden" inert={!open}>
            <div className="grid gap-x-12 gap-y-7 pb-4 pt-2 md:grid-cols-2">
              {study.decisions.map((d) => (
                <div key={d.title}>
                  <h4 className="font-serif text-xl leading-snug text-bone">{d.title}</h4>
                  <p className="mt-2 leading-relaxed text-muted">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 py-24 md:py-32">
      <div className="page">
        <SectionHeader title="Selected work" />
        <div className="divide-y divide-line">
          {caseStudies.map((s) => (
            <Study key={s.id} study={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
