'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { RevealItem, RevealText } from '@/components/shared/RevealText'
import { ArchitectureDiagram } from '@/components/shared/ArchitectureDiagram'
import { aetherCV } from './projectsData'

export function AetherCVCaseStudy() {
  const [openModule, setOpenModule] = useState<string>('architecture')

  return (
    <div id="project-aethercv" className="scroll-mt-32 pb-4">
      <RevealItem>
        <span className="u-label text-accent">01 / Flagship System</span>
      </RevealItem>

      <RevealText
        as="h3"
        className="mt-3 font-display text-[clamp(2.25rem,5.5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-text"
      >
        {aetherCV.title}
      </RevealText>

      <RevealItem delay={0.06}>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          {aetherCV.role}
        </p>
        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">{aetherCV.summary}</p>
      </RevealItem>

      <RevealItem delay={0.12}>
        <div
          data-cursor="view"
          className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border-bright bg-panel"
        >
          <Image
            src={aetherCV.image}
            alt="AetherCV interface — evidence-grounded research agent"
            fill
            sizes="100vw"
            priority={false}
            className="object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
        </div>
      </RevealItem>

      <RevealItem delay={0.16}>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          {aetherCV.liveUrl && (
            <a
              href={aetherCV.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="open"
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-text transition-colors hover:text-accent"
            >
              Live Demo <ExternalLink size={12} />
            </a>
          )}
          {aetherCV.githubUrl && (
            <a
              href={aetherCV.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="github"
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-muted transition-colors hover:text-text"
            >
              <FaGithub size={13} /> Source
            </a>
          )}
        </div>
      </RevealItem>

      <div className="mt-16 grid grid-cols-12 gap-y-10 md:gap-x-12">
        <div className="col-span-12 md:col-span-4">
          <RevealItem>
            <h4 className="u-label mb-6 text-subtle">System Pipeline</h4>
            <ArchitectureDiagram steps={aetherCV.pipeline} />
          </RevealItem>

          <RevealItem delay={0.1}>
            <h4 className="u-label mb-4 mt-12 text-subtle">Stack</h4>
            <div className="flex flex-wrap gap-2">
              {aetherCV.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </RevealItem>
        </div>

        <div className="col-span-12 md:col-span-8">
          <h4 className="u-label mb-4 text-subtle">Technical Story</h4>
          <div className="divide-y divide-border border-t border-b border-border">
            {aetherCV.modules.map((mod) => {
              const isOpen = openModule === mod.id
              return (
                <div key={mod.id}>
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? '' : mod.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-semibold text-text">
                      {mod.title}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-muted"
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6">
                          <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                            {mod.body}
                          </p>

                          {mod.chips && (
                            <div className="mt-4 flex flex-wrap gap-2">
                              {mod.chips.map((chip) => (
                                <span
                                  key={chip}
                                  className="rounded-full border border-border-bright px-3 py-1 font-mono text-[11px] text-text"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}

                          {mod.stats && (
                            <div className="mt-6 flex flex-wrap gap-10">
                              {mod.stats.map((stat) => (
                                <div key={stat.label}>
                                  <div className="font-display text-2xl font-bold tabular-nums text-text">
                                    {stat.value}
                                  </div>
                                  <div className="u-label mt-1 text-subtle">{stat.label}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
