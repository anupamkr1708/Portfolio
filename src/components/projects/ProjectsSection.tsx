import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, TrendingUp, Zap, Target, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useRef, useState } from 'react';
import ProjectImpactChart from './ProjectImpactChart';

const projects = [
  {
    title: 'AetherCV',
    tagline: 'Production AI Research Platform for Computer Vision',

    description:
      'End-to-end AI platform that combines semantic routing, hybrid retrieval, graph-enhanced reasoning, observability, evaluation pipelines, and production infrastructure to deliver evidence-grounded answers over computer vision research literature.',

    achievements: [
      'Hybrid retrieval system combining FAISS, BM25, RRF Fusion, and Cross-Encoder Reranking',
      '0.94 RAGAS Context Recall, 0.92 context precision and 89.8% grounded-answer benchmark performance',
      'Seven-layer intelligent caching architecture using Redis and semantic cache matching',
      '0.94 RAGAS Context Recall with continuous evaluation tracking',
      'Prometheus, Grafana, and MLflow powered observability and monitoring'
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
      'RAGAS'
    ],

    liveUrl: 'https://aether-cv.vercel.app/',
    githubUrl: 'https://github.com/anupamkr1708/AetherCV-Graph-RAG',

    gradient: 'from-orange-500 to-cyan-500',

    impactMetric: {
      value: 94,
      label: 'RAGAS Recall',
      prefix: ''
    },

    image: '/images/aether1.png'
  },
  {
    title: 'LeadBoost AI',
    tagline: 'AI Lead Discovery & Intelligence Platform',
    description:  'Full-stack AI platform that automates lead discovery, enrichment, qualification, and personalized outreach through distributed processing, LLM-powered workflows, and scalable SaaS infrastructure.',
    achievements: [
      'Built multi-tenant SaaS architecture with authentication, subscriptions, and RBAC',
      'Engineered Celery + Redis distributed task queues for large-scale lead processing',
      'Automated lead enrichment and AI-powered prospect qualification workflows',
      'Integrated LLM-driven outreach generation and company intelligence extraction',
      'Containerized production deployment with Docker and PostgreSQL'
    ],
    tech: ['FastAPI','Celery','Redis','PostgreSQL','Docker','React','LangChain','Playwright'],
    liveUrl: 'https://lead-boost-saas.vercel.app/',
    githubUrl: 'https://github.com/anupamkr1708/LeadBoost-saas',
    gradient: 'from-green-500 to-cyan-500',
    impactMetric: {  value: 88.5,label: 'Website Resolution success',prefix: '' },
    image: '/images/leadboost.png'
  },
  {
    title: 'Ayurgenix AI',
    tagline: 'Agentic AI Platform for Ayurvedic Knowledge Systems',
    description: 'Production-grade AI platform that transforms classical Ayurvedic literature into an intelligent knowledge system using multi-agent reasoning, semantic retrieval, and grounded LLM generation.',
    achievements: [
      'Built an LLM-powered retrieval platform over 10,000+ medical knowledge documents, validated across 500+ evaluation queries using RAGAS-based evaluation frameworks',
      'Implemented agentic retrieval workflows with query expansion, intent classification, reranking, and confidence-based response generation',
      'Engineered Pinecone-powered semantic search achieving sub-second retrieval latency with improved context relevance and citation quality',
      'Developed secure FastAPI APIs with JWT authentication, streaming responses, conversation memory, and usage tracking',
      'Designed production-ready deployment architecture using PostgreSQL, Docker, and scalable asynchronous AI services'
    ],
    tech: ['FastAPI','Pinecone','PostgreSQL','Docker','PyTorch','Sentence Transformers','LangSmith','JWT'],
    liveUrl: 'https://ayurgenix-ai.streamlit.app/',
    githubUrl: 'https://github.com/anupamkr1708/AyurProject',
    gradient: 'from-emerald-500 to-teal-500',
    impactMetric: { value: 500, label: 'ms Response Time', prefix: '<' },
    image: '/images/Ayurgenix.png'
  },
  {
    title: 'TalentForge AI',
    tagline: 'AI-Powered Job Application Orchestration Platform',
    description: 'End-to-end intelligent automation platform that combines LLM-powered career intelligence, browser automation, analytics, and workflow orchestration to streamline large-scale job application management.',
    achievements: [
      'Designed a multi-layer architecture with Controller, Service, Storage, Platform, and Analytics components',
      'Built LLM-based resume compatibility scoring and intelligent application prioritization workflows',
      'Automated application execution using Playwright with anti-detection mechanisms and safety controls',
      'Implemented lifecycle tracking and analytics dashboards for monitoring application outcomes and trends',
      'Integrated configurable rate limiting, blacklists, approval workflows, and dry-run execution modes'
    ],
    tech: ['Python','Groq','Playwright','Streamlit','SQLite','Pandas','AsyncIO','Docker'],
    liveUrl: 'https://talentforge-ai.streamlit.app',
    githubUrl: 'https://github.com/anupamkr1708/TalentForge-AI',
    gradient: 'from-sky-500 to-cyan-500',
    impactMetric: { value: 90, label: 'Manual Effort Reduced', suffix: '%'},
    image: '/images/TalentForge.png'
  },
  {
    title: 'SentinelAI IDS',
    tagline: 'Real-Time AI-Powered Network Threat Detection Platform',
    description: 'Production-grade intrusion detection system that combines machine learning, anomaly detection, explainable AI, and real-time traffic analysis to identify cyber threats across enterprise networks.',
    achievements: [
      'Built a hybrid detection pipeline combining Random Forest classification and Autoencoder-based anomaly detection across 39 network flow features',
      'Implemented real-time packet capture, flow aggregation, and threat analysis using Scapy and WebSocket-based streaming architecture',
      'Detected DDoS, Botnet, Brute Force, Infiltration, Port Scan, and Web Attack patterns with explainable AI insights powered by LIME',
      'Engineered interactive security dashboards with live traffic visualization, attack analytics, and risk-level assessment workflows',
      'Developed secure JWT-based authentication, role-based access controls, and production-ready monitoring infrastructure'
    ],
    tech: ['Python','TensorFlow','Scikit-Learn','Flask','React','Node.js','MongoDB','Scapy','WebSockets','LIME'],
    githubUrl: 'https://github.com/anupamkr1708/Intrusion-Detection-System',
    gradient: 'from-red-500 to-orange-500',
    impactMetric: { value: 95, label: 'Detection Accuracy' },
    image: '/images/IDS.png'
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;

    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative perspective-1000 min-w-[350px] md:min-w-[600px] lg:min-w-[900px] snap-center"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ transform: "translateZ(-50px)" }}
      />

      <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-[2rem] border border-white/10 overflow-hidden hover:border-cyan-400/50 transition-colors duration-500 shadow-2xl h-full flex flex-col lg:flex-row">

        <div className="p-8 lg:p-10 flex flex-col justify-between space-y-6 lg:w-1/2" style={{ transform: "translateZ(20px)" }}>
          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-block"
            >
              <h3 className="text-3xl lg:text-4xl font-bold mb-3 text-[#F0EEE8]">
                {project.title}
              </h3>
            </motion.div>
            <p className="text-cyan-400 text-lg font-medium">
              {project.tagline}
            </p>
            <p className="text-gray-300 text-base leading-relaxed line-clamp-3 hover:line-clamp-none transition-all">
              {project.description}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold uppercase tracking-wider text-xs">
              <Target className="w-4 h-4" />
              <span>Key Achievements</span>
            </div>
            <div className="grid gap-2">
              {project.achievements.slice(0, 3).map((achievement, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-2"
                >
                  <Zap className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className={`px-3 py-1 bg-white/5 rounded-full text-xs text-cyan-300 border border-white/10 hover:bg-white/10 transition-colors`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4 pt-2">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${project.gradient} rounded-full text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all`}
              >
                <ExternalLink size={16} />
                Live Demo
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-white font-bold text-sm hover:bg-white/10 transition-all"
              >
                <FaGithub size={16} />
                Code
              </motion.a>
            )}
          </div>
        </div>

        <div className="relative h-[300px] lg:h-auto lg:w-1/2 bg-gradient-to-br from-slate-800 to-slate-900 p-8 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

          <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              scale: 1.1,
              translateX: useTransform(mouseX, [-0.5, 0.5], ["-5%", "5%"]),
              translateY: useTransform(mouseY, [-0.5, 0.5], ["-5%", "5%"]),
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="relative z-10 w-full max-w-[280px]"
            style={{ transform: "translateZ(50px)" }}
          >
            <div className={`bg-gradient-to-br ${project.gradient} bg-opacity-10 rounded-3xl p-6 border border-white/10 backdrop-blur-md shadow-xl`}>
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-white mx-auto mb-4 drop-shadow-lg" />
                <div className="text-5xl font-black text-white mb-2 tracking-tight drop-shadow-lg">
                  {project.impactMetric.prefix}{project.impactMetric.value}
                  {!project.impactMetric.prefix && '%'}
                </div>
                <div className="text-sm text-white/90 font-bold uppercase tracking-widest">
                  {project.impactMetric.label}
                </div>
              </div>
              <div className="mt-6 h-[100px]">
                <ProjectImpactChart value={project.impactMetric.value} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Swipe detection logic
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      scrollRight();
    } else if (isRightSwipe) {
      scrollLeft();
    }

    // Reset
    setTouchStart(0);
    setTouchEnd(0);
  };

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -window.innerWidth * 0.8, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: window.innerWidth * 0.8, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="text-4xl md:text-6xl font-black mb-3 leading-tight"
            style={{
              color: '#38bdf8',
              textShadow: '0 0 25px rgba(56,189,248,0.35)',
            }}
            
          >
            Featured Projects
          </h2>

          <div className="flex justify-center mb-5">
            <div
              className="h-1 w-24 rounded-full"
              style={{
                background:
                  'linear-gradient(90deg,#38bdf8,#06b6d4,#38bdf8)',
                boxShadow:
                  '0 0 20px rgba(56,189,248,0.5)',
              }}
            />
          </div>

          <p className="text-slate-400 text-lg">
            Swipe to explore my latest work
          </p>
        </motion.div>

        <div className="relative">
          {/* Scroll Buttons for Desktop */}
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-slate-800/80 p-3 rounded-full text-white hover:bg-cyan-500 hover:scale-110 transition-all hidden md:block backdrop-blur-sm border border-white/10"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-slate-800/80 p-3 rounded-full text-white hover:bg-cyan-500 hover:scale-110 transition-all hidden md:block backdrop-blur-sm border border-white/10"
          >
            <ChevronRight size={24} />
          </button>

          {/* Horizontal Scroll Container */}
          <div
            ref={containerRef}
            className="flex overflow-x-auto gap-6 md:gap-8 pb-12 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}

            {/* CTA Card as the last item */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="min-w-[300px] flex items-center justify-center snap-center"
            >
              <div className="text-center p-8 bg-white/5 rounded-3xl border border-white/10 hover:border-cyan-400/30 transition-colors">
                <FaGithub size={48} className="mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-bold text-white mb-2">View More</h3>
                <p className="text-gray-400 mb-6">Check out more projects on GitHub</p>
                <a
                  href="https://github.com/anupamkr1708"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Visit GitHub
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
