'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { RevealItem, RevealText } from '@/components/shared/RevealText'

const experiences = [
  {
    title: 'Freelance AI Engineer',
    organization: 'Independent Contractor',
    location: 'Remote',
    date: 'Apr 2026 – Present',
    bullets: [
      'Built multi-domain RAG retrieval systems for legal and enterprise knowledge bases using LangChain and FAISS, raising benchmark retrieval accuracy from 71% to 88% across a 25K+ document corpus.',
      'Designed multilingual AI voice agents spanning 4 Indian languages, integrating voice AI, the WhatsApp Business API, and CRM workflows to automate scheduling and client follow-ups end-to-end.',
    ],
    stack: ['LangChain', 'FAISS', 'WhatsApp Business API', 'Voice AI', 'CRM Workflows'],
    responsibilities: [
      'Own architecture and delivery for multi-domain retrieval systems',
      'Design and evaluate retrieval benchmarks against production queries',
      'Build voice-agent workflows across four languages end-to-end',
    ],
    outcomes: [
      'Retrieval accuracy raised from a 71% to 88% benchmark',
      'Legal / enterprise corpus scaled to 25K+ documents',
      '4-language voice-agent workflow shipped to production',
    ],
  },
  {
    title: 'AI Engineer — Applied AI & Backend Systems',
    organization: 'Yahweh Innovations — AI Solutions & Consulting',
    location: 'Remote',
    date: 'Apr 2025 – Dec 2025',
    bullets: [
      'Owned end-to-end delivery of production RAG knowledge platforms for 5 enterprise clients, automating support and onboarding for 10K+ monthly AI requests.',
      'Engineered multi-service FastAPI backends on AWS with Docker and Redis, adding async processing and CI/CD automation that doubled deployment throughput and cut release cycles to minutes.',
      'Delivered an AI document-intelligence pipeline for lease audits, achieving 94.6%+ accuracy across 150+ documents and trimming turnaround time to 15 minutes.',
    ],
    stack: ['FastAPI', 'AWS', 'Docker', 'Redis', 'CI/CD'],
    responsibilities: [
      'End-to-end ownership of production RAG platforms for enterprise clients',
      'Backend architecture across multi-service FastAPI systems',
      'Document-intelligence pipeline design for lease-audit workflows',
    ],
    outcomes: [
      '10K+ monthly AI requests served across 5 enterprise clients',
      'Deployment throughput doubled; release cycles cut to minutes',
      '94.6%+ document audit accuracy, turnaround cut to 15 minutes',
    ],
  },
]

function ExperienceRow({ exp, index }: { exp: (typeof experiences)[number]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <RevealItem delay={index * 0.08}>
      <div className="border-b border-border py-10 first:pt-0 md:py-14">
        <div className="grid grid-cols-12 gap-y-4 md:gap-x-8">
          <div className="col-span-12 md:col-span-3">
            <span className="u-label text-muted">{exp.date}</span>
          </div>

          <div className="col-span-12 md:col-span-9">
            <h3 className="font-display text-2xl font-bold text-text md:text-3xl">{exp.title}</h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-accent">
              {exp.organization}
            </p>
            <p className="mt-1 text-sm text-subtle">{exp.location}</p>

            <ul className="mt-6 space-y-3">
              {exp.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="mt-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-text transition-colors hover:text-accent"
              aria-expanded={open}
            >
              Technical details
              <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                <ChevronDown size={14} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 grid grid-cols-1 gap-8 border-t border-border pt-6 sm:grid-cols-3">
                    <div>
                      <h4 className="u-label mb-3 text-subtle">Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border-bright px-3 py-1 text-xs text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="u-label mb-3 text-subtle">Responsibilities</h4>
                      <ul className="space-y-2 text-sm text-muted">
                        {exp.responsibilities.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="u-label mb-3 text-subtle">Outcomes</h4>
                      <ul className="space-y-2 text-sm text-muted">
                        {exp.outcomes.map((item) => (
                          <li key={item}>{item}</li>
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
    </RevealItem>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="u-container">
        <RevealItem>
          <span className="u-label text-accent">03 / Experience</span>
        </RevealItem>
        <RevealText
          as="h2"
          className="mt-4 mb-14 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold tracking-tight text-text md:mb-20"
        >
          Where I&apos;ve built
        </RevealText>

        <div>
          {experiences.map((exp, index) => (
            <ExperienceRow key={exp.title} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
