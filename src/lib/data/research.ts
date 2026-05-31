export interface ResearchArea {
  id: string
  title: string
  description: string
  topics: string[]
  projects: string[]
  impact: string
}

export const researchAreas: ResearchArea[] = [
  {
    id: 'graph-rag',
    title: 'Graph-RAG Systems',
    description:
      'Building production-grade retrieval systems that combine dense/sparse search with knowledge graphs for improved context and reduced hallucination.',
    topics: [
      'Hybrid Retrieval (FAISS + BM25)',
      'Citation & Semantic Graphs',
      'Graph Expansion (BFS)',
      'Cross-Encoder Reranking',
      'Context Compression',
    ],
    projects: ['AetherCV'],
    impact:
      'Achieved 0% hallucination rate and 0.94 context recall on production system',
  },
  {
    id: 'agentic-systems',
    title: 'Agentic AI Systems',
    description:
      'Designing multi-agent architectures with semantic routing, query decomposition, and autonomous decision-making for complex workflows.',
    topics: [
      'Multi-Agent Orchestration',
      'Semantic Routing',
      'Query Decomposition',
      'ReAct Patterns',
      'LangGraph & CrewAI',
    ],
    projects: ['AetherCV', 'AyurGenix', 'TalentForge AI'],
    impact:
      'Built 3 production agentic systems with autonomous reasoning and grounded synthesis',
  },
  {
    id: 'fine-tuning',
    title: 'Fine-Tuning Research',
    description:
      'Exploring parameter-efficient fine-tuning techniques (LoRA, QLoRA) for domain adaptation and model optimization.',
    topics: [
      'LoRA & QLoRA',
      'Domain Adaptation',
      'Instruction Tuning',
      'Model Compression',
      'Transfer Learning',
    ],
    projects: ['AyurGenix (Character-CNN)'],
    impact:
      'Custom Character-CNN for Sanskrit-English classification with 95%+ accuracy',
  },
  {
    id: 'evaluation-engineering',
    title: 'Production Evaluation Engineering',
    description:
      'Building continuous evaluation pipelines with RAGAS, MLflow, and custom metrics for production AI systems.',
    topics: [
      'RAGAS Metrics',
      'MLflow Tracking',
      'Custom Fast Metrics',
      'Hallucination Detection',
      'Context Recall & Precision',
    ],
    projects: ['AetherCV'],
    impact:
      'Continuous evaluation loop with 0% hallucination, 0.94 context recall, 100% grounded rate',
  },
  {
    id: 'ai-infrastructure',
    title: 'AI Infrastructure',
    description:
      'Architecting scalable, observable, and cost-effective AI systems with Docker, Redis, PostgreSQL, and cloud deployment.',
    topics: [
      'Docker & Orchestration',
      'Redis Caching (7 layers)',
      'PostgreSQL Persistence',
      'FastAPI Services',
      'AWS EC2 Deployment',
    ],
    projects: ['AetherCV', 'LeadBoost SaaS', 'TalentForge AI'],
    impact:
      'CPU-first architecture achieving ~4.9s p99 latency without GPU dependency',
  },
  {
    id: 'knowledge-graphs',
    title: 'Knowledge Graph Construction',
    description:
      'Building citation and semantic graphs from unstructured data for enhanced retrieval and reasoning.',
    topics: [
      'Citation Graph Extraction',
      'Semantic Similarity Graphs',
      'Hybrid Graph Fusion',
      'Neo4j Integration',
      'Graph Traversal (BFS)',
    ],
    projects: ['AetherCV'],
    impact:
      '236 nodes, 1576 edges enabling graph-augmented retrieval with 100% retrieval hit rate',
  },
]
