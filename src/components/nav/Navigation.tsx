'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import styles from './Navigation.module.css'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Systems' },
  { id: 'contact', label: 'Contact' },
]

const sectionIds = sections.map((s) => s.id)

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  // Single deterministic source of truth for the active nav item — see
  // useScrollSpy for why this replaced per-section IntersectionObservers.
  const activeSection = useScrollSpy({ ids: sectionIds, anchor: 0.35 })

  useEffect(() => {
    setMounted(true)

    const handleScroll = () => setScrolled(window.scrollY > 60)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    setMobileOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        ref={navRef}
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -40, opacity: 0 }}
        animate={mounted ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.container}>
          <button
            type="button"
            className={styles.logo}
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="link"
          >
            AK<span className={styles.logoDot}>.</span>
          </button>

          <div className={styles.links} role="navigation" aria-label="Primary">
            {sections.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                data-cursor="link"
                className={`${styles.link} ${activeSection === id ? styles.active : ''}`}
                onClick={() => scrollToSection(id)}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                {label}
                {activeSection === id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className={styles.indicator}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className={styles.right}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.resumeLink}
              data-cursor="link"
            >
              Resume
            </a>
            <a
              href="https://github.com/anupamkr1708"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.githubLink}
              aria-label="GitHub"
              data-cursor="github"
            >
              <FaGithub size={16} />
            </a>
            <button
              type="button"
              className={styles.hireButton}
              onClick={() => scrollToSection('contact')}
              data-cursor="link"
            >
              Let&rsquo;s talk
            </button>
          </div>

          <button
            type="button"
            className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </motion.nav>

      <div className={`${styles.drawer} ${mobileOpen ? styles.open : ''}`}>
        {sections.map(({ id, label }, i) => (
          <button
            key={id}
            type="button"
            style={{ transitionDelay: mobileOpen ? `${i * 0.06 + 0.1}s` : '0s' }}
            className={`${styles.drawerLink} ${activeSection === id ? styles.active : ''}`}
            onClick={() => scrollToSection(id)}
          >
            {label}
          </button>
        ))}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.drawerResume}
          onClick={() => setMobileOpen(false)}
        >
          Resume ↗
        </a>
      </div>
    </>
  )
}
