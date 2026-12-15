import { SceneLoader } from '@/components/scene/SceneLoader'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Philosophy } from '@/components/sections/Philosophy'
import { Work } from '@/components/sections/Work'
import { Experience } from '@/components/sections/Experience'
import { Projects } from '@/components/sections/Projects'
import { Impact } from '@/components/sections/Impact'
import { Stack } from '@/components/sections/Stack'
import { Contact } from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <SceneLoader />
      {/* Reading veil: keeps text legible over the graph while the right side stays vivid. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-ink/40 md:bg-[linear-gradient(90deg,rgba(7,10,18,0.62)_0%,rgba(7,10,18,0.3)_48%,rgba(7,10,18,0)_82%)]"
      />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Philosophy />
        <Work />
        <Projects />
        <Experience />
        <Impact />
        <Stack />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </>
  )
}
