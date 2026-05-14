import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { useDetachedProgress } from '../hooks/useDetachedProgress'
import { Zap, Search, BarChart2, User, Link2, Check } from 'lucide-react'

function WorkflowScreenshot() {
  return (
    <div className="sc-mockup">
      <div className="mockup-chrome">
        <div className="chrome-dots"><span style={{ background: '#ff5f57' }} /><span style={{ background: '#febc2e' }} /><span style={{ background: '#28c840' }} /></div>
        <div className="chrome-url">app.aptiveon.com / workflows / customer-onboarding</div>
      </div>
      <div className="sc-mockup-body">
        <div className="sc-toolbar">
          <div className="sc-tb-meta">
            <span className="sc-breadcrumb">Customer Onboarding</span>
            <span className="sc-live-pill">● Running</span>
          </div>
          <div className="sc-tb-actions">
            <span className="sc-tbtn">Edit</span>
            <span className="sc-tbtn sc-tbtn-blue">Deploy</span>
          </div>
        </div>
        <div className="sc-canvas">
          <div className="sc-flow-row">
            <div className="sc-node sc-n-blue"><Zap size={12} /><span>Webhook</span></div>
            <div className="sc-edge"><div className="sc-edge-pulse" /></div>
            <div className="sc-node sc-n-violet"><Search size={12} /><span>Validate</span></div>
            <div className="sc-edge"><div className="sc-edge-pulse" style={{ animationDelay: '0.4s' }} /></div>
            <div className="sc-node sc-n-cyan"><BarChart2 size={12} /><span>Enrich</span></div>
          </div>
          <div className="sc-vert" />
          <div className="sc-flow-row">
            <div className="sc-node sc-n-green"><User size={12} /><span>Provision</span></div>
            <div className="sc-edge"><div className="sc-edge-pulse" style={{ animationDelay: '0.8s' }} /></div>
            <div className="sc-node sc-n-violet"><Link2 size={12} /><span>Sync CRM</span></div>
            <div className="sc-edge"><div className="sc-edge-pulse" style={{ animationDelay: '1.2s' }} /></div>
            <div className="sc-node sc-n-green sc-n-done"><Check size={12} /><span>Done</span></div>
          </div>
        </div>
        <div className="sc-bottom-stats">
          <div className="sc-bs"><span className="sc-bs-val">14,293</span><span className="sc-bs-lbl">runs today</span></div>
          <div className="sc-bs"><span className="sc-bs-val sc-bs-green">99.8%</span><span className="sc-bs-lbl">success</span></div>
          <div className="sc-bs"><span className="sc-bs-val sc-bs-blue">1.2ms</span><span className="sc-bs-lbl">avg latency</span></div>
        </div>
      </div>
    </div>
  )
}

function KnowledgeScreenshot() {
  return (
    <div className="sc-mockup">
      <div className="mockup-chrome">
        <div className="chrome-dots"><span style={{ background: '#ff5f57' }} /><span style={{ background: '#febc2e' }} /><span style={{ background: '#28c840' }} /></div>
        <div className="chrome-url">app.aptiveon.com / assistant</div>
      </div>
      <div className="sc-mockup-body sc-chat-body">
        <div className="sc-chat-sidebar">
          <div className="sc-cs-label">KNOWLEDGE</div>
          {['Docs', 'API Ref', 'Guides', 'Runbooks', 'Policies'].map((item, i) => (
            <div key={item} className={`sc-cs-item${i === 0 ? ' sc-cs-active' : ''}`}>{item}</div>
          ))}
          <div className="sc-cs-divider" />
          <div className="sc-cs-label">RECENT</div>
          <div className="sc-cs-item sc-cs-sm">Auth setup</div>
          <div className="sc-cs-item sc-cs-sm">Rate limits</div>
          <div className="sc-cs-item sc-cs-sm">Webhooks guide</div>
        </div>
        <div className="sc-chat-main">
          <div className="sc-chat-msgs">
            <div className="sc-msg sc-msg-user">How do I set up webhook triggers?</div>
            <div className="sc-msg sc-msg-ai">
              Navigate to your workflow, select <strong>Trigger → Webhook</strong>. You'll get a unique URL. Supports JSON, form data, and multipart.
              <div className="sc-source">📄 Source: Webhooks Guide v2.3</div>
            </div>
            <div className="sc-msg sc-msg-user">Can it handle nested JSON?</div>
            <div className="sc-msg sc-msg-ai">
              Yes — up to 10 levels deep. Use dot notation like <code>payload.user.email</code> to access nested fields.
              <div className="sc-source">📄 Source: Data Handling Docs</div>
            </div>
          </div>
          <div className="sc-chat-input-row">
            <div className="sc-chat-input">Ask anything about Aptiveon...</div>
            <div className="sc-chat-send">↑</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SOCScreenshot() {
  const alerts = [
    { sev: 'CRITICAL', label: 'Brute force detected — admin panel', time: '0:32', color: '#ef4444' },
    { sev: 'HIGH',     label: 'Unusual API access pattern · 47.21.x.x', time: '2:10', color: '#f97316' },
    { sev: 'MED',      label: 'Failed auth × 12 — staging environment', time: '5:44', color: '#eab308' },
    { sev: 'INFO',     label: 'New service account provisioned', time: '9:01', color: '#6b7280' },
  ]
  return (
    <div className="sc-mockup">
      <div className="mockup-chrome">
        <div className="chrome-dots"><span style={{ background: '#ff5f57' }} /><span style={{ background: '#febc2e' }} /><span style={{ background: '#28c840' }} /></div>
        <div className="chrome-url">app.aptiveon.com / soc / incidents</div>
      </div>
      <div className="sc-mockup-body">
        <div className="sc-soc-header">
          <div className="sc-soc-metrics">
            <div className="sc-soc-m"><span className="sc-soc-mv" style={{ color: '#ef4444' }}>2</span><span>Critical</span></div>
            <div className="sc-soc-m"><span className="sc-soc-mv" style={{ color: '#f97316' }}>7</span><span>High</span></div>
            <div className="sc-soc-m"><span className="sc-soc-mv" style={{ color: '#34d399' }}>94%</span><span>Auto-resolved</span></div>
          </div>
          <div className="sc-soc-chart">
            {[30, 55, 45, 70, 40, 85, 60, 90, 50, 75, 45, 80].map((h, i) => (
              <div key={i} className="sc-soc-bar" style={{ height: `${h}%`, background: i > 9 ? '#ef4444' : 'rgba(59,130,246,0.5)', animationDelay: `${i * 0.08}s` }} />
            ))}
          </div>
        </div>
        <div className="sc-soc-list">
          {alerts.map((a, i) => (
            <div key={i} className="sc-alert-row">
              <span className="sc-sev-badge" style={{ color: a.color, borderColor: a.color + '44', background: a.color + '18' }}>{a.sev}</span>
              <span className="sc-alert-label">{a.label}</span>
              <span className="sc-alert-time">{a.time}m ago</span>
              <span className="sc-alert-action">Triage →</span>
            </div>
          ))}
        </div>
        <div className="sc-soc-footer">
          <span className="sc-live-pill">● Auto-triaging</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-3)' }}>847 events processed this hour</span>
        </div>
      </div>
    </div>
  )
}

const TEAM_MEMBERS = [
  { portrait: 'women/44', name: 'Elara Kim',     role: 'Platform Lead',       tag: 'Platform' },
  { portrait: 'men/7',    name: 'James Okafor',  role: 'VP Infrastructure',   tag: 'Infra' },
  { portrait: 'women/68', name: 'Sarah Chen',    role: 'Head of Engineering', tag: 'Core' },
  { portrait: 'men/22',   name: 'Ryan Torres',   role: 'ML Infra Engineer',   tag: 'AI/ML' },
  { portrait: 'women/25', name: 'Aisha Torres',  role: 'Software Engineer',   tag: 'Platform' },
  { portrait: 'men/32',   name: 'Marcus Webb',   role: 'CTO',                 tag: 'Leadership' },
]

function TeamScreenshot() {
  return (
    <div className="sc-mockup sc-team-mockup">
      <div className="sc-team-photo-grid">
        {TEAM_MEMBERS.map((m) => (
          <div key={m.portrait} className="sc-team-photo-card">
            <img src={`https://randomuser.me/api/portraits/${m.portrait}.jpg`} alt={m.name} />
            <div className="sc-team-photo-info">
              <span className="sc-tp-name">{m.name}</span>
              <span className="sc-tp-role">{m.role}</span>
              <span className="sc-tp-tag">{m.tag}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="sc-team-bottom-stats">
        <div className="sc-team-stat"><span className="sc-ts-n">200+</span><span>engineers worldwide</span></div>
        <div className="sc-team-stat"><span className="sc-ts-n" style={{ color: '#10b981' }}>Day 1</span><span>production access</span></div>
        <div className="sc-team-stat"><span className="sc-ts-n" style={{ color: '#a78bfa' }}>Remote</span><span>first culture</span></div>
      </div>
    </div>
  )
}

const slides = [
  {
    number: '01', label: 'Workflow Engine',
    title: 'Automate everything\nyour team touches.',
    desc: 'Connect your tools, teams, and processes into intelligent automated workflows that scale with your business.',
    features: ['Visual drag-and-drop builder', 'Trigger-based automation', 'Real-time execution logs', 'Unlimited integrations'],
    accent: '#3b82f6',
    Visual: WorkflowScreenshot,
  },
  {
    number: '02', label: 'AI Knowledge Assistant',
    title: 'Intelligence at your\nfingertips.',
    desc: 'Embed an AI assistant that learns from your docs, codebase, and team knowledge — and gives real answers instantly.',
    features: ['Natural language queries', 'Auto-ingests your docs', 'Context-aware responses', 'Slack & Teams integration'],
    accent: '#8b5cf6',
    Visual: KnowledgeScreenshot,
  },
  {
    number: '03', label: 'SOC Automation',
    title: 'Security operations,\non autopilot.',
    desc: 'Automate threat detection, incident response, and compliance reporting with AI-driven security workflows.',
    features: ['AI threat correlation', 'Automated playbooks', 'Compliance dashboards', '24/7 monitoring'],
    accent: '#06b6d4',
    Visual: SOCScreenshot,
  },
  {
    number: '04', label: 'Applied Systems Program',
    title: 'Join the team\nbuilding the future.',
    desc: "Aptiveon's internship program puts you on real systems used by enterprise clients worldwide. Ship on day one.",
    features: ['Paid positions available', 'Remote-first culture', 'Senior engineer mentorship', 'Production access week one'],
    accent: '#10b981',
    Visual: TeamScreenshot,
  },
]

interface SlideProps {
  slide: typeof slides[0]
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

function ShowcaseSlide({ slide, index, total, scrollYProgress }: SlideProps) {
  const progress = useDetachedProgress(scrollYProgress)
  const start = index / total
  const end = (index + 1) / total

  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.04), start + 0.1, Math.max(start + 0.1, end - 0.1), Math.min(1, end + 0.04)],
    [0, 1, 1, 0]
  )
  const textX = useTransform(
    progress,
    [Math.max(0, start - 0.06), start + 0.12, Math.max(start + 0.12, end - 0.08), Math.min(1, end + 0.04)],
    [-52, 0, 0, 20]
  )
  const textOpacity = useTransform(
    progress,
    [Math.max(0, start - 0.02), start + 0.1, Math.max(start + 0.1, end - 0.08), Math.min(1, end + 0.02)],
    [0, 1, 1, 0]
  )
  const visScale = useTransform(
    progress,
    [Math.max(0, start - 0.03), start + 0.12, Math.max(start + 0.12, end - 0.08), Math.min(1, end + 0.03)],
    [0.88, 1, 1, 0.94]
  )
  const visY = useTransform(
    progress,
    [Math.max(0, start - 0.03), start + 0.12],
    [40, 0]
  )

  return (
    <motion.div className="showcase-slide" style={{ opacity }}>
      <div className="showcase-bg" style={{
        background: `radial-gradient(ellipse at 65% 50%, ${slide.accent}18 0%, transparent 65%)`
      }} />

      <div className="showcase-content container">
        <motion.div className="showcase-text" style={{ x: textX, opacity: textOpacity }}>
          <p className="showcase-number">
            <span style={{ color: slide.accent }}>{slide.number}</span> / 04 &nbsp;—&nbsp; {slide.label}
          </p>

          <h2 className="showcase-title">
            {slide.title.split('\n').map((line, i) => (
              <span key={i} style={{ display: 'block' }}>{line}</span>
            ))}
          </h2>

          <p className="showcase-desc">{slide.desc}</p>

          <ul className="showcase-features">
            {slide.features.map((f) => (
              <li key={f}>
                <span className="check-icon" style={{ background: `${slide.accent}22`, borderColor: `${slide.accent}44`, color: slide.accent }}>✓</span>
                {f}
              </li>
            ))}
          </ul>

          <a
            href="#cta"
            className="btn-primary"
            style={{ marginTop: 32, background: slide.accent, display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}
          >
            Learn more →
          </a>
        </motion.div>

        <motion.div className="showcase-visual" style={{ scale: visScale, y: visY }}>
          <slide.Visual />
        </motion.div>
      </div>
    </motion.div>
  )
}

function ProgressDot({ index, total, scrollYProgress }: { index: number; total: number; scrollYProgress: MotionValue<number> }) {
  const progress = useDetachedProgress(scrollYProgress)
  const start = index / total
  const end = (index + 1) / total
  const bg = useTransform(
    progress,
    [Math.max(0, start - 0.01), start + 0.02, Math.max(start + 0.02, end - 0.02), end],
    ['rgba(255,255,255,0.12)', 'var(--blue-light)', 'var(--blue-light)', 'rgba(255,255,255,0.12)']
  )
  return <motion.div className="progress-dot" style={{ background: bg }} />
}

export default function StickyShowcase() {
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] })
  return (
    <div id="showcase" ref={outerRef} className="showcase-outer" style={{ height: `${slides.length * 100}vh` }}>
      <div className="showcase-sticky">
        {slides.map((slide, i) => (
          <ShowcaseSlide key={i} slide={slide} index={i} total={slides.length} scrollYProgress={scrollYProgress} />
        ))}
        <div className="showcase-progress">
          {slides.map((_, i) => (
            <ProgressDot key={i} index={i} total={slides.length} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  )
}
