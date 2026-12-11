export interface ChapterProject {
  slug: string
  index: string
  title: string
  tagline: string
  description: string
  pipeline: string[]
  achievements: string[]
  tech: string[]
  metric: { value: string; label: string }
  liveUrl?: string
  githubUrl?: string
  image: string
}

export const aetherCV = {
  slug: 'aethercv',
  title: 'AetherCV',
  role: 'Autonomous CV Research Agent',
  summary:
    'An evidence-grounded research system combining semantic routing, hybrid retrieval, graph expansion, evaluation, and production observability.',
  pipeline: [
    'Query',
    'Semantic Router',
    'Hybrid Retrieval',
    'RRF Fusion',
    'Reranker',
    'Graph Expansion',
    'Context Builder',
    'LLM',
    'Evaluation',
  ],
  image: '/images/aether1.png',
  liveUrl: 'https://aether-cv.vercel.app/',
  githubUrl: 'https://github.com/anupamkr1708/AetherCV-Graph-RAG',
  modules: [
    {
      id: 'problem',
      title: 'Problem',
      body: 'Computer vision research literature is dense and fast-moving. Answering a technical question reliably requires more than similarity search — it requires evidence, citations, and a system that knows when it is uncertain.',
    },
    {
      id: 'architecture',
      title: 'Architecture',
      body: 'A query is routed semantically before retrieval, combined through hybrid search and fusion, reranked, expanded through a citation graph, then assembled into grounded context for generation — with every stage instrumented.',
      chips: ['FastAPI', 'Docker', 'Nginx'],
    },
    {
      id: 'retrieval',
      title: 'Retrieval',
      body: 'Hybrid retrieval fuses dense and sparse signals before reranking narrows the candidate set to the most relevant evidence.',
      chips: ['FAISS', 'BM25', 'RRF Fusion', 'Cross-Encoder Reranking'],
      stats: [
        { value: '0.94', label: 'Context Recall' },
        { value: '0.92', label: 'Context Precision' },
      ],
    },
    {
      id: 'graph',
      title: 'Graph Reasoning',
      body: 'A citation and semantic graph expands the initial retrieval set with related evidence, breadth-first, so answers can draw on connected research rather than isolated passages.',
    },
    {
      id: 'caching',
      title: 'Caching',
      body: 'A seven-layer caching architecture over Redis, with semantic cache matching, keeps repeated and near-duplicate queries fast without re-running the full pipeline.',
      chips: ['Redis', 'Semantic Cache Matching'],
      stats: [{ value: '84.4%', label: 'Cache Hit Rate' }],
    },
    {
      id: 'evaluation',
      title: 'Evaluation',
      body: 'Continuous evaluation tracks grounded-answer quality against a benchmark set, using RAGAS-based scoring rather than one-off manual review.',
      chips: ['RAGAS'],
      stats: [{ value: '89.8%', label: 'Grounded-Answer Benchmark' }],
    },
    {
      id: 'observability',
      title: 'Observability',
      body: 'Prometheus and Grafana track system health and latency in production; MLflow tracks evaluation runs over time so regressions are visible, not silent.',
      chips: ['Prometheus', 'Grafana', 'MLflow'],
    },
    {
      id: 'impact',
      title: 'Impact',
      body: 'The result is a research assistant that grounds its answers in retrievable evidence and is continuously measured against that standard.',
      stats: [
        { value: '<3s', label: 'Retrieval Latency' },
        { value: '89.8%', label: 'Grounded-Answer Benchmark' },
      ],
    },
  ],
  tech: [
    'Python',
    'FastAPI',
    'FAISS',
    'Redis',
    'PostgreSQL',
    'Prometheus',
    'Grafana',
    'MLflow',
    'Docker',
    'Nginx',
    'Groq',
    'RAGAS',
  ],
}

export const chapterProjects: ChapterProject[] = [
  {
    slug: 'leadboost',
    index: '02',
    title: 'LeadBoost AI',
    tagline: 'AI lead discovery & intelligence platform',
    description:
      'Full-stack AI platform that automates lead discovery, enrichment, qualification, and personalized outreach through distributed processing, LLM-powered workflows, and scalable SaaS infrastructure.',
    pipeline: ['Discovery', 'Enrichment', 'Qualification', 'LLM Reasoning', 'Outreach'],
    achievements: [
      'Built multi-tenant SaaS architecture with authentication, subscriptions, and RBAC',
      'Engineered Celery + Redis distributed task queues for large-scale lead processing',
      'Automated lead enrichment and AI-powered prospect qualification workflows',
      'Integrated LLM-driven outreach generation and company intelligence extraction',
    ],
    tech: ['FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Docker', 'React', 'LangChain', 'Playwright'],
    metric: { value: '88.5%', label: 'Website Resolution Success' },
    liveUrl: 'https://lead-boost-saas.vercel.app/',
    githubUrl: 'https://github.com/anupamkr1708/LeadBoost-saas',
    image: '/images/leadboost.png',
  },
  {
    slug: 'ayurgenix',
    index: '03',
    title: 'Ayurgenix AI',
    tagline: 'Agentic AI platform for Ayurvedic knowledge systems',
    description:
      'Production-grade AI platform that transforms classical Ayurvedic literature into an intelligent knowledge system using multi-agent reasoning, semantic retrieval, and grounded LLM generation.',
    pipeline: ['Query Expansion', 'Intent Classification', 'Semantic Retrieval', 'Reranking', 'Grounded Response'],
    achievements: [
      'Built an LLM-powered retrieval platform over 10,000+ medical knowledge documents, validated across 500+ evaluation queries using RAGAS-based evaluation',
      'Implemented agentic retrieval with query expansion, intent classification, reranking, and confidence-based generation',
      'Engineered Pinecone-powered semantic search with sub-second retrieval latency',
      'Developed secure FastAPI APIs with JWT authentication, streaming responses, and conversation memory',
    ],
    tech: ['FastAPI', 'Pinecone', 'PostgreSQL', 'Docker', 'PyTorch', 'Sentence Transformers', 'LangSmith', 'JWT'],
    metric: { value: '<500ms', label: 'Response Time' },
    liveUrl: 'https://ayurgenix-ai.streamlit.app/',
    githubUrl: 'https://github.com/anupamkr1708/AyurProject',
    image: '/images/Ayurgenix.png',
  },
  {
    slug: 'talentforge',
    index: '04',
    title: 'TalentForge AI',
    tagline: 'AI-powered job application orchestration',
    description:
      'End-to-end intelligent automation platform that combines LLM-powered career intelligence, browser automation, analytics, and workflow orchestration to streamline large-scale job application management.',
    pipeline: ['Job Discovery', 'Matching', 'Resume Analysis', 'Application', 'Tracking', 'Analytics'],
    achievements: [
      'Designed a multi-layer architecture with Controller, Service, Storage, Platform, and Analytics components',
      'Built LLM-based resume compatibility scoring and intelligent application prioritization',
      'Automated application execution using Playwright with anti-detection and safety controls',
      'Implemented lifecycle tracking and analytics dashboards for application outcomes',
    ],
    tech: ['Python', 'Groq', 'Playwright', 'Streamlit', 'SQLite', 'Pandas', 'AsyncIO', 'Docker'],
    metric: { value: '90%', label: 'Manual Effort Reduced' },
    liveUrl: 'https://talentforge-ai.streamlit.app',
    githubUrl: 'https://github.com/anupamkr1708/TalentForge-AI',
    image: '/images/TalentForge.png',
  },
  {
    slug: 'sentinelai',
    index: '05',
    title: 'SentinelAI IDS',
    tagline: 'Real-time AI-powered network threat detection',
    description:
      'Production-grade intrusion detection system that combines machine learning, anomaly detection, explainable AI, and real-time traffic analysis to identify cyber threats across enterprise networks.',
    pipeline: ['Traffic Capture', 'Feature Extraction', 'Classifier', 'Anomaly Detection', 'Risk Analysis'],
    achievements: [
      'Built a hybrid detection pipeline combining Random Forest classification and Autoencoder-based anomaly detection across 39 network flow features',
      'Implemented real-time packet capture, flow aggregation, and threat analysis using Scapy and WebSocket streaming',
      'Detected DDoS, Botnet, Brute Force, Infiltration, Port Scan, and Web Attack patterns with LIME-powered explainability',
      'Engineered interactive security dashboards with live traffic visualization and risk-level assessment',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-Learn', 'Flask', 'React', 'Node.js', 'MongoDB', 'Scapy', 'WebSockets', 'LIME'],
    metric: { value: '95%', label: 'Detection Accuracy' },
    githubUrl: 'https://github.com/anupamkr1708/Intrusion-Detection-System',
    image: '/images/IDS.png',
  },
]
