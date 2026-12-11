'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const STORAGE_KEY = 'ak-intro-seen'
const STAGES = ['RETRIEVE', 'REASON', 'ACT']

export function SystemLoader() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let seen = true
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      // sessionStorage unavailable (e.g. privacy mode) — treat as first visit
      seen = false
    }

    if (seen || reducedMotion) {
      setReady(true)
      return
    }

    setVisible(true)
    setReady(true)

    const timer = setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(STORAGE_KEY, '1')
      } catch {
        /* no-op */
      }
    }, 1150)

    return () => clearTimeout(timer)
  }, [reducedMotion])

  // Nothing to show yet (avoids a flash before we know session state)
  if (!ready) {
    return <div className="fixed inset-0 z-[999] bg-void" aria-hidden="true" />
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading"
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-2xl font-bold tracking-[0.08em] text-text"
          >
            AK<span className="text-accent">.</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.28, duration: 0.3 }}
            className="u-label mt-5 flex items-center gap-2"
          >
            <span className="text-accent">01</span>
            <span>INITIALIZING SYSTEM</span>
          </motion.div>

          <div className="mt-6 flex items-center gap-3">
            {STAGES.map((stage, index) => (
              <div key={stage} className="flex items-center gap-3">
                <motion.span
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42 + index * 0.14, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="font-mono text-xs tracking-[0.2em] text-muted"
                >
                  {stage}
                </motion.span>
                {index < STAGES.length - 1 && (
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5 + index * 0.14, duration: 0.25 }}
                    className="h-px w-4 origin-left bg-border-bright"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
