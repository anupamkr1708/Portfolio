'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { ExternalLink } from 'lucide-react'
import { RevealItem } from '@/components/shared/RevealText'
import { ArchitectureDiagram } from '@/components/shared/ArchitectureDiagram'
import type { ChapterProject } from './projectsData'

export function ProjectChapter({
  project,
  reverse = false,
}: {
  project: ChapterProject
  reverse?: boolean
}) {
  const [open, setOpen] = useState(false)

  return (
    <div id={`project-${project.slug}`} className="scroll-mt-32 border-t border-border py-20 md:py-28">
      <div
        className={`grid grid-cols-12 gap-y-10 md:gap-x-10 ${reverse ? 'md:[direction:rtl]' : ''}`}
      >
        <div className={`col-span-12 md:col-span-6 ${reverse ? 'md:[direction:ltr]' : ''}`}>
          <RevealItem>
            <div
              data-cursor="view"
              className="group relative aspect-[4/3] overflow-hidden rounded-lg border border-border bg-panel"
            >
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.035 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-mono text-[11px] tracking-[0.1em] text-subtle">
                {project.index}
              </span>
            </div>
          </RevealItem>
        </div>

        <div className={`col-span-12 md:col-span-6 ${reverse ? 'md:[direction:ltr]' : ''}`}>
          <RevealItem>
            <span className="u-label text-accent">{project.index}</span>
            <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {project.tagline}
            </p>
          </RevealItem>

          <RevealItem delay={0.06}>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
              {project.description}
            </p>
          </RevealItem>

          <RevealItem delay={0.1}>
            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-3xl font-bold tabular-nums text-text">
                {project.metric.value}
              </span>
              <span className="u-label mb-1 text-subtle">{project.metric.label}</span>
            </div>
          </RevealItem>

          <RevealItem delay={0.14}>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 6 && (
                <span className="rounded-full border border-border px-3 py-1 text-xs text-subtle">
                  +{project.tech.length - 6}
                </span>
              )}
            </div>
          </RevealItem>

          <RevealItem delay={0.18}>
            <div className="mt-6 flex items-center gap-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="open"
                  className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-text transition-colors hover:text-accent"
                >
                  Live Demo <ExternalLink size={12} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="github"
                  className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-muted transition-colors hover:text-text"
                >
                  <FaGithub size={13} /> Source
                </a>
              )}

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="ml-auto flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted transition-colors hover:text-text"
                aria-expanded={open}
              >
                Technical details
                <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronDown size={13} />
                </motion.span>
              </button>
            </div>
          </RevealItem>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2">
                  <div>
                    <h4 className="u-label mb-4 text-subtle">Pipeline</h4>
                    <ArchitectureDiagram steps={project.pipeline} />
                  </div>
                  <div>
                    <h4 className="u-label mb-4 text-subtle">Key Achievements</h4>
                    <ul className="space-y-3">
                      {project.achievements.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
