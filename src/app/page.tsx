'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'
import { Navigation } from '@/components/nav/Navigation'
import { Footer } from '@/components/footer/Footer'
import { Skeleton } from '@/components/shared/Skeleton'
import { SystemLoader } from '@/components/shared/SystemLoader'
import { CustomCursor } from '@/components/shared/CustomCursor'
import { GrainOverlay } from '@/components/shared/GrainOverlay'
import { SystemBridge } from '@/components/hero/SystemBridge'

const VideoIntro = dynamic(
  () => import('@/components/hero/VideoIntro').then((mod) => mod.VideoIntro),
  {
    ssr: false,
    loading: () => <Skeleton height="100vh" />,
  }
)

const AmbientField = dynamic(
  () => import('@/components/shared/AmbientField').then((mod) => mod.AmbientField),
  {
    ssr: false,
  }
)

const SystemField = dynamic(
  () => import('@/components/shared/SystemField').then((mod) => mod.SystemField),
  {
    ssr: false,
  }
)

const AboutSection = dynamic(() => import('@/components/about/AboutSection').then((mod) => mod.AboutSection))
const MetricsSection = dynamic(() => import('@/components/about/MetricsSection').then((mod) => mod.MetricsSection))
const ExperienceSection = dynamic(() => import('@/components/experience/ExperienceSection').then((mod) => mod.ExperienceSection))
const ProjectsSection = dynamic(() => import('@/components/projects/ProjectsSection'))
const SkillsSection = dynamic(() => import('@/components/skills/SkillsSection').then((mod) => mod.SkillsSection))
const ContactSection = dynamic(() => import('@/components/contact/ContactSection').then((mod) => mod.ContactSection))

export default function HomePage() {
  return (
    <>
      <SystemLoader />
      <CustomCursor />
      <AmbientField />
      <SystemField />
      <GrainOverlay />
      <Navigation />
      <main>
        <Suspense fallback={<Skeleton height="100vh" />}>
          <VideoIntro />
        </Suspense>

        <SystemBridge />
        <AboutSection />
        <MetricsSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
