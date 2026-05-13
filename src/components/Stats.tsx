import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const w = 88, h = 32
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w
    const y = h - ((v - min) / range) * (h - 4) - 2
    return `${x},${y}`
  }).join(' ')
  const fillPts = `0,${h} ${pts} ${w},${h}`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" className="sparkline-svg">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPts} fill={`url(#sg-${color.replace('#','')})`} />
      <polyline points={pts} stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AnimCounter({ to, decimals = 0, suffix = '', prefix = '' }: { to: number; decimals?: number; suffix?: string; prefix?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const count = useMotionValue(0)
  const display = useTransform(count, v => `${prefix}${v.toFixed(decimals)}${suffix}`)

  useEffect(() => {
    if (!inView) return
    const ctrl = animate(count, to, { duration: 2.2, ease: 'easeOut' })
    return ctrl.stop
  }, [inView, count, to])

  return <motion.span ref={ref}>{display}</motion.span>
}

function genSpark(base: number, len = 16) {
  return Array.from({ length: len }, (_, i) => base * (0.85 + 0.3 * Math.sin(i * 0.9 + Math.random())))
}

const METRICS = [
  {
    value: 87.4, suffix: 'K', label: 'Events / day',
    sub: '↑ 12% this week', color: '#3b82f6',
    spark: genSpark(87),
  },
  {
    value: 7348, suffix: '', label: 'Workflows automated',
    sub: '↑ 480 this week', color: '#8b5cf6',
    spark: genSpark(7300),
  },
  {
    value: 99.9, suffix: '%', decimals: 1, label: 'Platform uptime',
    sub: 'Enterprise SLA', color: '#10b981',
    spark: genSpark(99.9),
  },
  {
    value: 1.9, suffix: 'ms', decimals: 1, label: 'Median latency',
    sub: 'p99 < 8ms', color: '#f59e0b',
    spark: genSpark(2),
  },
]

export default function PlatformPulse() {
  const [sparks, setSparks] = useState(METRICS.map(m => m.spark))

  useEffect(() => {
    const id = setInterval(() => {
      setSparks(prev => prev.map((s, mi) => {
        const base = METRICS[mi].value
        const next = [...s.slice(1), base * (0.85 + 0.3 * Math.random())]
        return next
      }))
    }, 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="pulse-section">
      <div className="container">
        <motion.div
          className="pulse-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="pulse-live-dot" />
          <span className="pulse-live-label">Platform Pulse — live</span>
        </motion.div>

        <div className="pulse-grid">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              className="pulse-card"
              initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.22 } }}
              style={{ '--pulse-color': m.color } as React.CSSProperties}
            >
              <div className="pulse-top-bar" style={{ background: m.color }} />
              <div className="pulse-value" style={{ color: m.color }}>
                <AnimCounter to={m.value} decimals={m.decimals ?? 0} suffix={m.suffix} />
              </div>
              <div className="pulse-label">{m.label}</div>
              <div className="pulse-sub">{m.sub}</div>
              <div className="pulse-spark">
                <Sparkline values={sparks[i]} color={m.color} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
