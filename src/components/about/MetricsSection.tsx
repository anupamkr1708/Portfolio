'use client'

import { RevealItem, RevealText } from '@/components/shared/RevealText'
import { MetricNumber } from '@/components/shared/MetricNumber'
import styles from './MetricsSection.module.css'

const metrics = [
  { value: 10, suffix: 'K+', label: 'Monthly AI Requests' },
  { value: 5, label: 'Enterprise Clients Served' },
  { value: 25, suffix: 'K+', label: 'Document Corpus (Legal / Enterprise RAG)' },
  { value: 88, suffix: '%', label: 'Retrieval Benchmark', sublabel: 'up from a 71% baseline' },
  { value: 94, suffix: '%', label: 'RAGAS Context Recall', sublabel: 'AetherCV' },
  { value: 84.4, suffix: '%', decimals: 1, label: 'Cache Hit Rate', sublabel: 'AetherCV' },
  { value: 55, suffix: '%', label: 'Reduction in Manual Effort' },
  { value: 3, prefix: '<', suffix: 's', label: 'Retrieval Latency', sublabel: 'AetherCV' },
]

export function MetricsSection() {
  return (
    <section id="signals" className="relative border-y border-border py-24 md:py-32">
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.gradient} />
        <div className={styles.grid} />
        <div className={styles.scanline} />
      </div>

      <div className="u-container relative">
        <div className="mb-14 flex items-end justify-between gap-6 md:mb-20">
          <div>
            <RevealItem>
              <span className="u-label text-accent">02 / Signals</span>
            </RevealItem>
            <RevealText
              as="h2"
              className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-bold tracking-tight text-text"
            >
              Selected engineering signals
            </RevealText>
          </div>
          <RevealItem>
            <p className="hidden max-w-xs text-sm leading-relaxed text-muted md:block">
              Figures drawn directly from production systems and client engagements &mdash; not
              vanity metrics.
            </p>
          </RevealItem>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {metrics.map((metric) => (
            <MetricNumber key={metric.label} {...metric} />
          ))}
        </div>
      </div>
    </section>
  )
}
