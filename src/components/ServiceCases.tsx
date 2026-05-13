import { motion } from 'framer-motion'

const cases = [
  {
    type: 'OPS · CASE',
    title: 'Internal ops platform replacing a stack of spreadsheets',
    desc: 'One system that owns the workflow instead of five spreadsheets nobody trusts.',
  },
  {
    type: 'OPS · CASE',
    title: 'Document intake and routing for a regulated workflow',
    desc: 'Structured intake, classification, and human-review routing — with a full audit trail.',
  },
  {
    type: 'OPS · CASE',
    title: 'Custom admin tooling on top of an existing SaaS',
    desc: 'When the off-the-shelf product is 80% right, we build the 20% that makes it actually fit.',
  },
  {
    type: 'OPS · CASE',
    title: 'Migration off a brittle legacy system',
    desc: 'Peel the old system apart carefully, rebuild on solid foundations, switch over without downtime.',
  },
]

export default function ServiceCases() {
  return (
    <section className="section service-cases-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">What We Take On</span>
          <h2 className="section-title">Shapes we recognise.</h2>
          <p className="section-sub">
            Every engagement is different, but the problems tend to rhyme.
            Here are the four buckets most projects land in.
          </p>
        </motion.div>

        <div className="sc-grid">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              className="sc-card"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-4%' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="sc-type">{c.type}</div>
              <h4 className="sc-title">{c.title}</h4>
              <p className="sc-desc">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
