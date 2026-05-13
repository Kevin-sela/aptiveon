import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Layers, Database, GitBranch, Users } from 'lucide-react'

const products = [
  {
    code: 'AWE',
    name: 'Aptiveon Workflow Engine',
    tagline: 'The orchestration layer everything runs on.',
    desc: 'Connect your data sources, design automation flows, integrate third-party tools, and route work to humans when AI alone isn\'t enough. AWE is the platform both products are built on.',
    pillars: [
      'Visual workflow builder + code escape hatch',
      'Retrieval & memory across runs',
      '200+ native integrations + webhooks',
      'Human-in-the-loop review queues',
      'Full audit trail on every execution',
    ],
    specs: [
      { label: '< 2ms', sub: 'median latency' },
      { label: '99.9%', sub: 'uptime SLA' },
      { label: '87K+', sub: 'daily events' },
    ],
    accent: '#1d4ed8',
    light: 'rgba(29,78,216,0.07)',
    border: 'rgba(29,78,216,0.22)',
    icon: Layers,
  },
  {
    code: 'AKA',
    name: 'Knowledge Assistant',
    tagline: 'Grounded Q&A over your own documents.',
    desc: 'An AI assistant that reads your actual knowledge base and answers accurately — with source citations, freshness controls, and an evaluation harness that catches regressions before users do.',
    pillars: [
      'Semantic chunking on document structure',
      'Embedding benchmarked per corpus',
      'Citation & attribution on every answer',
      'Coverage + accuracy evaluation pipelines',
      'Role-scoped access · no data leaves tenant',
    ],
    specs: [
      { label: '99.4%', sub: 'cited-answer accuracy' },
      { label: '< 2s', sub: 'SOP retrieval time' },
      { label: '4.2M+', sub: 'documents indexed' },
    ],
    accent: '#3b82f6',
    light: 'rgba(59,130,246,0.07)',
    border: 'rgba(59,130,246,0.22)',
    icon: Database,
  },
]

const ARCH_STEPS = [
  { icon: GitBranch, label: 'AWE Platform', desc: 'Orchestration, retrieval, integrations, human review' },
  { icon: Layers,    label: 'AWE Product',  desc: 'Workflow automation built on the platform layer' },
  { icon: Database,  label: 'AKA Product',  desc: 'Knowledge assistant running as a platform tenant' },
  { icon: Users,     label: 'Your stack',   desc: 'Your data, your infra, your access controls' },
]

export default function Products() {
  return (
    <section className="section products-section" id="products">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">Platform</span>
          <h2 className="section-title">Two products.<br />One platform.</h2>
          <p className="section-sub products-sub">
            Platform-first, products as tenants. Every product inherits AWE's orchestration,
            retrieval, integrations, and human-review layer for free — so we ship faster
            and you get a coherent system, not a patchwork.
          </p>
        </motion.div>

        {/* Architecture flow */}
        <motion.div
          className="products-arch"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-6%' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {ARCH_STEPS.map((s, i) => (
            <div key={s.label} className="products-arch-step">
              <div className="products-arch-icon">
                <s.icon size={16} />
              </div>
              <div className="products-arch-body">
                <div className="products-arch-label">{s.label}</div>
                <div className="products-arch-desc">{s.desc}</div>
              </div>
              {i < ARCH_STEPS.length - 1 && <div className="products-arch-arrow">→</div>}
            </div>
          ))}
        </motion.div>

        <div className="products-grid">
          {products.map((p, i) => (
            <motion.div
              key={p.code}
              className="product-card"
              style={{ borderColor: p.border, '--p-accent': p.accent, '--p-light': p.light } as React.CSSProperties}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-6%' }}
              transition={{ duration: 0.65, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5, transition: { duration: 0.22 } }}
            >
              <div className="product-code" style={{ color: p.accent, background: p.light, borderColor: p.border }}>
                {p.code}
              </div>
              <h3 className="product-name">{p.name}</h3>
              <p className="product-tagline" style={{ color: p.accent }}>{p.tagline}</p>
              <p className="product-desc">{p.desc}</p>

              {/* Specs strip */}
              <div className="product-specs">
                {p.specs.map((s) => (
                  <div key={s.label} className="product-spec">
                    <div className="product-spec-value" style={{ color: p.accent }}>{s.label}</div>
                    <div className="product-spec-sub">{s.sub}</div>
                  </div>
                ))}
              </div>

              <ul className="product-pillars">
                {p.pillars.map(pl => (
                  <li key={pl} style={{ color: 'var(--text-2)' }}>
                    <CheckCircle2 size={13} style={{ color: p.accent, flexShrink: 0 }} />
                    {pl}
                  </li>
                ))}
              </ul>
              <a href="#cta" className="product-cta" style={{ color: p.accent }}>
                Learn more <ArrowRight size={13} />
              </a>
              <div className="product-glow" style={{ background: `radial-gradient(circle at 80% 20%, ${p.accent}18, transparent 60%)` }} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="products-next"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="products-next-label">What's next</div>
          <p className="products-next-body">
            The third product slot stays empty until a real partner use case earns it.
            We'd rather have one solid, well-maintained product on top of AWE than
            three half-built ones chasing a roadmap.
          </p>
          <a href="#cta" className="products-next-cta">Propose a use case →</a>
        </motion.div>
      </div>
    </section>
  )
}
