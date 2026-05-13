import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Zap, Brain, ShieldCheck, Cloud, Code2, BarChart3,
} from 'lucide-react'

const cards = [
  {
    icon: Zap,
    cls: 'feature-icon-blue',
    title: 'Real-time Processing',
    desc: 'Process and react to data the instant it arrives. Zero latency pipelines that handle millions of events per second.',
    photo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&q=85&auto=format&fit=crop',
    accent: '#1d4ed8',
  },
  {
    icon: Brain,
    cls: 'feature-icon-violet',
    title: 'AI-Powered Core',
    desc: 'Intelligent automation that learns from your patterns, adapts to your workflows, and improves over time.',
    photo: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=640&q=85&auto=format&fit=crop',
    accent: '#7c3aed',
  },
  {
    icon: ShieldCheck,
    cls: 'feature-icon-cyan',
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II certified. End-to-end encryption, role-based access, and audit logs on every action.',
    photo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=640&q=85&auto=format&fit=crop',
    accent: '#0ea5e9',
  },
  {
    icon: Cloud,
    cls: 'feature-icon-green',
    title: 'Multi-Cloud Ready',
    desc: 'Deploy to AWS, GCP, or Azure. Run hybrid or fully on-prem. Your infrastructure, your rules.',
    photo: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=640&q=85&auto=format&fit=crop',
    accent: '#10b981',
  },
  {
    icon: Code2,
    cls: 'feature-icon-orange',
    title: 'Developer API',
    desc: 'REST and GraphQL APIs with SDKs in Python, Node, and Go. Build custom integrations in minutes.',
    photo: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=640&q=85&auto=format&fit=crop',
    accent: '#f59e0b',
  },
  {
    icon: BarChart3,
    cls: 'feature-icon-red',
    title: 'Deep Analytics',
    desc: 'Understand every step of your operations with real-time dashboards, anomaly detection, and exportable reports.',
    photo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=85&auto=format&fit=crop',
    accent: '#ef4444',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

function FeatureCard({ card }: { card: typeof cards[0] }) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateZ(8px)`
  }

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <motion.div
      ref={ref}
      className="feature-card"
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.18s ease, box-shadow 0.3s' }}
    >
      <div className="feature-card-photo-wrap">
        <img src={card.photo} alt={card.title} className="feature-card-photo" loading="lazy" decoding="async" />
        <div className="feature-card-photo-overlay" style={{ background: `linear-gradient(0deg, #fff 0%, rgba(255,255,255,0.6) 50%, transparent 100%)` }} />
      </div>
      <div className="feature-card-body">
        <div className={`feature-icon ${card.cls}`} style={{ borderColor: card.accent + '33', background: card.accent + '10' }}>
          <card.icon size={20} color={card.accent} />
        </div>
        <h3 className="feature-title">{card.title}</h3>
        <p className="feature-desc">{card.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section className="section" id="products">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">Platform</span>
          <h2 className="section-title">
            Everything you need<br />to move faster
          </h2>
          <p className="section-sub">
            A complete platform for building, deploying, and scaling intelligent
            systems — without the operational overhead.
          </p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-6%' }}
        >
          {cards.map((card) => (
            <FeatureCard key={card.title} card={card} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
