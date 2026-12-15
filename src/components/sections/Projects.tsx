import { otherProjects } from '@/content/work'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FlowCover } from '@/components/ui/FlowCover'
import { ExternalIcon } from '@/components/ui/Icons'
import { ProjectDetail } from '@/components/ui/ProjectDetail'

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24 md:py-32">
      <div className="page">
        <SectionHeader title="Explore other projects" />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {otherProjects.map((p) => (
            <article key={p.title} className="group flex flex-col">
              <div className="surface overflow-hidden">
                <FlowCover id={p.flow} />
              </div>
              <h3 className="mt-6 text-2xl">{p.title}</h3>
              <p className="mt-1 text-sm text-dim">{p.tag}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              <p className="mt-3 text-xs text-dim">{p.stack.join('  ·  ')}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <ProjectDetail project={p} />
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-bone">
                    Demo <ExternalIcon />
                  </a>
                )}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-muted">
                  Source <ExternalIcon />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
