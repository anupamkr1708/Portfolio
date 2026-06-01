'use client'

import { motion } from 'framer-motion'
import {
  Brain,
  Network,
  Server,
  Activity,
  Eye,
  Cloud,
} from 'lucide-react'

const expertise = [
  {
    icon: Brain,
    title: 'LLM Engineering',
    description:
      'Building production LLM applications with retrieval, agent workflows, semantic search, model serving, and orchestration frameworks.',
    tech: [
      'LangChain',
      'LangGraph',
      'CrewAI',
      'OpenAI',
      'Transformers',
      'vLLM',
      'Ollama',
    ],
    color: '#e8622a',
  },

  {
    icon: Network,
    title: 'Retrieval Systems',
    description:
      'Designing knowledge systems powered by hybrid retrieval, reranking, vector search, graph reasoning, and citation-grounded responses.',
    tech: [
      'Neo4j',
      'FAISS',
      'Pinecone',
      'BM25',
      'Hybrid Search',
      'RRF Fusion',
      'Semantic Router',
      'RAGAS',
    ],
    color: '#f5a623',
  },

  {
    icon: Server,
    title: 'AI Platform Engineering',
    description:
      'Developing scalable backend systems, APIs, microservices, and workflow automation platforms for production AI applications.',
    tech: [
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Celery',
      'SQLAlchemy',
      'REST APIs',
      'WebSockets',
      'Microservices',
    ],
    color: '#14b8a6',
  },

  {
    icon: Eye,
    title: 'Computer Vision',
    description:
      'Building OCR pipelines, document intelligence systems, image processing workflows, and deep learning applications.',
    tech: [
      'PyTorch',
      'OpenCV',
      'OCR',
      'Computer Vision',
      'YOLO',
      'CNNs',
      'Image Processing',
      'Deep Learning',
    ],
    color: '#3b82f6',
  },

  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description:
      'Deploying containerized applications with CI/CD, cloud-native architectures, automation workflows, and scalable infrastructure.',
    tech: [
      'Docker',
      'AWS EC2',
      'GitHub Actions',
      'Linux',
      'CI/CD',
      'Nginx',
      'Cloud Deployment',
    ],
    color: '#06b6d4',
  },

  {
    icon: Activity,
    title: 'MLOps & Observability',
    description:
      'Ensuring reliability through monitoring, evaluation, experimentation, telemetry, and continuous improvement pipelines.',
    tech: [
      'MLflow',
      'Prometheus',
      'Grafana',
      'RAGAS',
      'Model Evaluation',
      'Monitoring',
      'Telemetry',
    ],
    color: '#8b5cf6',
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2
            className="text-4xl md:text-6xl font-black mb-3 leading-tight"
            style={{
              color: '#38bdf8',
              textShadow:
                '0 0 12px rgba(56,189,248,0.25), 0 0 32px rgba(56,189,248,0.15)',
            }}
          >
            Skills & Expertise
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

          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
            Designing intelligent systems that combine LLMs, retrieval
            architectures, backend platforms, observability, and cloud
            infrastructure for production environments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
              }}
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              className="
                backdrop-blur-md
                rounded-2xl
                p-8
                border
                border-white/10
                hover:border-white/20
                transition-all
                group
                bg-black/20
              "
            >
              <div
                className="
                  w-14
                  h-14
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  mb-6
                  transition-transform
                  group-hover:scale-110
                "
                style={{
                  backgroundColor: `${item.color}20`,
                  border: `1px solid ${item.color}40`,
                }}
              >
                <item.icon
                  className="w-7 h-7"
                  style={{
                    color: item.color,
                  }}
                />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6 min-h-[90px]">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3
                      py-1.5
                      rounded-full
                      text-xs
                      font-medium
                      border
                    "
                    style={{
                      backgroundColor: `${item.color}10`,
                      borderColor: `${item.color}30`,
                      color: item.color,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}