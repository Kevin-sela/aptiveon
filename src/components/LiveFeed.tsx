import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Mail, Link2, RefreshCw, Shield, BarChart2, User, CreditCard, GitBranch, Package, Lock, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const templates: { Icon: LucideIcon; text: string; time: string; tag: string; color: string }[] = [
  { Icon: Zap, text: 'Customer onboarding routes each request into the right internal path.', time: 'just now', tag: 'Workflow', color: '#34d399' },
  { Icon: Mail, text: 'Outbound campaigns pull approved copy and push it into the delivery system.', time: 'moments ago', tag: 'Automation', color: '#60a5fa' },
  { Icon: Link2, text: 'Webhook triggers kick off downstream actions across your stack without manual chasing.', time: 'recent', tag: 'Integration', color: '#60a5fa' },
  { Icon: RefreshCw, text: 'CRM and back-office records stay aligned as teams work across tools.', time: 'updated', tag: 'Sync', color: '#fb923c' },
  { Icon: Shield, text: 'Security workflows escalate the cases that need humans and close the obvious ones.', time: 'active', tag: 'Security', color: '#06b6d4' },
  { Icon: BarChart2, text: 'Reporting pipelines turn raw activity into views that teams can actually act on.', time: 'live', tag: 'Reporting', color: '#60a5fa' },
  { Icon: User, text: 'Provisioning flows handle repetitive setup steps across internal systems.', time: 'queued', tag: 'People Ops', color: '#f472b6' },
  { Icon: CreditCard, text: 'Payment and contract events can push the next operational step automatically.', time: 'ready', tag: 'Finance', color: '#34d399' },
  { Icon: GitBranch, text: 'Release workflows connect product changes to the environments that need them.', time: 'current', tag: 'Delivery', color: '#60a5fa' },
  { Icon: Package, text: 'Inventory and operational updates move cleanly between the systems that own them.', time: 'tracked', tag: 'Operations', color: '#fb923c' },
  { Icon: Lock, text: 'Access reviews and approvals can be made part of the operating flow instead of side work.', time: 'reviewing', tag: 'Compliance', color: '#06b6d4' },
  { Icon: FileText, text: 'Signed agreements can trigger the admin work that usually starts afterward.', time: 'complete', tag: 'Contracts', color: '#34d399' },
]

const SYSTEM_STATES = [
  { label: 'Operating mode', getValue: () => 'Production-minded' },
  { label: 'Delivery style', getValue: () => 'Integrated' },
  { label: 'Primary focus', getValue: () => 'Automation' },
  { label: 'Human role', getValue: () => 'Escalate edge cases' },
]

let idCounter = 0
function makeEvent() {
  const t = templates[Math.floor(Math.random() * templates.length)]
  return { ...t, id: ++idCounter, ms: Date.now() }
}

const INIT = Array.from({ length: 6 }, makeEvent)

function MiniSparkbar({ values }: { values: number[] }) {
  const max = Math.max(...values, 1)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 20 }}>
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: `${(v / max) * 100}%`,
            background: i === values.length - 1 ? '#34d399' : 'rgba(52,211,153,0.35)',
            borderRadius: 2,
            transition: 'height 0.4s ease',
          }}
        />
      ))}
    </div>
  )
}

export default function LiveFeed() {
  const [events, setEvents] = useState(INIT)
  const [throughputBars, setThroughputBars] = useState<number[]>(
    Array.from({ length: 20 }, () => Math.random() * 60 + 40)
  )
  const tickRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current++
      setEvents(prev => [makeEvent(), ...prev].slice(0, 8))
      setThroughputBars(prev => [...prev.slice(1), Math.random() * 60 + 40 + (tickRef.current % 5 === 0 ? 30 : 0)])
    }, 1800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="section livefeed-section">
      <div className="container">
        <div className="livefeed-layout">
          <motion.div
            className="livefeed-left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">How It Operates</span>
            <h2 className="section-title">What the system is<br />actually doing.</h2>
            <p className="section-sub">
              This keeps the motion and explanatory feel of a live system, without pretending
              we already have public metrics to prove it.
            </p>

            <div className="livefeed-counter">
              <motion.span
                key={events[0]?.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="counter-value"
              >
                Delivery view
              </motion.span>
              <span className="counter-label">example operating patterns across real teams</span>
            </div>

            <div className="lf-throughput-chart">
              <div className="lf-chart-label">System rhythm</div>
              <MiniSparkbar values={throughputBars} />
            </div>

            <div className="lf-sys-stats">
              {SYSTEM_STATES.map((s) => (
                <div key={s.label} className="lf-stat">
                  <div className="lf-stat-value">{s.getValue()}</div>
                  <div className="lf-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="livefeed-panel"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="livefeed-header">
              <div className="livefeed-title">
                <span className="live-dot" />
                Example execution log
              </div>
              <span className="livefeed-fps">illustrative flow</span>
            </div>

            <div className="livefeed-list">
              <AnimatePresence initial={false}>
                {events.map((e) => (
                  <motion.div
                    key={e.id}
                    className="feed-item"
                    initial={{ opacity: 0, y: -24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    layout
                  >
                    <span className="feed-icon"><e.Icon size={13} /></span>
                    <span className="feed-text">{e.text}</span>
                    <span className="feed-tag" style={{ color: e.color, background: e.color + '18', borderColor: e.color + '33' }}>
                      {e.tag}
                    </span>
                    <span className="feed-time">{e.time}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lf-panel-footer">
              <span className="lf-footer-dot" style={{ background: '#34d399' }} />
              Designed for live operations, with humans handling the exceptions
              <a href="/products" className="lf-footer-link">View dashboard -&gt;</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
