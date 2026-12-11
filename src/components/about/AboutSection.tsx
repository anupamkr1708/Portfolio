'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { RevealText, RevealItem } from '@/components/shared/RevealText'

const buildAreas = [
  {
    title: 'RAG Systems',
    detail: 'Hybrid retrieval, reranking, and citation-grounded generation over real document corpora.',
  },
  {
    title: 'Agentic Workflows',
    detail: 'Multi-step reasoning and tool-use pipelines designed to fail predictably, not silently.',
  },
  {
    title: 'AI Document Systems',
    detail: 'Extraction and audit pipelines built for accuracy against real, messy source documents.',
  },
  {
    title: 'Backend Infrastructure',
    detail: 'FastAPI services, async processing, and deployment pipelines that carry production traffic.',
  },
  {
    title: 'Evaluation / Observability',
    detail: 'RAGAS-based evaluation, tracing, and monitoring so system quality is measured, not assumed.',
  },
]

const philosophy = [
  'Problem',
  'System decomposition',
  'Retrieval / reasoning',
  'Evaluation',
  'Infrastructure',
  'Observability',
  'Iteration',
]

export function AboutSection() {
  const [activeArea, setActiveArea] = useState<number | null>(null)

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="u-container">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-12">
          <div className="col-span-12 md:col-span-3">
            <div className="sticky top-28 flex items-center gap-3 md:flex-col md:items-start md:gap-4">
              <span className="u-label text-accent">01</span>
              <span className="u-label">About</span>
              <span className="hidden h-16 w-px bg-border-bright md:block" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <RevealText
              as="h2"
              className="font-display text-[clamp(1.85rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text"
            >
              AI Engineer building systems that retrieve, reason, and act reliably.
            </RevealText>

            <div className="mt-10 max-w-narrow space-y-5 text-[17px] leading-relaxed text-muted">
              <RevealItem>
                <p>
                  I&apos;m Anupam Kumar, an AI Engineer and Computer Science graduate from{' '}
                  <span className="font-medium text-text">IIITM Gwalior (&apos;25)</span>, working at
                  the intersection of applied AI and backend engineering &mdash; RAG, agentic
                  workflows, computer vision, and the infrastructure that takes them from demo to
                  production.
                </p>
              </RevealItem>
              <RevealItem delay={0.08}>
                <p>
                  I&apos;ve built production RAG platforms for enterprise clients across legal, real
                  estate, and knowledge-management domains, engineered FastAPI backends on AWS with
                  Docker and Redis, and shipped document-intelligence pipelines that process real
                  documents at high accuracy &mdash; systems tested against real usage, not just
                  benchmarks.
                </p>
              </RevealItem>
              <RevealItem delay={0.16}>
                <p>
                  I build around retrieval quality, evaluation, latency, reliability, and
                  deployment &mdash; not just model output.
                </p>
              </RevealItem>
            </div>

            {/* WHAT I BUILD */}
            <div className="mt-16">
              <RevealItem>
                <h3 className="u-label mb-6 text-muted">What I Build</h3>
              </RevealItem>

              <div className="divide-y divide-border border-t border-b border-border">
                {buildAreas.map((area, i) => (
                  <RevealItem key={area.title} delay={i * 0.04}>
                    <button
                      type="button"
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                      onMouseEnter={() => setActiveArea(i)}
                      onMouseLeave={() => setActiveArea(null)}
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                        <span className="font-display text-lg font-semibold text-text transition-colors duration-fast md:text-xl">
                          {area.title}
                        </span>
                      </div>

                      <motion.span
                        initial={false}
                        animate={{
                          opacity: activeArea === i ? 1 : 0,
                          x: activeArea === i ? 0 : 12,
                        }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="hidden max-w-xs text-right text-sm text-muted md:block"
                      >
                        {area.detail}
                      </motion.span>

                      <span className="block text-sm text-muted md:hidden">{area.detail}</span>
                    </button>
                  </RevealItem>
                ))}
              </div>
            </div>

            {/* HOW I THINK */}
            <div className="mt-20">
              <RevealItem>
                <h3 className="u-label mb-8 text-muted">How I Think</h3>
              </RevealItem>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-4">
                {philosophy.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <RevealItem delay={i * 0.06}>
                      <span className="rounded-full border border-border-bright px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-text">
                        {step}
                      </span>
                    </RevealItem>
                    {i < philosophy.length - 1 && (
                      <span className="font-mono text-sm text-subtle">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
