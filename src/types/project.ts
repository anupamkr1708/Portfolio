export interface Metric {
  label: string
  value: string | number
  unit?: string
  description?: string
}

export interface PipelineStep {
  name: string
  description: string
  duration?: string
}

export interface CaseStudy {
  title: string
  problem: string
  solution: string
  outcome: string
  metrics: Metric[]
}

export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  longDescription: string
  category: 'ai' | 'saas' | 'automation' | 'healthcare'
  tags: string[]
  techStack: string[]
  metrics: Metric[]
  features: string[]
  architecture?: {
    overview: string
    components: string[]
    dataFlow: string[]
  }
  pipeline?: PipelineStep[]
  caseStudy?: CaseStudy
  github?: string
  demo?: string
  documentation?: string
  image: string
  status: 'production' | 'beta' | 'development'
  startDate: string
  endDate?: string
  highlights: string[]
}
