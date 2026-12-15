import type { FlowId } from './flows'

export interface ImagePanel {
  kind?: 'image'
  id: string
  label: string
  src: string
  alt: string
  width: number
  height: number
  /** 'diagram' fills the frame edge to edge; 'screenshot' is shown inset on a stage. */
  variant: 'screenshot' | 'diagram'
}

/** A built-in animated view, drawn in code so it stays sharp and tiny. */
export interface AnimatedPanel {
  kind: 'animation'
  id: string
  label: string
  animation: 'aethercv-query-flow' | 'leadboost-query-flow'
  /** Set to render the compact flow scene from flows.ts instead of the bespoke AetherCV scene. */
  flow?: FlowId
}

export type Panel = ImagePanel | AnimatedPanel

export interface VideoAsset {
  title: string
  caption: string
  /** Add the file to /public/videos and set the path here, e.g. '/videos/aethercv-architecture.mp4'. */
  src?: string
  poster?: string
  /** WebVTT captions for the video, e.g. '/videos/name.vtt'. */
  captions?: string
}

export interface Slide {
  id: string
  title: string
  caption: string
  src: string
  /** Optional smaller image for the thumbnail rail. Falls back to `src`. */
  thumb?: string
  alt: string
  width: number
  height: number
}

export interface CaseStudy {
  id: string
  title: string
  kicker: string
  summary: string
  address: string
  panels: Panel[]
  /** Extra architecture diagrams, opened as a slide viewer from a button under the main frame. */
  gallery?: { title: string; summary: string; slides: Slide[] }
  metrics: { value: string; label: string }[]
  metricsNote: string
  video: VideoAsset
  decisions: { title: string; body: string }[]
  stack: string[]
  links: { label: string; href: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'leadboost',
    title: 'LeadBoost + Mailer Agent',
    kicker: 'Multi-tenant lead discovery and approved outreach',
    summary:
      'Describe the businesses you want. LeadBoost finds them, verifies their websites, and qualifies them with a LangGraph workflow, then hands approved leads to a separate Mailer Agent that writes, sends, and tracks the outreach.',
    address: 'lead-boost-saas.vercel.app',
    panels: [
      { kind: 'animation', id: 'lead-flow', label: 'Lead flow', animation: 'leadboost-query-flow', flow: 'leadboost' },
      {
        id: 'architecture',
        label: 'Architecture',
        src: '/images/leadboost-architecture.svg',
        alt: 'LeadBoost ecosystem system architecture: the customer-facing control plane and the independent Mailer Agent service',
        width: 1600,
        height: 1000,
        variant: 'diagram',
      },
    ],
    metrics: [
      { value: '88.8%', label: 'website resolution' },
      { value: '87.4%', label: 'automated validation' },
      { value: '1.4%', label: 'duplicates' },
    ],
    metricsNote: '113-query benchmark across 581 businesses',
    video: {
      title: 'Full walkthrough',
      caption: 'From the problem to the product: discovery, outreach governance, the two-service integration, communication processing, and delivery controls.',
      src: '/videos/leadboost-walkthrough.mp4',
      poster: '/images/posters/leadboost.webp',
    },
    decisions: [
      { title: 'AI steps degrade, never fail', body: 'Every agent has a deterministic fallback, so a model outage lowers quality without stopping the pipeline.' },
      { title: 'Two services, one hard boundary', body: 'The Mailer owns its own database and keys; LeadBoost calls it server-to-server with a per-organization key.' },
      { title: 'Durable, idempotent sending', body: 'Dispatches are committed before work begins, claimed with leases, and ambiguous outcomes are reconciled instead of retried.' },
      { title: 'Human-approved replies', body: 'Users approve the exact text, and the Mailer re-verifies it immediately before sending.' },
    ],
    stack: ['FastAPI', 'LangGraph', 'PostgreSQL', 'Next.js', 'Playwright', 'Docker'],
    links: [
      { label: 'Live demo', href: 'https://lead-boost-saas.vercel.app/' },
      { label: 'LeadBoost', href: 'https://github.com/anupamkr1708/LeadBoost-saas' },
      { label: 'Mailer Agent', href: 'https://github.com/anupamkr1708/LeadBoost-mail-agent' },
    ],
  },
  {
    id: 'aethercv',
    title: 'AetherCV',
    kicker: 'Hybrid Graph-RAG research assistant',
    summary:
      'Cited answers to computer-vision research questions: hybrid retrieval, graph expansion, and evidence-only synthesis on a CPU-only FastAPI service, monitored with Prometheus and Grafana.',
    address: 'aether-cv.vercel.app',
    panels: [
      { kind: 'animation', id: 'query-flow', label: 'Query flow', animation: 'aethercv-query-flow' },
      {
        id: 'architecture',
        label: 'Architecture',
        src: '/images/aethercv/complete-system-architecture.svg',
        alt: 'AetherCV complete system architecture: offline ingestion, index and graph build, online reasoning, and operations and evaluation',
        width: 3200,
        height: 1800,
        variant: 'diagram',
      },
    ],
    gallery: {
      title: 'AetherCV architecture diagrams',
      summary: 'Ingestion, knowledge graph, retrieval, reasoning, generation, caching, API, and observability',
      slides: [
        {
          id: 'system',
          title: 'Complete system',
          caption: 'Four planes: offline ingestion, index and graph build, online reasoning, and operations and evaluation.',
          src: '/images/aethercv/complete-system-architecture.svg',
          alt: 'AetherCV complete system architecture',
          width: 3200,
          height: 1800,
        },
        {
          id: 'ingestion',
          title: 'Data ingestion',
          caption: 'CVPR discovery, PDF download, GROBID or pdfplumber extraction, section-aware chunking, and BGE embeddings.',
          src: '/images/aethercv/data-ingestion-pipeline.svg',
          alt: 'Research data collection and indexing pipeline',
          width: 3000,
          height: 1390,
        },
        {
          id: 'graph',
          title: 'Knowledge graph',
          caption: 'Co-citation, semantic, and hybrid paper graphs, built offline and loaded in memory at runtime.',
          src: '/images/aethercv/knowledge-graph-architecture.svg',
          alt: 'Citation, semantic, and hybrid knowledge graph architecture',
          width: 3000,
          height: 1400,
        },
        {
          id: 'retrieval',
          title: 'Hybrid retrieval',
          caption: 'Query expansion, FAISS and BM25, Reciprocal Rank Fusion with section boosts, diversity, a conditional cross-encoder, and compression.',
          src: '/images/aethercv/hybrid-retrieval-pipeline.svg',
          alt: 'Hybrid retrieval pipeline',
          width: 2400,
          height: 1350,
        },
        {
          id: 'reasoning',
          title: 'Agentic reasoning',
          caption: 'A semantic router with three outcomes, sub-query decomposition, and gated, bounded graph expansion.',
          src: '/images/aethercv/agentic-graph-reasoning.svg',
          alt: 'Agentic reasoning and bounded graph expansion',
          width: 2600,
          height: 1500,
        },
        {
          id: 'generation',
          title: 'Grounded generation',
          caption: 'Evidence-only synthesis, a citation whitelist, and an entity-support check on the live path, alongside the evaluation pipeline.',
          src: '/images/aethercv/grounded-generation-architecture.svg',
          alt: 'Grounded generation and answer validation',
          width: 2400,
          height: 1570,
        },
        {
          id: 'cache',
          title: 'Layered caching',
          caption: 'In-process and Redis caches, each guarding a different computation, with time-sensitive queries bypassing them.',
          src: '/images/aethercv/seven-layer-cache-architecture.svg',
          alt: 'Seven-layer cache architecture',
          width: 2400,
          height: 1400,
        },
        {
          id: 'backend',
          title: 'Backend and API',
          caption: 'FastAPI with middleware, JWT auth, usage quotas, PostgreSQL, Redis, and REST plus server-sent events.',
          src: '/images/aethercv/backend-api-architecture.svg',
          alt: 'Backend and API architecture',
          width: 2600,
          height: 1390,
        },
        {
          id: 'observability',
          title: 'Observability and MLOps',
          caption: 'Live Prometheus and Grafana telemetry, kept separate from offline RAGAS and MLflow evaluation.',
          src: '/images/aethercv/observability-mlops-architecture.svg',
          alt: 'Observability and MLOps architecture',
          width: 2600,
          height: 1170,
        },
      ],
    },
    metrics: [
      { value: '0.94', label: 'context recall' },
      { value: '0.76', label: 'faithfulness' },
      { value: '~4.9s', label: 'p99, CPU-only' },
    ],
    metricsNote: '64-question RAGAS benchmark',
    video: {
      title: 'Full walkthrough',
      caption: 'From the research problem to the finished answer: ingestion, the knowledge graph, hybrid retrieval, reasoning, caching, the API, and observability.',
      src: '/videos/aethercv-walkthrough.mp4',
      poster: '/images/posters/aethercv.webp',
    },
    decisions: [
      { title: 'Fuse, then rerank selectively', body: 'FAISS and BM25 merge through Reciprocal Rank Fusion with section-aware boosts; a cross-encoder reranks only complex queries.' },
      { title: 'Bounded graph expansion', body: 'Two-hop expansion over citation and semantic edges, capped by edge weight, paper count, and a strict latency budget.' },
      { title: 'Layered caching', body: 'Agent output, retrieval, decomposition, and intent are cached across in-process and Redis layers; time-sensitive queries bypass the cache.' },
      { title: 'Evidence-only answers', body: 'Synthesis is limited to retrieved evidence, a citation whitelist drops anything not retrieved, and an entity-support check lowers confidence. Quality is tracked with RAGAS, MLflow, and Grafana.' },
    ],
    stack: ['FastAPI', 'FAISS', 'BM25', 'Redis', 'Prometheus', 'MLflow'],
    links: [
      { label: 'Live demo', href: 'https://aether-cv.vercel.app/' },
      { label: 'Source', href: 'https://github.com/anupamkr1708/AetherCV-Graph-RAG' },
    ],
  },
]

export interface OtherProject {
  title: string
  tag: string
  body: string
  stack: string[]
  /** Animated cover loop, defined in flows.ts. */
  flow: FlowId
  /** Architecture slides shown in the project popup. Empty means none yet. */
  architecture: Slide[]
  video: VideoAsset
  demo?: string
  source: string
}

export const otherProjects: OtherProject[] = [
  {
    title: 'Ayurgenix AI',
    tag: 'Agentic RAG',
    body: 'Agentic retrieval over 10,000+ classical-medicine documents, with intent classification, reranking, and JWT-secured streaming APIs.',
    stack: ['FastAPI', 'Pinecone', 'PostgreSQL', 'PyTorch'],
    flow: 'ayurgenix',
    architecture: [
      {
        id: 'overview',
        title: 'System overview',
        caption: 'Offline knowledge preparation builds a Pinecone index; an authenticated Streamlit and FastAPI path queries it through an agentic RAG engine.',
        src: '/images/ayurgenix/system-overview.svg',
        alt: 'Ayurgenix system overview',
        width: 2400,
        height: 1260,
      },
      {
        id: 'complete',
        title: 'Complete architecture',
        caption: 'End to end: vocabulary, OCR, NLP, chunking, and embeddings feeding the vector index, then the authenticated request path across the Streamlit frontend and FastAPI backend.',
        src: '/images/ayurgenix/complete-architecture.svg',
        alt: 'Ayurgenix complete system architecture',
        width: 2400,
        height: 2344,
      },
      {
        id: 'detailed',
        title: 'Data pipeline and RAG flow',
        caption: 'Component level: document and vocabulary preparation, chunking and indexing, then quota, memory, retrieval, reranking, generation, and the confidence gate.',
        src: '/images/ayurgenix/detailed-data-and-rag-flow.svg',
        alt: 'Ayurgenix detailed offline data pipeline and online agentic RAG flow',
        width: 3040,
        height: 3728,
      },
    ],
    video: {
      title: 'Architecture walkthrough',
      caption: 'From a reader’s question back to a page: preparation, retrieval, reranking, generation, and the confidence gate.',
      src: '/videos/ayurgenix-architecture.mp4',
      poster: '/images/ayurgenix/poster.webp',
      captions: '/videos/ayurgenix-architecture.vtt',
    },
    demo: 'https://ayurgenix-ai.streamlit.app/',
    source: 'https://github.com/anupamkr1708/AyurProject',
  },
  {
    title: 'ReleasePilot',
    tag: 'Agentic QA and incident remediation',
    body: 'Catches the failures a green health check misses. A LangGraph agent drives Playwright through MCP, checks business outcomes against the UI, API, and database, and pauses for human approval before any fix. Hybrid execution cut provider attempts by 87.5% across 24 paired benchmark runs, with 398 passing tests.',
    stack: ['LangGraph', 'Playwright MCP', 'FastAPI', 'SQLite', 'Docker'],
    flow: 'releasepilot',
    architecture: [
      {
        id: 'architecture',
        title: 'System architecture',
        caption: 'A trusted LangGraph supervisor runs an unprivileged browser QA process, derives a deterministic verdict, gates remediation on human approval, and executes it in a separate privileged process.',
        src: '/images/releasepilot/architecture.svg',
        alt: 'ReleasePilot architecture: operator CLI, LangGraph supervisor, Playwright MCP browser verification, bounded AI planner, evidence and diagnosis, and privileged local recovery',
        width: 2400,
        height: 1360,
      },
    ],
    video: { title: 'Architecture walkthrough', caption: 'From a failing customer journey to approved remediation and an independent recovery check.' },
    source: 'https://github.com/anupamkr1708/ReleasePilot',
  },
  {
    title: 'SentinelAI IDS',
    tag: 'Intrusion detection',
    body: 'Flow-based detection: a Random Forest classifies every terminated flow over 39 features and streams results live, with on-demand autoencoder and LIME explanations.',
    stack: ['Scapy', 'Flask', 'TensorFlow', 'React'],
    flow: 'sentinel',
    architecture: [
      {
        id: 'traffic',
        title: 'Network traffic processing',
        caption: 'From the monitored interface to a 39-dimensional feature vector: packet parsing, bidirectional flow aggregation, termination, and feature extraction.',
        src: '/images/ids/network-traffic-processing.svg',
        alt: 'Network data acquisition and feature engineering architecture',
        width: 2400,
        height: 1520,
      },
      {
        id: 'ml',
        title: 'Machine learning',
        caption: 'Offline artifact provenance, runtime Random Forest classification, autoencoder reconstruction analysis, and LIME explanation.',
        src: '/images/ids/machine-learning-architecture.svg',
        alt: 'Machine learning architecture: Random Forest, autoencoder, and LIME',
        width: 2400,
        height: 1610,
      },
      {
        id: 'realtime',
        title: 'Real-time detection and dashboard',
        caption: 'From a captured packet to a row in the live table, and from that row to the per-flow drill-down.',
        src: '/images/ids/realtime-detection-dashboard.svg',
        alt: 'Real-time detection and dashboard flow',
        width: 2400,
        height: 1500,
      },
      {
        id: 'backend',
        title: 'Backend and service communication',
        caption: 'Two independent services, Node.js/Express for auth and Python Flask-SocketIO for detection, with the browser talking to both.',
        src: '/images/ids/backend-service-architecture.svg',
        alt: 'Backend and service communication architecture',
        width: 2400,
        height: 1550,
      },
      {
        id: 'auth',
        title: 'Authentication and access',
        caption: 'Registration, login, JWT issuance, client-side session state and route guards.',
        src: '/images/ids/authentication-security-architecture.svg',
        alt: 'Authentication and user access architecture',
        width: 2400,
        height: 1890,
      },
    ],
    video: { title: 'Architecture walkthrough', caption: 'From packet capture and flow aggregation to classification and the live dashboard.' },
    source: 'https://github.com/anupamkr1708/Intrusion-Detection-System',
  },
]
