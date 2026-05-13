import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useDetachedProgress } from '../hooks/useDetachedProgress'

const cases = [
  {
    industry: 'Healthcare',
    title: 'Patient operations, automated',
    desc: 'From intake to discharge, automate insurance verification, patient onboarding, and care coordination workflows.',
    bullets: ['Insurance pre-auth in seconds', 'Automated appointment reminders', 'EHR data sync across systems'],
    accent: '#059669',
    bg: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=640&q=85&auto=format&fit=crop',
  },
  {
    industry: 'Finance',
    title: 'Compliance on autopilot',
    desc: 'Real-time transaction monitoring, automated compliance reporting, and fraud detection workflows that never sleep.',
    bullets: ['SOC 2 audit trail automation', 'Real-time risk scoring', 'Regulatory report generation'],
    accent: '#2563eb',
    bg: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=640&q=85&auto=format&fit=crop',
  },
  {
    industry: 'E-commerce',
    title: 'Orders flow, inventory syncs',
    desc: 'Connect your storefront, warehouse, and fulfillment into one seamless automated pipeline that handles millions of orders.',
    bullets: ['Multi-warehouse sync', 'Returns processing automation', 'Customer lifecycle flows'],
    accent: '#ea580c',
    bg: 'linear-gradient(135deg, #fff7ed 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=640&q=85&auto=format&fit=crop',
  },
  {
    industry: 'SaaS & Tech',
    title: 'Developer workflows unlocked',
    desc: 'CI/CD triggers, incident response automation, customer provisioning, and feature flag management — all connected.',
    bullets: ['GitHub → deploy → notify', 'On-call escalation flows', 'Usage-based billing triggers'],
    accent: '#7c3aed',
    bg: 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=640&q=85&auto=format&fit=crop',
  },
  {
    industry: 'Cybersecurity',
    title: 'SOC team multiplied by 10',
    desc: 'Correlate threat signals, auto-triage incidents, and execute response playbooks — faster than any human team alone.',
    bullets: ['SIEM alert triage automation', 'Automated containment actions', 'Post-incident report generation'],
    accent: '#0891b2',
    bg: 'linear-gradient(135deg, #ecfeff 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=640&q=85&auto=format&fit=crop',
  },
  {
    industry: 'HR & Operations',
    title: 'People processes that scale',
    desc: 'Onboarding, offboarding, payroll sync, benefits enrollment — your HR stack connected and automated end to end.',
    bullets: ['Day-1 access provisioning', 'Payroll system sync', 'Benefits enrollment flows'],
    accent: '#db2777',
    bg: 'linear-gradient(135deg, #fdf2f8 0%, #ffffff 100%)',
    photo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=640&q=85&auto=format&fit=crop',
  },
]

export default function UseCases() {
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] })
  const progress = useDetachedProgress(scrollYProgress)
  const x = useTransform(progress, [0, 1], ['2%', '-72%'])

  return (
    <div ref={outerRef} style={{ height: '350vh', position: 'relative' }}>
      <div className="usecases-sticky">
        <div className="container">
          <motion.div
            className="usecases-header"
            initial={{ opacity: 0, scale: 0.92, y: 40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <span className="section-tag">Use Cases</span>
            <h2 className="section-title">Built for every industry</h2>
            <p className="section-sub">Scroll to explore →</p>
          </motion.div>
        </div>

        <div className="usecases-track-wrap">
          <motion.div className="usecases-track" style={{ x }}>
            {cases.map((c, i) => (
              <motion.div
                key={i}
                className="usecase-card"
                style={{ background: c.bg }}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <div className="usecase-photo-wrap">
                  <img src={c.photo} alt={c.industry} className="usecase-photo" />
                  <div className="usecase-photo-overlay" style={{ background: `linear-gradient(180deg, transparent 40%, ${c.bg.match(/#[a-f0-9]{6}/i)?.[0] ?? '#fff'} 100%)` }} />
                </div>
                <div className="usecase-top">
                  <span className="usecase-industry" style={{ color: c.accent, borderColor: c.accent + '44', background: c.accent + '18' }}>
                    {c.industry}
                  </span>
                </div>
                <h3 className="usecase-title">{c.title}</h3>
                <p className="usecase-desc">{c.desc}</p>
                <ul className="usecase-bullets">
                  {c.bullets.map((b) => (
                    <li key={b} style={{ color: c.accent + 'cc' }}>
                      <span style={{ color: c.accent }}>→</span> {b}
                    </li>
                  ))}
                </ul>
                <div className="usecase-glow" style={{ background: c.accent + '22', boxShadow: `0 0 60px ${c.accent}22` }} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
