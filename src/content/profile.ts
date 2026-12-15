export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://anupai-portfolio.vercel.app'

export const profile = {
  name: 'Anupam Kumar',
  role: 'AI Engineer',
  company: 'Founder, Nupryx AI',
  headline: 'How do you make machines retrieve, reason, and act reliably?',
  intro:
    'That question runs through my work in applied AI and backend engineering: RAG, agentic workflows, computer vision, and the infrastructure that carries them beyond a notebook.',
  education: 'IIITM Gwalior ’25',
  email: 'anupsharma1708@gmail.com',
  github: 'https://github.com/anupamkr1708',
  linkedin: 'https://www.linkedin.com/in/anupam-kumar-142931253/',
  resume: '/resume.pdf',
} as const

export const philosophy = [
  {
    title: 'What pulls me in',
    body: 'Problems where the obvious solution isn’t enough: grounding an LLM, making retrieval genuinely useful, designing agents that fail safely, and keeping a system working when the model, the data, or the network doesn’t cooperate.',
  },
  {
    title: 'How I work',
    body: 'I take on work slightly beyond what I already know, then build it, break it, find out why, and rebuild it better. What survives is measurable, debuggable, and reliable outside a notebook.',
  },
  {
    title: 'Where it leads',
    body: 'Longer term, I’m interested in intelligence itself: how knowledge is represented, retrieved, and reasoned over, and how that can help us understand the world a little better.',
  },
]

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'impact', label: 'Impact' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const
