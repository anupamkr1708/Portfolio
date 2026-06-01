'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { Navigation } from '@/components/nav/Navigation'
import { Footer } from '@/components/footer/Footer'
import { Skeleton } from '@/components/shared/Skeleton'

const VideoIntro = dynamic(
  () => import('@/components/hero/VideoIntro').then((mod) => mod.VideoIntro),
  {
    ssr: false,
    loading: () => <Skeleton height="100vh" />,
  }
)

const FluidBackground = dynamic(
  () => import('@/components/shared/FluidBackground').then((mod) => mod.FluidBackground),
  {
    ssr: false,
  }
)

const AboutSection = dynamic(() => import('@/components/about/AboutSection').then((mod) => mod.AboutSection))
const ExperienceSection = dynamic(() => import('@/components/experience/ExperienceSection').then((mod) => mod.ExperienceSection))
const ProjectsSection = dynamic(() => import('@/components/projects/ProjectsSection'))
const SkillsSection = dynamic(() => import('@/components/skills/SkillsSection').then((mod) => mod.SkillsSection))
const ContactSection = dynamic(() => import('@/components/contact/ContactSection').then((mod) => mod.ContactSection))

export default function HomePage() {
  return (
    <>
      <FluidBackground />
      <Navigation />
      <main>
        <Suspense fallback={<Skeleton height="100vh" />}>
          <VideoIntro />
        </Suspense>

        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
