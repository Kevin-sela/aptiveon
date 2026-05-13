import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const pillars = [
  {
    tag: 'Workflow Systems',
    title: 'The connecting layer',
    desc: 'Practical systems that link data, workflows, users, and business operations into one coherent engine.',
    inputs:  ['Documents', 'Databases', 'APIs', 'Operator actions'],
    outputs: ['Automated pipelines', 'Audit trails', 'Live dashboards'],
    photo: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=640&q=85&auto=format&fit=crop',
    accent: '#1d4ed8',
    stat: '14,000+ workflows automated',
  },
  {
    tag: 'AI Integration',
    title: 'Intelligence that ships',
    desc: 'AI that runs on your real data and real processes — not sandboxes. Even AI work is 70% plumbing. We do both.',
    inputs:  ['Unstructured data', 'User queries', 'Business rules'],
    outputs: ['Classifications', 'Recommendations', 'Generated reports'],
    photo: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=640&q=85&auto=format&fit=crop',
    accent: '#7c3aed',
    stat: '99.4% cited-answer accuracy',
  },
  {
    tag: 'Internal Tools',
    title: 'Replace the spreadsheet',
    desc: 'Build the internal tool your team actually needs. Fast to ship, reliable in production, easy to maintain.',
    inputs:  ['Raw data', 'Team workflows', 'Legacy processes'],
    outputs: ['Custom dashboards', 'Approval flows', 'Reporting systems'],
    photo: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=640&q=85&auto=format&fit=crop',
    accent: '#059669',
    stat: '86% analyst-hours saved',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 48 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export default function GroundFloor() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-20, 20])

  return (
    <section className="section ground-floor" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">What We Build</span>
          <h2 className="section-title">
            The ground floor.<br />
            <span className="gf-headline-muted">Everything runs on it.</span>
          </h2>
          <p className="section-sub">
            Most engagements start here — practical software systems that connect
            data, workflows, and people. Even the best AI layer needs solid plumbing underneath.
          </p>
        </motion.div>

        <motion.div
          className="gf-pillars"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-6%' }}
        >
          {pillars.map((p) => (
            <motion.div
              key={p.tag}
              className="gf-card"
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.28, ease: 'easeOut' } }}
              style={{ borderTopColor: p.accent }}
            >
              {/* Photo */}
              <div className="gf-card-photo-wrap">
                <motion.img
                  src={p.photo}
                  alt={p.tag}
                  className="gf-card-photo"
                  loading="lazy"
                  decoding="async"
                  style={{ y }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="gf-card-photo-overlay" style={{ background: `linear-gradient(0deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 60%)` }} />
                <span className="gf-card-stat" style={{ color: p.accent, borderColor: p.accent + '44', background: p.accent + '0f' }}>
                  {p.stat}
                </span>
              </div>

              <div className="gf-card-body">
                <div className="gf-tag" style={{ color: p.accent }}>{p.tag}</div>
                <h3 className="gf-title">{p.title}</h3>
                <p className="gf-desc">{p.desc}</p>

                <div className="gf-divider" />

                <div className="gf-io">
                  <div className="gf-io-row">
                    <span className="gf-io-label">Inputs</span>
                    <div className="gf-chips">
                      {p.inputs.map(s => <span key={s} className="gf-chip">{s}</span>)}
                    </div>
                  </div>
                  <div className="gf-arrow">↓</div>
                  <div className="gf-io-row">
                    <span className="gf-io-label">Outputs</span>
                    <div className="gf-chips">
                      {p.outputs.map(s => <span key={s} className="gf-chip output" style={{ color: p.accent, background: p.accent + '0f', borderColor: p.accent + '33' }}>{s}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
