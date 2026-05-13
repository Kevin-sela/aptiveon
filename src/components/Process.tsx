import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    number: '01',
    title: 'Connect',
    desc: 'Link your existing tools, databases, and data sources in minutes with 200+ native integrations.',
    photo: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=640&q=85&auto=format&fit=crop',
    accent: '#1d4ed8',
  },
  {
    number: '02',
    title: 'Design',
    desc: 'Build powerful workflows visually with our drag-and-drop editor — no code required.',
    photo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=640&q=85&auto=format&fit=crop',
    accent: '#7c3aed',
  },
  {
    number: '03',
    title: 'Automate',
    desc: 'Deploy your workflows and let the AI handle the heavy lifting across your entire operation.',
    photo: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=640&q=85&auto=format&fit=crop',
    accent: '#0ea5e9',
  },
  {
    number: '04',
    title: 'Monitor',
    desc: 'Track performance, catch anomalies, and optimize in real-time with live dashboards.',
    photo: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=640&q=85&auto=format&fit=crop',
    accent: '#10b981',
  },
]

export default function Process() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section process-section" style={{ background: 'linear-gradient(180deg, transparent, rgba(114,9,183,0.04), transparent)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag">How It Works</span>
          <h2 className="section-title">Up and running<br />in four steps</h2>
          <p className="section-sub">
            From signup to your first automated workflow in under 30 minutes.
          </p>
        </motion.div>

        <div className="process-steps-new" ref={ref}>
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              className="process-step-card"
              initial={{ opacity: 0, y: 50, filter: 'blur(8px)' }}
              animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
            >
              <div className="psc-photo-wrap">
                <img src={step.photo} alt={step.title} className="psc-photo" />
                <div className="psc-photo-overlay" style={{ background: `linear-gradient(0deg, #fff 0%, transparent 55%)` }} />
                <div className="psc-number" style={{ color: step.accent, borderColor: step.accent + '44', background: step.accent + '0f' }}>
                  {step.number}
                </div>
              </div>
              <div className="psc-body">
                <h3 className="psc-title" style={{ color: step.accent }}>{step.title}</h3>
                <p className="psc-desc">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <motion.div
                  className="psc-connector"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.12 + 0.5 }}
                  style={{ background: `linear-gradient(90deg, ${step.accent}, ${steps[i + 1].accent})` }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
