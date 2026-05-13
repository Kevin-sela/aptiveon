import { motion } from 'framer-motion'

const cases = [
  {
    label: 'HR / SOP Assistant',
    desc: 'Frontline staff search policies and procedures in plain language. Gets the right answer, not a document dump.',
  },
  {
    label: 'Workflow Drafting',
    desc: 'AI-assisted drafting grounded in past context — prior decisions, templates, and institutional knowledge.',
  },
  {
    label: 'Inbound Triage',
    desc: 'Categorise, prioritise, and route inbound requests before they hit a human queue.',
  },
  {
    label: 'Knowledge Q&A',
    desc: 'Internal Q&A over your own documents with citations, so answers can be trusted and audited.',
  },
]

const guardrails = ['Source-grounded only', 'Citation on every answer', 'Confidence thresholds', 'Audit log per query', 'Role-scoped access']

export default function AIAssistants() {
  return (
    <section className="section ai-assistants-section">
      <div className="container">
        <div className="ai-assistants-layout">

          <motion.div
            className="ai-assistants-left"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">AI Digital Assistants</span>
            <h2 className="section-title">Assistants for desks.<br />Not demos.</h2>
            <p className="section-sub">
              Custom assistants that help teams search, summarise, draft, and act on
              business knowledge — tied into the systems the role already uses.
            </p>
            <p className="ai-assistants-note">
              We don't sell "an AI". We deliver an assistant that does five concrete
              things well, with the guardrails your team needs to trust the output.
            </p>

            <div className="ai-guardrails">
              <p className="ai-guardrails-label">Built-in guardrails</p>
              <div className="ai-guardrails-chips">
                {guardrails.map(g => (
                  <span key={g} className="ai-guardrail-chip">{g}</span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="ai-assistants-right"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-8%' }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {cases.map((c, i) => (
              <motion.div
                key={c.label}
                className="ai-case-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.18 } }}
              >
                <div className="ai-case-tag">USE CASE</div>
                <h4 className="ai-case-title">{c.label}</h4>
                <p className="ai-case-desc">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
