import type { Metadata } from 'next'
import { Syne, DM_Sans, DM_Mono } from 'next/font/google'
import '@/styles/globals.css'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://anupamkumar.dev'
  ),
  title: {
    default:
      'Anupam Kumar — AI & Platform Engineer | LLMs | RAG Pipelines',
    template: '%s | Anupam Kumar',
  },
  description:
    'AI Engineer specializing in LLM applications, retrieval systems, AI platforms, backend engineering, observability, and production-grade intelligent systems.',
  keywords: [
    'AI Engineer',
    'Graph RAG',
    'Agentic AI',
    'LangGraph',
    'CrewAI',
    'Neo4j',
    'FAISS',
    'FastAPI',
    'IIITM Gwalior',
    'Nupryx AI',
    'RAGAS',
    'Production AI',
    'Machine Learning',
    'LangChain',
    'Vector Databases',
    'Knowledge Graphs',
  ],
  authors: [{ name: 'Anupam Kumar', url: 'https://github.com/anupamkr1708' }],
  creator: 'Anupam Kumar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://anupamkumar.dev',
    siteName: 'Anupam Kumar Portfolio',
    title: 'Anupam Kumar — AI Systems Engineer',
    description:
      'Production AI engineer specializing in Graph-RAG systems, Agentic AI pipelines, and enterprise AI infrastructure. IIITM Gwalior 2025. Founder of Nupryx AI. 0% hallucination rate.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Anupam Kumar — AI Systems Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@anupamkumar',
    title: 'Anupam Kumar — AI Systems Engineer',
    description:
      'Production AI engineer specializing in Graph-RAG systems, Agentic AI pipelines, and enterprise AI infrastructure.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://anupamkumar.dev',
  },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Anupam Kumar',
  jobTitle: 'AI Systems Engineer',
  email: 'anupraj1620@gmail.com',
  description:
    'Production AI engineer specializing in Graph-RAG systems, Agentic AI pipelines, and enterprise AI infrastructure. Founder of Nupryx AI.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://anupamkumar.dev',
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'IIIT Gwalior',
    sameAs: 'https://www.iiitm.ac.in',
  },
  sameAs: [
    'https://github.com/anupamkr1708',
    'https://linkedin.com/in/anup-kumar-sharma-142931253/',
  ],
  knowsAbout: [
    'Graph-RAG Systems',
    'Agentic AI',
    'LangGraph',
    'CrewAI',
    'Neo4j',
    'FAISS',
    'Vector Databases',
    'Knowledge Graphs',
    'FastAPI',
    'Python',
    'Machine Learning',
    'RAGAS Evaluation',
    'Production AI Infrastructure',
    'Next.js',
    'TypeScript',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://anupamkumar.dev',
  name: 'Anupam Kumar Portfolio',
  description:
    'Portfolio of Anupam Kumar, AI Systems Engineer specializing in Graph-RAG, Agentic AI, and production AI infrastructure.',
  author: {
    '@type': 'Person',
    name: 'Anupam Kumar',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
