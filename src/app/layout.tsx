import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/ibm-plex-sans'
import './globals.css'
import { SITE_URL, profile } from '@/content/profile'

const title = 'Anupam Kumar: AI Engineer for RAG, agent workflows, and Python backends'
const description =
  'AI engineer building hybrid-retrieval and LangGraph systems with evaluation, caching, and delivery built in. Case studies: LeadBoost with its Mailer Agent, and AetherCV.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: '%s | Anupam Kumar' },
  description,
  keywords: ['AI Engineer', 'RAG', 'Hybrid retrieval', 'LangGraph', 'FastAPI', 'RAGAS', 'PostgreSQL', 'Python backend', 'LLM applications'],
  authors: [{ name: profile.name, url: profile.github }],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: SITE_URL, siteName: profile.name, title, description },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#070a12', colorScheme: 'dark' }

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'AI Engineer',
  email: profile.email,
  url: SITE_URL,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Information Technology and Management, Gwalior' },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ['Retrieval-augmented generation', 'Hybrid retrieval', 'LangGraph', 'FastAPI', 'PostgreSQL', 'RAG evaluation', 'Python'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        {children}
      </body>
    </html>
  )
}
