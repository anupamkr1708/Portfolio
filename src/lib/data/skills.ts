export interface SkillNode {
  id: string
  label: string
  domain: 'genai' | 'graphrag' | 'agentic' | 'infra' | 'observability'
  level: 'expert' | 'advanced' | 'intermediate'
}

export interface SkillEdge {
  source: string
  target: string
  relationship: string
}

export const skillNodes: SkillNode[] = [
  { id: 'lora', label: 'LoRA', domain: 'genai', level: 'advanced' },
  { id: 'qlora', label: 'QLoRA', domain: 'genai', level: 'advanced' },
  { id: 'finetuning', label: 'Fine-Tuning', domain: 'genai', level: 'expert' },
  { id: 'llm', label: 'LLM Integration', domain: 'genai', level: 'expert' },
  { id: 'prompting', label: 'Prompt Engineering', domain: 'genai', level: 'expert' },
  { id: 'neo4j', label: 'Neo4j', domain: 'graphrag', level: 'advanced' },
  { id: 'faiss', label: 'FAISS', domain: 'graphrag', level: 'expert' },
  { id: 'bm25', label: 'BM25', domain: 'graphrag', level: 'expert' },
  { id: 'hybrid', label: 'Hybrid Retrieval', domain: 'graphrag', level: 'expert' },
  { id: 'ragas', label: 'RAGAS', domain: 'graphrag', level: 'expert' },
  { id: 'embeddings', label: 'Embeddings', domain: 'graphrag', level: 'expert' },
  { id: 'reranking', label: 'Reranking', domain: 'graphrag', level: 'expert' },
  { id: 'langgraph', label: 'LangGraph', domain: 'agentic', level: 'expert' },
  { id: 'crewai', label: 'CrewAI', domain: 'agentic', level: 'advanced' },
  { id: 'multiagent', label: 'Multi-Agent', domain: 'agentic', level: 'expert' },
  { id: 'react', label: 'ReAct', domain: 'agentic', level: 'advanced' },
  { id: 'routing', label: 'Semantic Routing', domain: 'agentic', level: 'expert' },
  { id: 'docker', label: 'Docker', domain: 'infra', level: 'expert' },
  { id: 'redis', label: 'Redis', domain: 'infra', level: 'expert' },
  { id: 'postgresql', label: 'PostgreSQL', domain: 'infra', level: 'expert' },
  { id: 'fastapi', label: 'FastAPI', domain: 'infra', level: 'expert' },
  { id: 'aws', label: 'AWS EC2', domain: 'infra', level: 'advanced' },
  { id: 'celery', label: 'Celery', domain: 'infra', level: 'advanced' },
  { id: 'prometheus', label: 'Prometheus', domain: 'observability', level: 'expert' },
  { id: 'grafana', label: 'Grafana', domain: 'observability', level: 'expert' },
  { id: 'mlflow', label: 'MLflow', domain: 'observability', level: 'expert' },
  { id: 'ragas-eval', label: 'RAGAS Eval', domain: 'observability', level: 'expert' },
  { id: 'logging', label: 'Structured Logging', domain: 'observability', level: 'expert' },
]

export const skillEdges: SkillEdge[] = [
  { source: 'lora', target: 'finetuning', relationship: 'enables' },
  { source: 'qlora', target: 'finetuning', relationship: 'enables' },
  { source: 'finetuning', target: 'llm', relationship: 'optimizes' },
  { source: 'prompting', target: 'llm', relationship: 'controls' },
  { source: 'faiss', target: 'hybrid', relationship: 'powers' },
  { source: 'bm25', target: 'hybrid', relationship: 'powers' },
  { source: 'embeddings', target: 'faiss', relationship: 'feeds' },
  { source: 'hybrid', target: 'reranking', relationship: 'flows-to' },
  { source: 'ragas', target: 'hybrid', relationship: 'evaluates' },
  { source: 'neo4j', target: 'hybrid', relationship: 'enhances' },
  { source: 'langgraph', target: 'multiagent', relationship: 'orchestrates' },
  { source: 'crewai', target: 'multiagent', relationship: 'orchestrates' },
  { source: 'react', target: 'routing', relationship: 'implements' },
  { source: 'llm', target: 'multiagent', relationship: 'powers' },
  { source: 'fastapi', target: 'docker', relationship: 'deploys-with' },
  { source: 'redis', target: 'fastapi', relationship: 'caches' },
  { source: 'postgresql', target: 'fastapi', relationship: 'persists' },
  { source: 'celery', target: 'redis', relationship: 'uses' },
  { source: 'docker', target: 'aws', relationship: 'deploys-to' },
  { source: 'prometheus', target: 'grafana', relationship: 'feeds' },
  { source: 'mlflow', target: 'ragas-eval', relationship: 'tracks' },
  { source: 'fastapi', target: 'prometheus', relationship: 'exposes' },
  { source: 'logging', target: 'prometheus', relationship: 'complements' },
  { source: 'hybrid', target: 'multiagent', relationship: 'retrieves-for' },
  { source: 'fastapi', target: 'llm', relationship: 'serves' },
  { source: 'ragas-eval', target: 'hybrid', relationship: 'validates' },
  { source: 'docker', target: 'prometheus', relationship: 'monitors' },
]

export const domainColors = {
  genai: '#8B5CF6',
  graphrag: '#3B82F6',
  agentic: '#10B981',
  infra: '#F59E0B',
  observability: '#EF4444',
}

export const domainLabels = {
  genai: 'GenAI & Fine-Tuning',
  graphrag: 'Graph-RAG Systems',
  agentic: 'Agentic AI',
  infra: 'Infrastructure',
  observability: 'Observability',
}
