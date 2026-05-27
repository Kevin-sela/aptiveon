import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const metrics = [
  { value: 'Reliable', label: 'Operational foundations', accent: '#1d4ed8' },
  { value: 'Secure', label: 'Access and audit controls', accent: '#1A9BE0' },
  { value: 'Flexible', label: 'Integration-ready delivery', accent: '#10b981' },
  { value: 'Scalable', label: 'Designed for growth', accent: '#7c3aed' },
]

const checks = [
  'SOC 2 Type II certified',
  'End-to-end encryption at rest & in transit',
  'Role-based access control + full audit trail',
  'Multi-region redundancy with auto-failover',
  'Zero-downtime deployments on every push',
]

export default function InProduction() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <section className="in-production" ref={ref}>
      <div className="ip-grid" />
      <div className="ip-glow" />
      <div className="ip-glow ip-glow-2" />

      <div className="container">
        <div className="ip-split">
          <motion.div
            className="ip-content"
            initial={{ opacity: 0, x: -40, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="ip-eyebrow">Built for the real world</p>

            <h2 className="ip-title">
              Production-ready.<br />
              <span className="ip-accent">Not just demos.</span>
            </h2>

            <p className="ip-sub">
              Anyone can ship a proof of concept. Aptiveon builds systems that hold up
              under real load, real edge cases, and real deadlines.
            </p>

            <ul className="ip-checks">
              {checks.map((c, i) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.2 + i * 0.07 }}
                >
                  <CheckCircle2 size={16} />
                  {c}
                </motion.li>
              ))}
            </ul>

            <motion.div
              className="ip-metrics"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  className="ip-metric"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.08 }}
                >
                  <div className="ip-metric-value" style={{ color: m.accent }}>{m.value}</div>
                  <div className="ip-metric-label">{m.label}</div>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              href="#cta"
              className="btn-primary"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              whileHover={{ scale: 1.04 }}
            >
              Talk to sales <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          <motion.div
            className="ip-photo-wrap"
            initial={{ opacity: 0, x: 48, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=1200&q=85&auto=format&fit=crop"
              alt="Modern data centre infrastructure"
              className="ip-photo"
              style={{ y: imgY }}
            />
            <div className="ip-photo-overlay" />

            <motion.div
              className="ip-status-badge"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="ip-status-dot" />
              All systems operational
            </motion.div>

            <motion.div
              className="ip-uptime-card"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            >
              <div className="ip-uptime-label">Delivery profile</div>
              <div className="ip-uptime-bar">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className="ip-uptime-seg"
                    style={{ opacity: i > 24 ? 0.45 : 1 }}
                  />
                ))}
              </div>
              <div className="ip-uptime-pct">Ready for real environments</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
