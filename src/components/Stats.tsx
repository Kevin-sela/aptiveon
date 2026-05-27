import { motion } from 'framer-motion'

const CARDS = [
  {
    value: '01',
    eyebrow: 'Connect',
    copy: 'Pull documents, APIs, approvals, and team actions into one operating flow.',
  },
  {
    value: '02',
    eyebrow: 'Automate',
    copy: 'Let the repeatable work run itself, and send the messy edge cases to humans.',
  },
  {
    value: '03',
    eyebrow: 'Adapt',
    copy: 'Shape the system around your real workflow instead of forcing your team into a template.',
  },
]

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-inner">
        {CARDS.map((card, index) => (
          <motion.article
            key={card.value}
            className="stat-item"
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="stat-body">
              <div className="stat-eyebrow">{card.eyebrow}</div>
              <div className="stat-value">{card.value}</div>
              <p className="stat-copy">{card.copy}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
