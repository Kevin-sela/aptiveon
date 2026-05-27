import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useContactModal } from './ContactModal'

const phases = [
  {
    label: 'Design',
    desc: 'Work with a senior engineer to scope the problem, define the shape of the system, and agree on what done looks like.',
  },
  {
    label: 'Build',
    desc: 'Write real code against a real codebase. Not a toy dataset. Not a sandbox. Something a real user will actually touch.',
  },
  {
    label: 'Deploy',
    desc: 'Ship to production. Handle the edge cases. Write up what you learned. That\'s the deliverable.',
  },
]

export default function RealSystems() {
  const { setOpen } = useContactModal()

  return (
    <section className="section real-systems-section">
      <div className="container">
        <div className="rs-layout">

          <motion.div
            className="rs-left"
            initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">How It Works</span>
            <h2 className="section-title">
              Real systems,{' '}
              <span className="rs-not">not</span>{' '}
              tiny tasks.
            </h2>
            <p className="section-sub">
              One project, end to end. You scope it, build it, put it in front of a real user,
              and write up what you learned. No tickets. No busywork.
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 24 }}
              onClick={() => setOpen(true)}
            >
              Start a project <ArrowRight size={16} />
            </button>
          </motion.div>

          <motion.div
            className="rs-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {phases.map((ph, i) => (
              <motion.div
                key={ph.label}
                className="rs-phase"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className="rs-phase-num">{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <div className="rs-phase-label">{ph.label}</div>
                  <p className="rs-phase-desc">{ph.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
