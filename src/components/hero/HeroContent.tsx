'use client'

import { motion } from 'framer-motion'
import { SectionTag } from '@/components/shared/SectionTag'
import styles from './HeroContent.module.css'

export function HeroContent() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className={styles.content}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <SectionTag text="AI & PLATFORM ENGINEER" />
      </motion.div>

      <div className={styles.nameContainer}>
        <motion.h1
          className={styles.nameAnupam}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.8,
            ease: 'easeOut',
          }}
        >
          ANUPAM
        </motion.h1>

        <motion.h1
          className={styles.nameKumar}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 1,
            ease: 'easeOut',
          }}
        >
          Kumar
        </motion.h1>
      </div>

      <motion.div
        className={styles.specialization}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: 1.4,
        }}
      >
        Backend Engineering • AGENTIC AI • RAG • PRODUCTION AI
      </motion.div>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 1.7,
        }}
      >
       Building production-ready AI platforms that combine LLMs, retrieval systems, observability, and scalable backend infrastructure to solve real-world business problems
      </motion.p>

      <motion.div
        className={styles.trustLine}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.6,
          delay: 1.9,
        }}
      >
        IIITM Gwalior &apos;25 • Former AI Engineer at Yahweh Innovations
      </motion.div>

      <motion.div
        className={styles.ctaRow}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 2,
        }}
      >
        <motion.button
          className={styles.ctaPrimary}
          onClick={() => scrollToSection('projects')}
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.95,
          }}
        >
          Explore Projects
        </motion.button>

        <motion.a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaGhost}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          View Resume ↗
        </motion.a>
      </motion.div>
    </div>
  )
}