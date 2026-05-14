import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Mail, Link2, RefreshCw, Shield, BarChart2, User, CreditCard, GitBranch, Package, Lock, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const templates: { Icon: LucideIcon; text: string; time: string; tag: string; color: string }[] = [
  { Icon: Zap,       text: 'Workflow "Customer Onboarding" completed in 1.1ms',   time: '0ms ago',   tag: 'Success',    color: '#34d399' },
  { Icon: Mail,      text: '2,847 emails dispatched via Email Campaign workflow',  time: '1ms ago',   tag: 'Batch',      color: '#60a5fa' },
  { Icon: Link2,     text: 'Webhook received: GitHub PR #4821 merged → deploy',   time: '0ms ago',   tag: 'Trigger',    color: '#60a5fa' },
  { Icon: RefreshCw, text: 'Salesforce sync completed: 1,204 contact records',    time: '2ms ago',   tag: 'Sync',       color: '#fb923c' },
  { Icon: Shield,    text: 'SOC alert triaged and escalated to L2 response team', time: '0ms ago',   tag: 'Security',   color: '#06b6d4' },
  { Icon: BarChart2, text: 'Analytics pipeline processed 50,000 events',          time: '1ms ago',   tag: 'Pipeline',   color: '#60a5fa' },
  { Icon: User,      text: 'New user provisioned across 8 downstream systems',    time: '0ms ago',   tag: 'HR',         color: '#f472b6' },
  { Icon: CreditCard,text: 'Payment webhook → invoice generated + fulfillment',   time: '3ms ago',   tag: 'Finance',    color: '#34d399' },
  { Icon: GitBranch, text: 'Deploy triggered: prod-v2.8.1 rolled to 3 services',  time: '0ms ago',   tag: 'DevOps',     color: '#60a5fa' },
  { Icon: Package,   text: 'Inventory sync: 847 SKUs updated across 4 warehouses',time: '1ms ago',   tag: 'Ops',        color: '#fb923c' },
  { Icon: Lock,      text: 'Access review completed: 14 permissions auto-revoked',time: '0ms ago',   tag: 'Compliance', color: '#06b6d4' },
  { Icon: FileText,  text: 'Contract signed — CRM + billing systems updated',     time: '2ms ago',   tag: 'Sales',      color: '#34d399' },
]

const SYSTEM_STATS = [
  { label: 'Events / sec', getValue: (n: number) => (n / 3600 * 1.8).toFixed(1), suffix: '' },
  { label: 'Success rate',  getValue: () => '99.8', suffix: '%' },
  { label: 'Active flows',  getValue: (n: number) => Math.floor(n / 190).toLocaleString(), suffix: '' },
  { label: 'Avg latency',   getValue: () => '1.4', suffix: 'ms' },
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
  const [total, setTotal] = useState(14829)
  const [throughputBars, setThroughputBars] = useState<number[]>(
    Array.from({ length: 20 }, () => Math.random() * 60 + 40)
  )
  const tickRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current++
      setEvents(prev => [makeEvent(), ...prev].slice(0, 8))
      const add = Math.floor(Math.random() * 4 + 1)
      setTotal(n => n + add)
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
            <span className="section-tag">Live Activity</span>
            <h2 className="section-title">Running right<br />now, everywhere.</h2>
            <p className="section-sub">
              Thousands of workflows executing every second — across healthcare,
              finance, logistics, and security teams worldwide.
            </p>

            <div className="livefeed-counter">
              <motion.span
                key={total}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="counter-value"
              >
                {total.toLocaleString()}
              </motion.span>
              <span className="counter-label">workflows run today</span>
            </div>

            <div className="lf-throughput-chart">
              <div className="lf-chart-label">Throughput (last 36s)</div>
              <MiniSparkbar values={throughputBars} />
            </div>

            <div className="lf-sys-stats">
              {SYSTEM_STATS.map((s) => (
                <div key={s.label} className="lf-stat">
                  <div className="lf-stat-value">
                    {s.getValue(total)}{s.suffix}
                  </div>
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
                Live execution log
              </div>
              <span className="livefeed-fps">~1.8s refresh</span>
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
              All systems operational · 99.9% uptime
              <a href="/products" className="lf-footer-link">View dashboard →</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
