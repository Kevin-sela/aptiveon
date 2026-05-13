import { motion } from 'framer-motion'
import { ArrowRight, Shield, Zap, Users } from 'lucide-react'

const PROOF_STATS = [
  { icon: Users,  value: '86K+', label: 'Teams worldwide' },
  { icon: Zap,    value: '87.4K', label: 'Events per day' },
  { icon: Shield, value: 'SOC 2', label: 'Type II certified' },
]

const TRUST_BADGES = [
  'No credit card required',
  'Free plan available',
  'Cancel anytime',
  'SOC 2 compliant',
]

export default function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta-bg-grid" />

      <div className="container">
        <motion.div
          className="cta-inner"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="cta-glow" />
          <div className="cta-glow cta-glow-2" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="section-tag" style={{ marginBottom: 24 }}>
              Get Started
            </span>
          </motion.div>

          <motion.h2
            className="cta-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Build systems that<br /><span>actually run.</span>
          </motion.h2>

          <motion.p
            className="cta-sub"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            Join enterprise teams across capital markets, healthcare, and public
            infrastructure who trust Aptiveon with production-grade AI workflows.
          </motion.p>

          <motion.div
            className="cta-proof-strip"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {PROOF_STATS.map((s, i) => (
              <div key={i} className="cta-proof-item">
                <s.icon size={14} className="cta-proof-icon" />
                <span className="cta-proof-value">{s.value}</span>
                <span className="cta-proof-label">{s.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="cta-actions"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.38 }}
          >
            <a href="#" className="btn-primary cta-btn-primary">
              Start building free <ArrowRight size={16} />
            </a>
            <a href="/customers" className="btn-ghost">
              See customer stories
            </a>
          </motion.div>

          <motion.div
            className="cta-badges"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {TRUST_BADGES.map((b, i) => (
              <span key={i} className="cta-badge">
                <span className="cta-badge-dot" />
                {b}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
