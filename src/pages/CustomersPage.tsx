import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CTA from '../components/CTA'

const CUSTOMERS = [
  {
    id: 'northarc',
    name: 'NorthArc Capital',
    tag: 'capital markets',
    location: 'Singapore / Zurich / Tokyo',
    sector: 'Capital markets – structured products',
    size: '340 employees · 3 offices',
    engagement: 'Workflow Engine + AWE',
    stack: 'AWE · multi-tenant',
    region: 'SG · CH · JP',
    liveSince: '2024.09',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=640&q=85&auto=format&fit=crop',
    problem: {
      title: 'Three analysts. Five disclosures.',
      body: "NorthArc's compliance team was handling regulatory disclosures across three jurisdictions simultaneously. Three analysts cross-referencing an internal library that lived in email threads and shared drives. Every disclosure cycle was a race against the opening bell.",
    },
    approach: {
      title: 'A reviewer queue, with citations.',
      body: "We built a workflow on AWE that ingests new prospectus corpus and surfaces flagged clauses to a human reviewer with full source citations — paragraph, page, and document. Analysts review, not research.",
    },
    outcome: {
      title: 'Disclosures cleared before markets open.',
      body: 'The review cycle dropped from 3 days to 4 hours. Zero missed clauses in the 14 months since deployment. The team grew from 3 analysts to 5 — without adding a compliance manager.',
    },
    quote: "It doesn't replace the analyst. It makes the analyst ten times faster. That's the entire pitch.",
    quoteName: 'David Lim',
    quoteTitle: 'Head of Compliance, NorthArc Capital',
    metrics: [
      { value: '−91%', label: 'review cycle time', sub: 'from 72h to 4h' },
      { value: '0', label: 'missed clauses', sub: '14 months in production' },
      { value: '3×', label: 'analyst throughput', sub: 'same headcount' },
    ],
  },
  {
    id: 'brackmoor',
    name: 'Brackmoor Health',
    tag: 'healthcare',
    location: 'United Kingdom',
    sector: 'Hospital network – 7 sites',
    size: '4,200 clinical staff',
    engagement: 'AI Knowledge Assistant',
    stack: 'Knowledge Assistant · on-prem',
    region: 'UK',
    liveSince: '2024.11',
    photo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=640&q=85&auto=format&fit=crop',
    problem: {
      title: 'SOPs that nobody could find at 2am.',
      body: 'Brackmoor Health had 1,400 standard operating procedures across their hospital network portal — nobody loved it. When a registrar needed the right SOP at 2am, the answer was "ask the senior on call." Compliance hated it. Clinicians hated it. The senior on call hated it most.',
    },
    approach: {
      title: 'A grounded assistant, on the ward tablet.',
      body: 'We deployed the Knowledge Assistant across the SOP corpus and made it explicit: "see the senior on call" no longer counts as an answer. The assistant cites the SOP and section number. The whole thing runs on-premises — no patient data ever leaves the network.',
    },
    outcome: {
      title: 'The right paragraph, in seconds.',
      body: "Registrars ask. The assistant answers with the exact SOP section, version-stamped, in under 2 seconds. The 'call the senior' rate dropped 71% in the first quarter. Seniors report getting unblocked from operational queries.",
    },
    quote: "The junior doctors don't call me at 2am anymore. Not because they stopped having questions — because they get answers.",
    quoteName: 'Dr. Amara Osei',
    quoteTitle: 'Clinical Lead, Brackmoor Health',
    metrics: [
      { value: '−71%', label: '"call senior" escalations', sub: 'first 90 days' },
      { value: '<2s', label: 'SOP retrieval time', sub: 'with source citation' },
      { value: '1,400+', label: 'SOPs indexed', sub: 'across 7 sites' },
    ],
  },
  {
    id: 'meridian',
    name: 'Meridian/H',
    tag: 'public infra',
    location: 'Netherlands',
    sector: 'Public infrastructure – water',
    size: '280 staff · regional authority',
    engagement: 'Workflow Engine',
    stack: 'Workflow Engine · cloud',
    region: 'NL',
    liveSince: '2025.02',
    photo: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=640&q=85&auto=format&fit=crop',
    problem: {
      title: 'Permit applications that took six weeks.',
      body: "Meridian/H processes ~6,000 industrial discharge permit applications per year. Each one cross-references regulatory limits, historical readings from monitoring stations, and case-law precedents. The median permit sat in the queue for six weeks. The backlog was political.",
    },
    approach: {
      title: 'Automate the easy 80%, route the hard 20%.',
      body: 'We built a workflow that triages incoming applications: clear approvals get a draft response and citations within an hour, complex ones get routed to the senior reviewer queue with a pre-assembled brief. Every routing decision is auditable; reviewers can override.',
    },
    outcome: {
      title: 'From six weeks to nine days.',
      body: 'Median permit time fell from 42 days to 9. Three reviewers retained on the harder cases — but they spend their time reviewing, not searching. No permits have been successfully challenged in court since deployment.',
    },
    quote: "We didn't automate away the judgment. We automated away the six weeks before the judgment.",
    quoteName: 'Femke van der Berg',
    quoteTitle: 'Director of Permitting, Meridian/H',
    metrics: [
      { value: '−79%', label: 'median permit time', sub: 'from 42 days to 9' },
      { value: '6,000+', label: 'applications/year', sub: 'fully automated triage' },
      { value: '0', label: 'court challenges', sub: 'since deployment' },
    ],
  },
  {
    id: 'halden',
    name: 'Halden & Lo',
    tag: 'law',
    location: 'Singapore / Hong Kong',
    sector: 'Law – corporate / arbitration',
    size: '180 lawyers · 2 offices',
    engagement: 'RAG Knowledge Systems',
    stack: 'AWE · in-firm tenant',
    region: 'SG · HK',
    liveSince: '2025.10',
    photo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=640&q=85&auto=format&fit=crop',
    problem: {
      title: 'Knowledge that lived in the senior partners.',
      body: "Halden & Lo's institutional memory — the precedents, the negotiating positions, the way a particular judge tended to rule — sat in the heads of seven senior partners. Associates couldn't access it. Clients paid for it via partner hours. The firm was the bottleneck on its own knowledge.",
    },
    approach: {
      title: 'A grounded research surface.',
      body: 'We built a retrieval system over 18 years of firm work-product — pleadings, advice memos, winloss notes — with strict client-matter scoping and citation. Associates can ask for "how did we frame this in 2019" and get back the matter, the section, and the partner who drafted it.',
    },
    outcome: {
      title: 'Associates ship draft memos faster.',
      body: 'First-draft memo time dropped 64%. Associates surface precedents partners forgot they had. The partners stopped being the bottleneck. The firm indexed 18 years of work-product — 100% in-tenant, no model training on client data.',
    },
    quote: "It surfaces the 2019 memo I forgot I'd written. Three lines of citation. That's the entire game.",
    quoteName: 'Tessa Halden',
    quoteTitle: 'Senior Partner, Halden & Lo',
    metrics: [
      { value: '−64%', label: 'research → first-draft memo time', sub: '' },
      { value: '18y', label: 'years of firm work-product indexed', sub: '' },
      { value: '100%', label: 'in-tenant · no model training on data', sub: '' },
    ],
  },
]

const BAND_STATS = [
  { value: '9', sup: '+', label: 'enterprise customers', sub: '4 regulated sectors' },
  { value: '4.2', sup: 'M', label: 'documents indexed', sub: 'across customer tenants' },
  { value: '99.4', sup: '%', label: 'median cited-answer accuracy', sub: 'last 90 days' },
  { value: '86', sup: '%', label: 'analyst-hours saved', sub: 'on the workflow that runs most' },
]

export default function CustomersPage() {
  const [active, setActive] = useState(0)

  const customer = CUSTOMERS[active]

  return (
    <main style={{ paddingTop: 100 }}>

      {/* ── Hero ────────────────────────────────── */}
      <section className="pnp-hero">
        <div className="container">
          <div className="pnp-breadcrumb">aptiveon / <span>customers</span></div>
          <h1 className="pnp-title">
            Production,{' '}
            <span className="pnp-not">not</span>
            <br />pilot.
          </h1>
          <p className="pnp-desc">
            Four customers across capital markets, healthcare, public<br />
            infrastructure, and law. Each is running an Aptiveon system in<br />
            production — with auditors who've already looked at it, and<br />
            operators who depend on it on Tuesday morning.
          </p>
          <div className="pnp-live-bar">
            <div className="pnp-live-item">
              <span className="pnp-live-label">CUSTOMERS</span>
              <span className="pnp-live-value">9 in production · 4 sectors</span>
            </div>
            <div className="pnp-live-divider" />
            <div className="pnp-live-item">
              <span className="pnp-live-label">RUNS · LAST 24h</span>
              <span className="pnp-live-value pnp-live-accent">54,812</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Customer tabs ───────────────────────── */}
      <section className="cs-tabs-section">
        <div className="container">
          <div className="cs-tabs">
            {CUSTOMERS.map((c, i) => (
              <button
                key={c.id}
                className={`cs-tab${active === i ? ' cs-tab-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="cs-tab-name">{c.name}</span>
                <span className="cs-tab-sub">{c.sector}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark stats band ─────────────────────── */}
      <section className="cs-dark-band">
        <div className="container">
          <div className="cs-band-grid">
            {BAND_STATS.map((s, i) => (
              <div key={i} className="cs-band-stat">
                <div className="cs-band-value">
                  {s.value}<span className="cs-band-sup">{s.sup}</span>
                </div>
                <div className="cs-band-label">{s.label}</div>
                {s.sub && <div className="cs-band-sub">{s.sub}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Case study ──────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.section
          key={active}
          className="cs-study"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="container">
            {/* Study header */}
            <div className="cs-study-header">
              <h2 className="cs-study-name">{customer.name}</h2>
              <span className="cs-study-tag">{customer.tag}</span>
            </div>
            <div className="cs-study-meta-bar">
              CASE STUDY · {customer.sector.toUpperCase()} · {customer.location.toUpperCase()}
            </div>

            {/* Two-column layout */}
            <div className="cs-study-layout">
              {/* Sidebar */}
              <div className="cs-sidebar">
                <div className="cs-photo-wrap">
                  <img src={customer.photo} alt={customer.name} className="cs-photo" />
                </div>
                <div className="cs-sidebar-facts">
                  {[
                    { label: 'Sector',      value: customer.sector },
                    { label: 'Size',        value: customer.size },
                    { label: 'Engagement',  value: customer.engagement },
                    { label: 'Stack',       value: customer.stack },
                    { label: 'Region',      value: customer.region },
                    { label: 'Live since',  value: customer.liveSince },
                  ].map(f => (
                    <div key={f.label} className="cs-fact-row">
                      <span className="cs-fact-label">{f.label}</span>
                      <span className="cs-fact-value">{f.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="cs-content">
                {[
                  { heading: 'PROBLEM',  data: customer.problem },
                  { heading: 'APPROACH', data: customer.approach },
                  { heading: 'OUTCOME',  data: customer.outcome },
                ].map(sec => (
                  <div key={sec.heading} className="cs-section">
                    <span className="cs-section-label">{sec.heading}</span>
                    <h3 className="cs-section-title">{sec.data.title}</h3>
                    <p className="cs-section-body">{sec.data.body}</p>
                  </div>
                ))}

                {/* Quote */}
                <blockquote className="cs-quote">
                  <p className="cs-quote-text">
                    "{customer.quote}"
                  </p>
                  <footer className="cs-quote-footer">
                    <strong>{customer.quoteName}</strong>
                    <span> · {customer.quoteTitle}</span>
                  </footer>
                </blockquote>

                {/* Metrics */}
                <div className="cs-metrics">
                  {customer.metrics.map((m, i) => (
                    <div key={i} className="cs-metric">
                      <div className="cs-metric-value">{m.value}</div>
                      <div className="cs-metric-label">{m.label}</div>
                      {m.sub && <div className="cs-metric-sub">{m.sub}</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      </AnimatePresence>

      <CTA />
    </main>
  )
}
