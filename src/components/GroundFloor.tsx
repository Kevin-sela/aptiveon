import { motion } from 'framer-motion'
import { ArrowRight, Bot, GitBranch, LayoutDashboard, Workflow } from 'lucide-react'

const capabilityCards = [
  {
    number: '02',
    title: 'Workflow automation',
    desc: 'Connect approvals, handoffs, documents, and APIs so routine work keeps moving without manual chasing.',
    Icon: Workflow,
    accent: '#1d4ed8',
  },
  {
    number: '03',
    title: 'AI integration',
    desc: 'Apply AI where it has real leverage: search, classification, drafting, copilots, and decision support.',
    Icon: Bot,
    accent: '#7c3aed',
  },
]

const deliveryModules = [
  { label: 'Internal tools', Icon: LayoutDashboard, accent: '#059669' },
  { label: 'Platform modernization', Icon: GitBranch, accent: '#ea580c' },
  { label: 'Systems integration', Icon: Workflow, accent: '#0f766e' },
]

const outcomes = [
  'Data sources connected cleanly',
  'Team workflows made usable',
  'Automation designed around real operations',
]

export default function GroundFloor() {
  return (
    <section className="section ground-floor">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">What We Build</span>
          <h2 className="section-title">
            Systems first.<br />
            <span className="gf-headline-muted">Then the intelligence layer.</span>
          </h2>
          <p className="section-sub">
            We shaped this section around capabilities instead of vanity metrics:
            one core foundation, then the layers that make it useful in the real world.
          </p>
        </motion.div>

        <motion.div
          className="gf-editorial"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-6%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.article
            className="gf-feature-card"
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
          >
            <div className="gf-feature-photo-wrap">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=85&auto=format&fit=crop"
                alt="Team designing connected software systems"
                className="gf-feature-photo"
                loading="lazy"
                decoding="async"
              />
              <div className="gf-feature-photo-overlay" />
              <div className="gf-feature-badge">
                <span className="gf-feature-badge-num">01</span>
                Foundation layer
              </div>
            </div>

            <div className="gf-feature-body">
              <div className="gf-feature-number">01</div>
              <h3 className="gf-feature-title">Technology consultancy for software that has to work in production.</h3>
              <p className="gf-feature-desc">
                We start by fixing the core operating layer: architecture, integrations,
                data movement, workflow design, and the interfaces people actually use.
              </p>

              <div className="gf-feature-points">
                {outcomes.map((point) => (
                  <div key={point} className="gf-feature-point">
                    <span className="gf-feature-point-dot" />
                    {point}
                  </div>
                ))}
              </div>

              <a href="/solutions" className="gf-feature-link">
                Explore solutions <ArrowRight size={16} />
              </a>
            </div>
          </motion.article>

          <div className="gf-side-stack">
            {capabilityCards.map((card, index) => (
              <motion.article
                key={card.title}
                className="gf-side-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.12 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
              >
                <div className="gf-side-top">
                  <span className="gf-side-number">{card.number}</span>
                  <span className="gf-side-icon" style={{ color: card.accent, background: `${card.accent}10` }}>
                    <card.Icon size={24} />
                  </span>
                </div>
                <h3 className="gf-side-title">{card.title}</h3>
                <p className="gf-side-desc">{card.desc}</p>
              </motion.article>
            ))}

            <motion.article
              className="gf-wide-card"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            >
              <div className="gf-wide-header">
                <span className="gf-side-number">04</span>
                <h3 className="gf-wide-title">Delivery systems, not isolated features.</h3>
              </div>

              <p className="gf-wide-desc">
                The work usually spans product surfaces, integration layers, and delivery infrastructure.
                That is where software starts to feel coherent.
              </p>

              <div className="gf-wide-modules">
                {deliveryModules.map((module) => (
                  <div key={module.label} className="gf-wide-module">
                    <span className="gf-wide-module-icon" style={{ color: module.accent, background: `${module.accent}10` }}>
                      <module.Icon size={18} />
                    </span>
                    <span>{module.label}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
