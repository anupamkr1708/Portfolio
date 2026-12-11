'use client'

import { RevealItem, RevealText } from '@/components/shared/RevealText'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ProjectRail } from './ProjectRail'
import { AetherCVCaseStudy } from './AetherCVCaseStudy'
import { ProjectChapter } from './ProjectChapter'
import { chapterProjects } from './projectsData'

const railItems = [
  { slug: 'aethercv', index: '01', title: 'AetherCV' },
  ...chapterProjects.map((p) => ({ slug: p.slug, index: p.index, title: p.title })),
]

const projectSectionIds = railItems.map((item) => `project-${item.slug}`)

export function ProjectsSection() {
  const reducedMotion = useReducedMotion()

  // Deterministic: whichever project section's rect actually contains the
  // anchor line is the active one. Project chapters are stacked with no
  // gaps, so exactly one is active anywhere inside the projects section.
  const activeId = useScrollSpy({ ids: projectSectionIds, anchor: 0.35 })
  const activeSlug = activeId ? activeId.replace('project-', '') : 'aethercv'

  const handleSelect = (slug: string) => {
    document
      .getElementById(`project-${slug}`)
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="u-container">
        <div className="mb-16 md:mb-24">
          <RevealItem>
            <span className="u-label text-accent">Selected Work</span>
          </RevealItem>
          <RevealText
            as="h2"
            className="mt-4 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-text"
          >
            Engineering case studies
          </RevealText>
          <RevealItem delay={0.1}>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
              Production AI systems I&apos;ve designed, built, evaluated, and deployed.
            </p>
          </RevealItem>
        </div>

        <div className="grid grid-cols-12 gap-x-12">
          <div className="col-span-12 md:col-span-2">
            <ProjectRail items={railItems} activeSlug={activeSlug} onSelect={handleSelect} />
          </div>

          <div className="col-span-12 md:col-span-10">
            <AetherCVCaseStudy />

            {chapterProjects.map((project, i) => (
              <ProjectChapter key={project.slug} project={project} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
