'use client'

import { motion } from 'framer-motion'
import {Mail,FileText,GitBranch,Link,} from 'lucide-react'
import { SectionTag } from '@/components/shared/SectionTag'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { FadeUp } from '@/components/shared/FadeUp'
import styles from './ContactSection.module.css'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anupraj1620@gmail.com',
    href: 'mailto:anupraj1620@gmail.com',
    color: '#e8622a',
  },
  {
    icon: GitBranch,
    label: 'GitHub',
    value: 'github.com/anupamkr1708',
    href: 'https://github.com/anupamkr1708',
    color: '#f5a623',
  },
  {
    icon: Link,
    label: 'LinkedIn',
    value: 'linkedin.com/in/anup-kumar',
    href: 'https://linkedin.com/in/anup-kumar-sharma-142931253/',
    color: '#14b8a6',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'Download CV',
    href: '/resume.pdf',
    color: '#8b5cf6',
  },
]

export function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <FadeUp>
          <SectionTag text="GET IN TOUCH" />
        </FadeUp>

        <FadeUp delay={0.1}>
          <SectionHeading>Let&apos;s Connect</SectionHeading>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className={styles.subtitle}>
            Open to AI engineering roles, Graph-RAG consulting, and technical collaborations.
          </p>
        </FadeUp>

        <div className={styles.grid}>
          {contacts.map((contact, index) => (
            <FadeUp key={contact.label} delay={0.3 + index * 0.1}>
              <motion.a
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={styles.card}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div className={styles.cardGlow} style={{ background: `radial-gradient(circle, ${contact.color}20 0%, transparent 70%)` }} />
                <motion.div
                  className={styles.iconWrapper}
                  style={{ backgroundColor: `${contact.color}15`, borderColor: `${contact.color}40` }}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <contact.icon className={styles.icon} style={{ color: contact.color }} />
                </motion.div>
                <h3 className={styles.label}>{contact.label}</h3>
                <p className={styles.value}>{contact.value}</p>
              </motion.a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
