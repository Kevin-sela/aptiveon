import { motion } from 'framer-motion'
import CTA from '../components/CTA'

const PROJECT_TYPES = [
  {
    type: 'ASSISTANT',
    title: 'A digital assistant for a real role',
    desc: 'Pick a role, sit with someone in it for a day, build the assistant they actually need. Cite everything.',
    example: 'e.g. SOP assistant for ops · drafting tool for a writer · triage for a support queue',
    accent: '#1d4ed8',
  },
  {
    type: 'RAG',
    title: 'A retrieval pipeline + eval harness',
    desc: 'Build a grounded Q&A system over a real corpus, evaluation harness included. Accuracy is measurable.',
    example: 'e.g. policy Q&A · technical-document search with citations',
    accent: '#7c3aed',
  },
  {
    type: 'WORKFLOW',
    title: 'An automation with human review',
    desc: 'Make a workflow automation. Do the dirty 80%, route the hard 20% to a human. Audit every run.',
    example: 'e.g. invoice extraction · doc routing · case-system reconciliation',
    accent: '#059669',
  },
  {
    type: 'APPLIED SYSTEMS',
    title: 'An internal tool that replaces an email',
    desc: "Find a spreadsheet that ought to be a system. Build the system. No dashboards — something that's used.",
    example: 'e.g. headcount tracker · asset tracker · on-call schedule with escalation',
    accent: '#ea580c',
  },
]

const ELIGIBILITY = [
  { label: 'Year',       value: '1st & 2nd year undergrad' },
  { label: 'Time',       value: '12–16 weeks · full or part time' },
  { label: 'Format',     value: 'Project-based, mentored' },
  { label: 'Output',     value: 'Shipped system + write-up' },
  { label: 'LLM-paired', value: 'Yes' },
  { label: 'Apply by',   value: '2026.05.30' },
]

export default function InternshipPage() {
  return (
    <main style={{ paddingTop: 100 }}>

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="asp-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">Applied Systems Program</span>
            <h1 className="asp-title">
              Build something<br />
              that actually<br />
              <span className="asp-title-accent">runs.</span>
            </h1>
            <p className="asp-desc">
              Aptiveon's internship program puts you on real systems used by enterprise
              clients. Ship to production in week one. Work alongside senior engineers
              on workflows that people depend on Monday morning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Header photo ─────────────────────────────── */}
      <section className="asp-photo-section">
        <div className="asp-photo-wrap">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=85&auto=format&fit=crop"
            alt="Team collaborating"
            className="asp-header-photo"
          />
          <div className="asp-photo-overlay" />
          <div className="asp-photo-caption">
            <span>Cohort 01 — Singapore, 2025</span>
          </div>
        </div>
      </section>

      {/* ── Project types ────────────────────────────── */}
      <section className="section proj-types-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">Project types</span>
            <h2 className="section-title">Every intern project lands in<br />one of these four buckets.</h2>
            <p className="section-sub">
              The exact problem changes by cohort and partner — these are the shapes.
            </p>
          </motion.div>

          <div className="proj-grid">
            {PROJECT_TYPES.map((p, i) => (
              <motion.div
                key={p.type}
                className="proj-card"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{ borderTopColor: p.accent }}
              >
                <span className="proj-type-label" style={{ color: p.accent }}>
                  TYPE · {p.type}
                </span>
                <h3 className="proj-card-title">{p.title}</h3>
                <p className="proj-card-desc">{p.desc}</p>
                <p className="proj-card-example">{p.example}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Eligibility & Apply ──────────────────────── */}
      <section className="section eligibility-section">
        <div className="container">
          <div className="eligibility-layout">
            {/* Left */}
            <motion.div
              className="eligibility-left"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-tag">Eligibility & apply</span>
              <h2 className="eligibility-title">Show us what<br />you've built.</h2>
              <p className="eligibility-desc">
                A half-finished side project, a GitHub repo, a writeup of something that didn't
                work — any of those beats a polished resume. We want evidence that you make
                things, not evidence that you study things.
              </p>
              <p className="eligibility-note">
                Send a short note: what you've built, what you'd want to build with us, and one
                technical thing you've recently changed your mind about.
              </p>
              <a href="mailto:intern@aptiveon.com" className="btn-primary asp-apply-btn">
                Apply for cohort 02 →
              </a>
            </motion.div>

            {/* Right — eligibility facts */}
            <motion.div
              className="eligibility-right"
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="eligibility-facts">
                {ELIGIBILITY.map(e => (
                  <div key={e.label} className="eligibility-row">
                    <span className="elig-label">{e.label}</span>
                    <span className="elig-value">{e.value}</span>
                  </div>
                ))}
              </div>

              <div className="asp-cohort-photo-grid">
                {['women/44','men/19','women/25','men/22','men/7','women/9'].map((p, i) => (
                  <motion.div
                    key={p}
                    className="asp-cohort-avatar"
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
                  >
                    <img src={`https://randomuser.me/api/portraits/${p}.jpg`} alt="cohort member" />
                  </motion.div>
                ))}
              </div>
              <p className="asp-cohort-label">Cohort 01 — 6 engineers shipped to production</p>
            </motion.div>
          </div>
        </div>
      </section>

      <CTA />
    </main>
  )
}
