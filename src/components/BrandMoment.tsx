import { motion } from 'framer-motion'
import Logo1 from './Logo1'

const PILLARS = [
  { value: '01', label: 'workflow systems' },
  { value: '02', label: 'AI integration' },
  { value: '03', label: 'internal tools' },
  { value: '04', label: 'delivery infrastructure' },
]

export default function BrandMoment() {
  return (
    <section className="brand-moment">
      <div
        className="brand-bg-photo"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=85&auto=format&fit=crop')`,
        }}
      />
      <div className="brand-bg-overlay" />
      <div className="brand-glow" />

      <motion.div
        className="brand-inner"
        initial={{ opacity: 0, scale: 0.9, y: 32 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="brand-mark">
          <div className="brand-pulse-ring brand-pulse-ring-1" />
          <div className="brand-pulse-ring brand-pulse-ring-2" />
          <div className="brand-pulse-ring brand-pulse-ring-3" />

          <motion.div
            className="brand-logo-full"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Logo1 height={220} textColor="#ffffff" dividerColor="rgba(255,255,255,0.25)" />
          </motion.div>
        </div>

        <p className="brand-tagline">Build systems that never stop.</p>

        <motion.div
          className="brand-stats-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {PILLARS.map((s, i) => (
            <motion.div
              key={s.label}
              className="brand-stat"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
            >
              <div className="brand-stat-value">{s.value}</div>
              <div className="brand-stat-label">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="brand-team-row">
          {['women/44', 'men/32', 'women/68', 'men/7', 'women/25', 'men/22', 'women/9'].map((p, i) => (
            <motion.div
              key={p}
              className="brand-team-avatar"
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.55 + i * 0.08, duration: 0.45, ease: 'easeOut' }}
              style={{ zIndex: 10 - i }}
            >
              <img src={`https://randomuser.me/api/portraits/${p}.jpg`} alt="team member" />
            </motion.div>
          ))}
          <motion.span
            className="brand-team-label"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.1, duration: 0.5 }}
          >
            Strategy, product, and engineering in one delivery loop
          </motion.span>
        </div>
      </motion.div>
    </section>
  )
}
