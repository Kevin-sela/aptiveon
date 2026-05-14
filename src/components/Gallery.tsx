import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Globe, Database, FileUp, Clock, Radio, Mail, Link2, GitBranch, BarChart2, Shield, Bot } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const SOURCES: { Icon: LucideIcon; label: string; color: string }[] = [
  { Icon: Zap,       label: 'Webhooks',       color: '#3b82f6' },
  { Icon: Globe,     label: 'REST / GraphQL', color: '#2563eb' },
  { Icon: Database,  label: 'Databases',      color: '#0ea5e9' },
  { Icon: FileUp,    label: 'File Uploads',   color: '#10b981' },
  { Icon: Clock,     label: 'Scheduled Jobs', color: '#f59e0b' },
  { Icon: Radio,     label: 'IoT & Events',   color: '#ef4444' },
]

const OUTPUTS: { Icon: LucideIcon; label: string; color: string }[] = [
  { Icon: Mail,       label: 'Notifications', color: '#3b82f6' },
  { Icon: Link2,      label: 'CRM & Sales',   color: '#2563eb' },
  { Icon: GitBranch,  label: 'CI/CD Deploys', color: '#0ea5e9' },
  { Icon: BarChart2,  label: 'Reports & BI',  color: '#10b981' },
  { Icon: Shield,     label: 'Security SOC',  color: '#f59e0b' },
  { Icon: Bot,        label: 'AI Responses',  color: '#ef4444' },
]

const ENGINE_LAYERS = [
  { label: 'Event Router',   accent: '#3b82f6' },
  { label: 'AI / ML Core',   accent: '#2563eb' },
  { label: 'Rules Engine',   accent: '#0ea5e9' },
  { label: 'Transform Layer',accent: '#10b981' },
  { label: 'Queue & Retry',  accent: '#f59e0b' },
]

interface PacketState { id: number; sourceIdx: number; phase: 'in' | 'out'; startMs: number; duration: number }

let _pid = 0

export default function PlatformArchitecture() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, margin: '-15%' })
  const [packets, setPackets] = useState<PacketState[]>([])
  const [activeLayer, setActiveLayer] = useState(0)
  const [processed, setProcessed] = useState(14829)

  useEffect(() => {
    if (!inView) return
    const spawnInterval = setInterval(() => {
      const sourceIdx = Math.floor(Math.random() * SOURCES.length)
      const id = ++_pid
      const duration = 800 + Math.random() * 400
      setPackets(p => [...p.slice(-18), { id, sourceIdx, phase: 'in', startMs: Date.now(), duration }])
      setTimeout(() => {
        setPackets(p => p.map(pk => pk.id === id ? { ...pk, phase: 'out' } : pk))
        setTimeout(() => setPackets(p => p.filter(pk => pk.id !== id)), duration + 100)
      }, duration)
    }, 320)

    const layerInterval = setInterval(() => setActiveLayer(l => (l + 1) % ENGINE_LAYERS.length), 1200)
    const countInterval = setInterval(() => setProcessed(n => n + Math.floor(Math.random() * 8 + 3)), 900)

    return () => { clearInterval(spawnInterval); clearInterval(layerInterval); clearInterval(countInterval) }
  }, [inView])

  return (
    <section className="arch-section" ref={ref} id="platform">
      <div className="arch-noise" />

      <div className="container">
        <motion.div
          className="arch-header"
          initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-tag arch-tag">Architecture</span>
          <h2 className="arch-title">The engine behind it all</h2>
          <p className="arch-sub">
            Your data enters. Your outcomes leave. Everything in between is Aptiveon.
          </p>
        </motion.div>

        <motion.div
          className="arch-diagram"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8%' }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* ── Sources ── */}
          <div className="arch-col arch-col-sources">
            <div className="arch-col-label">Data Sources</div>
            {SOURCES.map((s, i) => (
              <motion.div
                key={s.label}
                className="arch-node arch-node-source"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.07 }}
                style={{ borderColor: s.color + '44', '--node-color': s.color } as React.CSSProperties}
              >
                <span className="arch-node-icon"><s.Icon size={14} /></span>
                <span className="arch-node-label">{s.label}</span>
                <span className="arch-node-dot" style={{ background: s.color }} />
              </motion.div>
            ))}
          </div>

          {/* ── Left connector ── */}
          <div className="arch-connector arch-connector-left">
            <div className="arch-wire" />
            {packets.filter(pk => pk.phase === 'in').map(pk => (
              <motion.div
                key={pk.id}
                className="arch-packet"
                style={{ background: SOURCES[pk.sourceIdx].color }}
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: pk.duration / 1000, ease: 'linear' }}
              />
            ))}
          </div>

          {/* ── Engine ── */}
          <div className="arch-engine">
            <div className="arch-engine-ring arch-ring-1" />
            <div className="arch-engine-ring arch-ring-2" />
            <div className="arch-engine-ring arch-ring-3" />
            <div className="arch-engine-core">
              <div className="arch-engine-logo"><Zap size={22} /></div>
              <div className="arch-engine-name">Aptiveon</div>
              <div className="arch-engine-name">Engine</div>
            </div>
            <div className="arch-engine-layers">
              {ENGINE_LAYERS.map((l, i) => (
                <motion.div
                  key={l.label}
                  className="arch-layer-pill"
                  animate={{
                    background: activeLayer === i ? l.accent + '28' : 'rgba(255,255,255,0.03)',
                    borderColor: activeLayer === i ? l.accent + '88' : 'rgba(255,255,255,0.08)',
                    color: activeLayer === i ? l.accent : 'rgba(255,255,255,0.35)',
                    scale: activeLayer === i ? 1.04 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {activeLayer === i && <span className="arch-layer-dot" style={{ background: l.accent }} />}
                  {l.label}
                </motion.div>
              ))}
            </div>
            <div className="arch-engine-counter">
              <motion.span key={processed} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                {processed.toLocaleString()}
              </motion.span>
              <span> events processed</span>
            </div>
          </div>

          {/* ── Right connector ── */}
          <div className="arch-connector arch-connector-right">
            <div className="arch-wire" />
            {packets.filter(pk => pk.phase === 'out').map(pk => (
              <motion.div
                key={pk.id}
                className="arch-packet"
                style={{ background: OUTPUTS[pk.sourceIdx % OUTPUTS.length].color }}
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: pk.duration / 1000, ease: 'linear' }}
              />
            ))}
          </div>

          {/* ── Outputs ── */}
          <div className="arch-col arch-col-outputs">
            <div className="arch-col-label">Outcomes</div>
            {OUTPUTS.map((o, i) => (
              <motion.div
                key={o.label}
                className="arch-node arch-node-output"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.07 }}
                style={{ borderColor: o.color + '44', '--node-color': o.color } as React.CSSProperties}
              >
                <span className="arch-node-dot" style={{ background: o.color }} />
                <span className="arch-node-label">{o.label}</span>
                <span className="arch-node-icon"><o.Icon size={14} /></span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom strip */}
        <motion.div
          className="arch-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {['Zero config required', 'Runs at enterprise scale', 'Full audit trail', '200+ native integrations', 'SOC 2 Type II'].map((item, i) => (
            <div key={i} className="arch-badge">
              <span className="arch-badge-dot" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
