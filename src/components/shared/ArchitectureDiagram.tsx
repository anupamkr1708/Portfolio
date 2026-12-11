'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface ArchitectureDiagramProps {
  steps: string[]
  accent?: string
  className?: string
}

const NODE_HEIGHT = 56
const GAP = 34

export function ArchitectureDiagram({
  steps,
  accent = 'var(--c-accent)',
  className = '',
}: ArchitectureDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const reducedMotion = useReducedMotion()

  const total = steps.length
  const svgHeight = total * NODE_HEIGHT + (total - 1) * GAP
  const svgWidth = 320

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const nodes = container.querySelectorAll<SVGGElement>('[data-node]')
      const lines = container.querySelectorAll<SVGLineElement>('[data-line]')

      gsap.set(lines, {
        strokeDasharray: (_i: number, el: SVGLineElement) => el.getTotalLength(),
      })

      if (reducedMotion) {
        gsap.set(nodes, { opacity: 1, y: 0 })
        gsap.set(lines, { strokeDashoffset: 0 })
        return
      }

      gsap.set(nodes, { opacity: 0, y: 14 })
      gsap.set(lines, {
        strokeDashoffset: (_i: number, el: SVGLineElement) => el.getTotalLength(),
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 0.6,
        },
      })

      nodes.forEach((node, i) => {
        tl.to(node, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, i * 0.35)
        if (lines[i]) {
          tl.to(lines[i], { strokeDashoffset: 0, duration: 0.4, ease: 'none' }, i * 0.35 + 0.05)
        }
      })
    }, container)

    return () => ctx.revert()
  }, [reducedMotion, steps])

  return (
    <div ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        width="100%"
        height={svgHeight}
        role="img"
        aria-label={`System pipeline: ${steps.join(' to ')}`}
      >
        {steps.slice(0, -1).map((_, i) => {
          const y1 = i * (NODE_HEIGHT + GAP) + NODE_HEIGHT
          const y2 = y1 + GAP
          const highlighted =
            activeIndex !== null && (activeIndex === i || activeIndex === i + 1)
          return (
            <line
              key={`line-${i}`}
              data-line
              x1={28}
              y1={y1}
              x2={28}
              y2={y2}
              stroke={highlighted ? accent : 'var(--c-border-bright)'}
              strokeWidth={highlighted ? 2 : 1}
              style={{ transition: 'stroke 0.25s ease, stroke-width 0.25s ease' }}
            />
          )
        })}

        {steps.map((step, i) => {
          const y = i * (NODE_HEIGHT + GAP)
          const active = activeIndex === i
          return (
            <g
              key={step}
              data-node
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
              style={{ cursor: 'default' }}
            >
              <circle
                cx={28}
                cy={y + NODE_HEIGHT / 2}
                r={active ? 6 : 4.5}
                fill={active ? accent : 'var(--c-void)'}
                stroke={active ? accent : 'var(--c-border-bright)'}
                strokeWidth={1.5}
                style={{ transition: 'r 0.2s ease, fill 0.2s ease' }}
              />
              <text
                x={54}
                y={y + NODE_HEIGHT / 2}
                dominantBaseline="middle"
                fontFamily="var(--font-dm-mono)"
                fontSize={12}
                letterSpacing="0.06em"
                fill={active ? 'var(--c-text)' : 'var(--c-muted)'}
                style={{ transition: 'fill 0.2s ease' }}
              >
                {step.toUpperCase()}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
