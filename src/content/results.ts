export interface Result {
  value: string
  label: string
  basis: string
}

export const results: Result[] = [
  { value: '91%', label: 'Recall@10, insolvency-law RAG', basis: '120 lawyer-labelled queries' },
  { value: '94.6%+', label: 'Lease-audit extraction accuracy', basis: '150+ documents' },
  { value: '10K+', label: 'Monthly AI requests served', basis: '5 enterprise RAG deployments' },
  { value: '0.94', label: 'Context recall, AetherCV', basis: '64-question RAGAS benchmark' },
  { value: '88.8%', label: 'Website resolution, LeadBoost', basis: '113 queries, 581 businesses' },
]

export const stack = [
  { group: 'AI and retrieval', items: 'LLMs, RAG, LangGraph, LangChain, PyTorch, Transformers, hybrid retrieval, RAGAS' },
  { group: 'Backend and data', items: 'FastAPI, REST APIs, SQLAlchemy, PostgreSQL, Redis, FAISS, Pinecone' },
  { group: 'Cloud and delivery', items: 'AWS (EC2), Docker, CI/CD, Git, Linux, Pytest, Prometheus, Grafana' },
  { group: 'Languages', items: 'Python, SQL, C++, JavaScript and TypeScript' },
]
