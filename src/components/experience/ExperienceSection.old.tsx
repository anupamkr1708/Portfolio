'use client'

import { motion } from 'framer-motion'
import { SectionTag } from '@/components/shared/SectionTag'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { FadeUp } from '@/components/shared/FadeUp'
import styles from './ExperienceSection.module.css'

const experiences = [
  {
    position: 'Independent AI Engineer',
    organization: 'Specialization',
    duration: '2024 - Present',
    achievements: [
      'Graph-RAG Systems: 0% hallucination, 94% context recall',
      'Agentic AI: Multi-agent orchestration with LangGraph',
      'Production Infrastructure: Full observability with Prometheus/Grafana',
      'SaaS Engineering: Multi-tenant platforms with 99.9% uptime',
    ],
  },
  {
    position: 'B.Tech Computer Science',
    organization: 'IIITM Gwalior',
    duration: '2021 - 2025',
    achievements: [
      'Specialized in AI/ML systems and production engineering',
      'Built 4 production-grade AI projects with measurable impact',
      'Research focus: Graph-RAG, Agentic AI, and MLOps',
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <FadeUp>
          <SectionTag text="EXPERIENCE" />
        </FadeUp>

        <FadeUp delay={0.1}>
          <SectionHeading>Career Timeline</SectionHeading>
        </FadeUp>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <FadeUp key={index} delay={0.2 + index * 0.1}>
              <motion.div
                className={styles.timelineItem}
                whileHover={{ x: 8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={styles.marker} />
                <div className={styles.content}>
                  <div className={styles.header}>
                    <h3 className={styles.position}>{exp.position}</h3>
                    <span className={styles.duration}>{exp.duration}</span>
                  </div>
                  <p className={styles.organization}>{exp.organization}</p>
                  <ul className={styles.achievements}>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
