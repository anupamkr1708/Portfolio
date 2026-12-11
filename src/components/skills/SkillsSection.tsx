'use client'

import { RevealItem, RevealText } from '@/components/shared/RevealText'

const toolkit = [
  {
    category: 'AI / ML Systems',
    description: 'LLM orchestration, retrieval, agentic workflows, and evaluation.',
    tags: ['LangChain', 'LangGraph', 'CrewAI', 'FAISS', 'Pinecone', 'Hybrid Retrieval', 'RAGAS', 'PyTorch'],
  },
  {
    category: 'Backend',
    description: 'APIs and async services that carry real production traffic.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'SQLAlchemy', 'WebSockets'],
  },
  {
    category: 'Infrastructure',
    description: 'Deployment, CI/CD, and the observability stack behind it.',
    tags: ['Docker', 'AWS', 'Nginx', 'GitHub Actions', 'Prometheus', 'Grafana', 'MLflow'],
  },
  {
    category: 'Frontend / Product Engineering',
    description: 'The tools this site itself is built with.',
    tags: ['Next.js', 'React', 'TypeScript', 'Three.js', 'GSAP', 'Framer Motion'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-border py-24 md:py-32">
      <div className="u-container">
        <div className="mb-16 md:mb-20">
          <RevealItem>
            <span className="u-label text-accent">04 / Systems</span>
          </RevealItem>
          <RevealText
            as="h2"
            className="mt-4 font-display text-[clamp(1.85rem,4vw,3.25rem)] font-bold tracking-tight text-text"
          >
            Engineering toolkit
          </RevealText>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2">
          {toolkit.map((group, i) => (
            <RevealItem key={group.category} delay={i * 0.06}>
              <div className="border-t border-border-bright pt-6">
                <h3 className="font-display text-xl font-semibold text-text">{group.category}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted transition-colors duration-fast hover:border-accent/40 hover:text-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </div>
    </section>
  )
}
