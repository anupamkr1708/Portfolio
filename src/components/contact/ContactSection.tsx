'use client'

import { Mail, FileText } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { RevealItem, RevealText } from '@/components/shared/RevealText'
import { ContactForm } from './ContactForm'

const links = [
  {
    icon: Mail,
    label: 'Email',
    value: 'anupraj1620@gmail.com',
    href: 'mailto:anupraj1620@gmail.com',
  },
  {
    icon: FaGithub,
    label: 'GitHub',
    value: 'github.com/anupamkr1708',
    href: 'https://github.com/anupamkr1708',
  },
  {
    icon: FaLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/anupam-kumar',
    href: 'https://www.linkedin.com/in/anupam-kumar-142931253/',
  },
  {
    icon: FileText,
    label: 'Resume',
    value: 'Download CV',
    href: '/resume.pdf',
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative border-t border-border py-28 md:py-40">
      <div className="u-container">
        <div className="grid grid-cols-12 gap-y-14 md:gap-x-12">
          <div className="col-span-12 md:col-span-7">
            <RevealItem>
              <span className="u-label text-accent">05 / Contact</span>
            </RevealItem>

            <RevealText
              as="h2"
              className="mt-4 font-display text-[clamp(2.1rem,5.5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-text"
            >
              Have a hard problem?
            </RevealText>

            <RevealItem delay={0.08}>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-muted">
                I build production AI systems, retrieval pipelines, agentic workflows, and backend
                infrastructure.
              </p>
            </RevealItem>

            <RevealItem delay={0.14}>
              <a
                href="mailto:anupraj1620@gmail.com"
                data-cursor="link"
                className="mt-10 inline-flex items-center gap-3 font-display text-2xl font-bold text-text transition-colors hover:text-accent md:text-3xl"
              >
                Let&rsquo;s talk <span aria-hidden="true">→</span>
              </a>
            </RevealItem>

            <div className="mt-16 grid grid-cols-2 gap-6">
              {links.map((link, i) => (
                <RevealItem key={link.label} delay={0.18 + i * 0.05}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    data-cursor="link"
                    className="group flex items-start gap-3"
                  >
                    <link.icon size={16} className="mt-0.5 text-subtle transition-colors group-hover:text-accent" />
                    <span>
                      <span className="block u-label text-subtle">{link.label}</span>
                      <span className="block text-sm text-text">{link.value}</span>
                    </span>
                  </a>
                </RevealItem>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-5">
            <RevealItem delay={0.1}>
              <ContactForm />
            </RevealItem>
          </div>
        </div>
      </div>
    </section>
  )
}
