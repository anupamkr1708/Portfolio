'use client'

import { GlassCard } from '@/components/shared/GlassCard'
import { CountUp } from '@/components/shared/CountUp'
import { FadeUp } from '@/components/shared/FadeUp'
import styles from './StatsGrid.module.css'

const stats = [
  { value: 10, suffix: 'K+', label: 'Monthly API Requests', color: 'var(--c-green)' },
  { value: 7, suffix: '+', label: 'Months Production AI', color: 'var(--c-blue)' },
  { value: 55, suffix: '%', label: 'Manual Effort Reduced', color: 'var(--c-accent)' },
  { value: 95, suffix: '%+', label: 'OCR Accuracy', color: 'var(--c-teal)' },
  { value: 500, suffix: '+', label: 'DSA Problems Solved', color: 'var(--c-purple)' },
  { value: 2, suffix: '×', label: 'SaaS Performance Gain', color: 'var(--c-accent2)' },
  { value: 200, suffix: '+', label: 'Students Mentored', color: 'var(--c-blue)' },
  { value: 500, suffix: '+', label: 'Community Members', color: 'var(--c-teal)' },
]

export function StatsGrid() {
  return (
    <div className={styles.grid}>
      {stats.map((stat, index) => (
        <FadeUp key={stat.label} delay={index * 0.08}>
          <GlassCard hover>
            <div className={styles.widget}>
              <div className={styles.value} style={{ color: stat.color }}>
                <CountUp value={stat.value} duration={2000} />
                <span className={styles.suffix}>{stat.suffix}</span>
              </div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          </GlassCard>
        </FadeUp>
      ))}
    </div>
  )
}
