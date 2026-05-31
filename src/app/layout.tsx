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
  metadataBase: new URL('https://anupamkumar.dev'),
  title: {
    default: 'Anupam Kumar - AI Engineer & Full-Stack Developer',
    template: '%s | Anupam Kumar',
  },
  description:
    'Production AI Engineer specializing in Graph-RAG systems, agentic AI, and full-stack SaaS development. Built 4 production systems with 0% hallucination rate and 0.94 context recall.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'Graph-RAG',
    'Agentic AI',
    'Full-Stack Developer',
    'Next.js',
    'Python',
    'FastAPI',
    'LangChain',
    'Production AI',
  ],
  authors: [{ name: 'Anupam Kumar', url: 'https://anupamkumar.dev' }],
  creator: 'Anupam Kumar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://anupamkumar.dev',
    siteName: 'Anupam Kumar Portfolio',
    title: 'Anupam Kumar - AI Engineer & Full-Stack Developer',
    description:
      'Production AI Engineer specializing in Graph-RAG systems, agentic AI, and full-stack SaaS development.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Anupam Kumar - AI Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anupam Kumar - AI Engineer & Full-Stack Developer',
    description:
      'Production AI Engineer specializing in Graph-RAG systems, agentic AI, and full-stack SaaS development.',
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
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Anupam Kumar',
  jobTitle: 'AI Engineer',
  description:
    'Production AI Engineer specializing in Graph-RAG systems, agentic AI, and full-stack SaaS development',
  url: 'https://anupamkumar.dev',
  sameAs: [
    'https://github.com/anupamkumar',
    'https://linkedin.com/in/anupamkumar',
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Graph-RAG',
    'Agentic AI',
    'Full-Stack Development',
    'Python',
    'FastAPI',
    'Next.js',
    'React',
  ],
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
      </head>
      <body>{children}</body>
    </html>
  )
}
