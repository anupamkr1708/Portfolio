export interface Role {
  title: string
  org: string
  dates: string
  where: string
  bullets: string[]
}

export const roles: Role[] = [
  {
    title: 'AI Engineer',
    org: 'Nupryx AI',
    dates: 'Apr 2026 – Present',
    where: 'Remote, contract',
    bullets: [
      // CONFIRM: the résumé shows 91%, 0.85 and 120 in square brackets. Verify before publishing.
      'Built a RAG system for Indian insolvency law using hybrid retrieval, reranking, citation graphs, and effective-date filtering, reaching 91% Recall@10 and 0.85 faithfulness on 120 lawyer-labelled queries.',
      'Automated appointment scheduling and client follow-ups with voice agents in four Indian languages, integrated with the WhatsApp Business API and CRM workflows.',
      'Developed two Python scanners for Indian equities using Heikin-Ashi breakouts and EMA clusters, and designed MarketLens, an analyst-review tool with evidence-linked AI explanations of trading signals.',
    ],
  },
  {
    title: 'AI Engineer, Applied AI & Backend Systems',
    org: 'Yahweh Innovations',
    dates: 'Apr 2025 – Dec 2025',
    where: 'Remote',
    bullets: [
      'Delivered RAG platforms for five enterprise clients, supporting 10K+ monthly AI requests across customer support and onboarding workflows.',
      'Cut lease-audit turnaround to 15 minutes with an AI document-processing pipeline that reached 94.6%+ accuracy across 150+ documents.',
      'Doubled deployment throughput and shortened releases to minutes by adding CI/CD and asynchronous processing to FastAPI services on AWS, Docker, and Redis.',
    ],
  },
]

export const education = {
  school: 'Indian Institute of Information Technology and Management, Gwalior',
  degree: 'B.Tech, Computer Science',
  years: '2021 – 2025',
}

export const achievements = [
  'Founded Codegen Alpha (500+ members) and mentored 200+ students in generative AI and applied ML.',
]
