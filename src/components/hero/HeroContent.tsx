'use client'

import { motion } from 'framer-motion'
import { SectionTag } from '@/components/shared/SectionTag'
import styles from './HeroContent.module.css'

export function HeroContent() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={styles.content}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <SectionTag text="AI ENGINEER" />
      </motion.div>

      <div className={styles.nameContainer}>
        <motion.h1
          className={styles.name}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Anupam Kumar
        </motion.h1>
      </div>

      <motion.p
        className={styles.headline}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        Building systems that retrieve, reason &amp; act.
      </motion.p>

      <motion.div
        className={styles.specialization}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        Production AI · RAG · Agentic Systems · Backend Infrastructure
      </motion.div>

      <motion.div
        className={styles.trustLine}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.3 }}
      >
        IIITM Gwalior &apos;25 &middot; AI Engineer, Freelance &mdash; previously Yahweh Innovations
      </motion.div>

      <motion.div
        className={styles.ctaRow}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <button
          type="button"
          className={styles.ctaPrimary}
          onClick={() => scrollToSection('projects')}
          data-cursor="link"
        >
          View Selected Work
        </button>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaGhost}
          data-cursor="link"
        >
          Download Resume ↗
        </a>
      </motion.div>
    </div>
  )
}
