'use client'

import { useEffect, useState } from 'react'
import { nav, profile } from '@/content/profile'
import { useScrollSpy } from '@/hooks/useScrollSpy'

const ids = nav.map((n) => n.id)

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(ids, 0.35)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink/75 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="page flex h-16 items-center justify-between">
        <a href="#top" className="font-serif text-xl tracking-tight text-bone" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
              className={`border-b pb-0.5 text-sm transition-colors ${
                active === item.id ? 'border-bone text-bone' : 'border-transparent text-muted hover:text-bone'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="text-sm text-muted transition-colors hover:text-bone">
            Résumé
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-bone px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            Email me
          </a>
        </div>

        <button
          type="button"
          className="text-sm text-muted md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="page flex flex-col gap-1 pb-5 md:hidden">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)} className="py-2 text-lg text-bone">
              {item.label}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="py-2 text-lg text-muted">
            Résumé
          </a>
        </nav>
      )}
    </header>
  )
}
