'use client'

import { motion } from 'framer-motion'
import { ElementType, ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface RevealTextProps {
  children: string
  as?: ElementType
  className?: string
  delay?: number
  /** Split by 'word' (default, for headlines) or 'line' (for paragraphs already wrapped) */
  by?: 'word' | 'line'
}

export function RevealText({
  children,
  as: Tag = 'span',
  className = '',
  delay = 0,
  by = 'word',
}: RevealTextProps) {
  const reducedMotion = useReducedMotion()
  const units = by === 'word' ? children.split(' ') : [children]

  if (reducedMotion) {
    const Component = Tag as ElementType
    return <Component className={className}>{children}</Component>
  }

  const Wrapper = Tag as ElementType

  return (
    <Wrapper className={className}>
      {units.map((unit, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{
              duration: 0.7,
              delay: delay + i * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {unit}
            {by === 'word' && i < units.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Wrapper>
  )
}

export function RevealItem({
  children,
  delay = 0,
  className = '',
  y = 24,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
