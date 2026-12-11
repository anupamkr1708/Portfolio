'use client'

import { motion } from 'framer-motion'
import styles from './SystemReadout.module.css'

const readouts = [
  { label: 'SYSTEM', value: 'ONLINE', dot: true },
  { label: 'RAG ENGINE', value: 'ACTIVE' },
  { label: 'RETRIEVAL', value: 'HYBRID' },
]

export function SystemReadout() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {readouts.map((item, i) => (
        <motion.div
          key={item.label}
          className={styles.row}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.8 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.label}>{item.label}</span>
          <span className={styles.value}>
            {item.dot && <span className={styles.dot} />}
            {item.value}
          </span>
        </motion.div>
      ))}
    </div>
  )
}
