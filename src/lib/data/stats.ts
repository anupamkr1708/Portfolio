export interface StatWidget {
  id: string
  label: string
  value: string | number
  unit?: string
  description: string
  trend?: {
    value: number
    direction: 'up' | 'down'
    label: string
  }
}

export const aboutStats: StatWidget[] = [
  {
    id: 'monthly-requests',
    label: 'Monthly Requests',
    value: '10K+',
    description: 'API requests handled across production systems',
  },
  {
    id: 'production-months',
    label: 'Production AI',
    value: 7,
    unit: 'months',
    description: 'Running production AI systems in the wild',
  },
  {
    id: 'effort-reduction',
    label: 'Effort Reduction',
    value: 55,
    unit: '%',
    description: 'Average manual effort saved through automation',
  },
  {
    id: 'ocr-accuracy',
    label: 'OCR Accuracy',
    value: 95,
    unit: '%',
    description: 'Sanskrit-English OCR pipeline accuracy',
  },
  {
    id: 'dsa-problems',
    label: 'DSA Problems',
    value: '500+',
    description: 'Data structures and algorithms solved',
  },
  {
    id: 'saas-performance',
    label: 'SaaS Performance',
    value: '2x',
    description: 'Performance improvement in LeadBoost platform',
  },
  {
    id: 'students-mentored',
    label: 'Students Mentored',
    value: '200+',
    description: 'Students guided in AI/ML and software engineering',
  },
  {
    id: 'community-members',
    label: 'Community Members',
    value: '500+',
    description: 'Active members in tech communities',
  },
]

export const dashboardWidgets: StatWidget[] = [
  {
    id: 'hallucination-rate',
    label: 'Hallucination Rate',
    value: 0,
    unit: '%',
    description: 'AetherCV production hallucination rate',
    trend: { value: 0, direction: 'down', label: 'vs baseline' },
  },
  {
    id: 'context-recall',
    label: 'Context Recall',
    value: 0.94,
    description: 'RAGAS context recall metric',
    trend: { value: 12, direction: 'up', label: 'vs naive RAG' },
  },
  {
    id: 'p99-latency',
    label: 'p99 Latency',
    value: 4.9,
    unit: 's',
    description: 'CPU-only inference latency',
    trend: { value: 15, direction: 'down', label: 'optimized' },
  },
  {
    id: 'cache-hit-rate',
    label: 'Cache Hit Rate',
    value: 100,
    unit: '%',
    description: 'Seven-layer cache performance',
    trend: { value: 100, direction: 'up', label: 'on repeated queries' },
  },
  {
    id: 'papers-indexed',
    label: 'Papers Indexed',
    value: 238,
    description: 'Computer vision papers in knowledge base',
  },
  {
    id: 'graph-nodes',
    label: 'Graph Nodes',
    value: 236,
    description: 'Citation + semantic graph nodes',
  },
  {
    id: 'daily-leads',
    label: 'Daily Leads',
    value: '1000+',
    description: 'TalentForge processing capacity',
  },
  {
    id: 'uptime',
    label: 'Uptime',
    value: 99.9,
    unit: '%',
    description: 'Production system availability',
    trend: { value: 99.9, direction: 'up', label: 'last 30 days' },
  },
]
