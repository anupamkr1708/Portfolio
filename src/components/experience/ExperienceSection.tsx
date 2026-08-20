'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    title: 'Freelance AI Engineer',
    organization: 'Independent Contractor',
    location: 'Remote',
    date: 'Apr 2026 – Present',
    color: '#e8622a',
    bullets: [
      'Built multi-domain RAG retrieval systems for legal and enterprise knowledge bases using LangChain and FAISS, raising benchmark retrieval accuracy from 71% to 88% across a 25K+ document corpus.',
      'Designed multilingual AI voice agents spanning 4 Indian languages, integrating voice AI, the WhatsApp Business API, and CRM workflows to automate scheduling and client follow-ups end-to-end.',
    ],
  },
  {
    title: 'AI Engineer — Applied AI & Backend Systems',
    organization: 'Yahweh Innovations — AI Solutions & Consulting',
    location: 'Remote',
    date: 'Apr 2025 – Dec 2025',
    color: '#14b8a6',
    bullets: [
      'Owned end-to-end delivery of production RAG knowledge platforms for 5 enterprise clients, automating support and onboarding for 10K+ monthly AI requests.',
      'Engineered multi-service FastAPI backends on AWS with Docker and Redis, adding async processing and CI/CD automation that doubled deployment throughput and cut release cycles to minutes.',
      'Delivered an AI document-intelligence pipeline for lease audits, achieving 94.6%+ accuracy across 150+ documents and trimming turnaround time to 15 minutes.',
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white mb-16 flex items-center gap-4 uppercase tracking-widest"
        >
          <span className="w-2 md:w-3 h-10 md:h-12 bg-gradient-to-r from-[#e8622a] to-[#f5a623] block rounded-r-lg" />
          EXPERIENCE
        </motion.h2>

        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-8">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="relative pl-8 md:pl-12 mb-12"
            >
              <div
                className="absolute w-5 h-5 rounded-full z-10 -left-[11px] top-2"
                style={{
                  backgroundColor: exp.color,
                  boxShadow: `0 0 20px ${exp.color}80`,
                  border: '3px solid #030305',
                }}
              />

              <div className="backdrop-blur-md rounded-2xl p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all duration-300">

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">

                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                      {exp.title}
                    </h3>

                    <p
                      className="mt-2 text-sm uppercase tracking-[0.18em] font-semibold"
                      style={{ color: exp.color }}
                    >
                      {exp.organization}
                    </p>

                    <p className="text-gray-500 text-sm mt-2">
                      {exp.location}
                    </p>
                  </div>

                  <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 text-gray-400 text-sm whitespace-nowrap">
                    {exp.date}
                  </div>

                </div>

                <ul className="space-y-4">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex gap-4 text-gray-300 leading-relaxed"
                    >
                      <span
                        className="mt-1 shrink-0"
                        style={{ color: exp.color }}
                      >
                        ✦
                      </span>

                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}