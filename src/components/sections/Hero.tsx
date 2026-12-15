'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '@/content/profile'
import { GitHubIcon } from '@/components/ui/Icons'
import { HeroVideo } from '@/components/ui/HeroVideo'

export function Hero() {
  const reduce = useReducedMotion()
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] as const },
  })

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col justify-center pb-20 pt-28">
      <div className="page relative z-10 w-full">
        <div className="max-w-[44rem]">
          <motion.p {...item(0)} className="text-base text-muted">
            {profile.role} <span className="text-dim">·</span> {profile.company}
          </motion.p>

          <motion.h1 {...item(1)} className="mt-5 max-w-[20ch] text-[clamp(2.2rem,4.7vw,4.3rem)] leading-[1.04] text-bone">
            {profile.headline}
          </motion.h1>

          <motion.p {...item(2)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...item(3)} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#work" className="rounded-full bg-bone px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-white">
              View work
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link text-sm text-bone">
              Résumé
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
            >
              <GitHubIcon width={18} height={18} />
              GitHub
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...item(4)}
        className="relative z-0 mx-auto mt-12 w-full max-w-2xl px-6 xl:absolute xl:right-0 xl:top-1/2 xl:mt-0 xl:max-w-[1240px] xl:-translate-y-[47%] xl:px-0 xl:w-[62%]"
      >
        <HeroVideo src="/videos/intro.mp4" poster="/images/intro-poster.webp" />
      </motion.div>
    </section>
  )
}
