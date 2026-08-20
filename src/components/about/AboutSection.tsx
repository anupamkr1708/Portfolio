'use client'

import { motion } from 'framer-motion'

const technologies = [
  'Backend Engineering',
  'Agentic AI',
  'Graph-RAG',
  'Multi-Agent Systems',
  'LangGraph',
  'Knowledge Graphs',
  'FastAPI',
  'Computer Vision',
  'MLOps',
  'Neo4j',
  'Vector Search',
  'AWS',
  'Docker',
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white mb-16 flex items-center gap-4 uppercase tracking-widest"
        >
          <span className="w-2 md:w-3 h-10 md:h-12 bg-gradient-to-r from-[#e8622a] to-[#f5a623] block rounded-r-lg" />
          ABOUT
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="
            backdrop-blur-md
            rounded-2xl
            p-8
            md:p-12
            border
            border-white/10
          "
        >
          <h3 className="text-2xl md:text-4xl font-bold text-white leading-relaxed mb-8">
            AI Engineer building systems that{' '}
            <span className="text-[#e8622a]">
              retrieve, reason, and act reliably
            </span>
            .
          </h3>

          <div className="space-y-6 text-lg text-gray-400 leading-relaxed">

            <p>
              I&apos;m Anupam Kumar, an AI Engineer and Computer Science
              graduate from{' '}
              <span className="text-white font-semibold">
                IIITM Gwalior (&apos;25)
              </span>
              , working at the intersection of{' '}
              <span className="text-white font-semibold">
                applied AI and backend engineering
              </span>{' '}
              — RAG, agentic workflows, computer vision, and the
              infrastructure that takes them from demo to production.
            </p>

            <p>
              I&apos;ve built{' '}
              <span className="text-white font-semibold">
                production RAG platforms
              </span>{' '}
              for enterprise clients across legal, real estate, and
              knowledge-management domains, engineered FastAPI backends on
              AWS with Docker and Redis, and shipped document-intelligence
              pipelines that process real documents at high accuracy —
              systems tested against real usage, not just benchmarks.
            </p>

            <p>
              I take on problems slightly beyond what I already know, break
              them, and come back understanding them properly — because
              that&apos;s how reliable systems get built.
            </p>

          </div>

          <div className="mt-10">
            <h4 className="text-sm uppercase tracking-[0.25em] text-gray-500 mb-5">
              Core Areas
            </h4>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    border
                    border-white/10
                    bg-white/5
                    text-gray-300
                    hover:border-[#e8622a]/40
                    hover:text-white
                    transition-all
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}