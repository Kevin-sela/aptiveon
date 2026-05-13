import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { useDetachedProgress } from '../hooks/useDetachedProgress'

const moments = [
  {
    value: '99.9%',  label: 'Platform uptime across all enterprise deployments', sub: 'Guaranteed SLA',
    detail: 'Multi-region failover · Zero maintenance windows · 24/7 monitoring',
    accent: '#60a5fa',
    photo: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1600&q=85&auto=format&fit=crop',
  },
  {
    value: '86K+',   label: 'Teams running workflows on Aptiveon every day', sub: 'Active users',
    detail: 'Across 40+ countries · Capital markets · Healthcare · Public sector',
    accent: '#a78bfa',
    photo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=85&auto=format&fit=crop',
  },
  {
    value: '< 2ms',  label: 'Median workflow execution latency at scale', sub: 'Real-time speed',
    detail: 'p99 under 8ms · Measured across 87K+ daily events · No cold starts',
    accent: '#34d399',
    photo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=85&auto=format&fit=crop',
  },
  {
    value: '86%',    label: 'Analyst-hours saved on the workflow that runs most', sub: 'Measured outcome',
    detail: 'Across 9 enterprise customers · First measured 90 days post-deploy',
    accent: '#fb923c',
    photo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=85&auto=format&fit=crop',
  },
]

interface MomentProps {
  moment: typeof moments[0] & { detail?: string }
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

function Moment({ moment, index, total, scrollYProgress }: MomentProps) {
  const progress = useDetachedProgress(scrollYProgress)
  const start = index / total
  const end   = (index + 1) / total
  const mid   = start + (end - start) * 0.5

  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.02), start + 0.1, end - 0.1, Math.min(1, end + 0.02)],
    [0, 1, 1, 0]
  )
  const scale = useTransform(
    progress,
    [Math.max(0, start - 0.02), start + 0.12],
    [0.78, 1]
  )
  const y = useTransform(
    progress,
    [Math.max(0, start - 0.02), start + 0.1],
    [60, 0]
  )
  const valueScale = useTransform(progress, [start, mid, end], [0.7, 1, 0.7])
  const photoScale = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.15],
    [1.12, 1]
  )

  return (
    <motion.div
      className="impact-moment"
      style={{ opacity }}
    >
      {/* Background photo */}
      <div className="impact-photo-wrap">
        <motion.img
          src={moment.photo}
          alt={moment.sub}
          className="impact-photo"
          loading="lazy"
          decoding="async"
          style={{ scale: photoScale }}
        />
        <div className="impact-photo-overlay" style={{ background: `linear-gradient(180deg, rgba(4,8,20,0.88) 0%, rgba(4,8,20,0.75) 45%, rgba(4,8,20,0.90) 100%)` }} />
      </div>

      <div
        className="impact-bg-glow"
        style={{ background: `radial-gradient(ellipse at 50% 60%, ${moment.accent}22 0%, transparent 65%)` }}
      />
      <motion.div className="impact-inner" style={{ scale, y }}>
        <motion.p className="impact-sub" style={{ color: moment.accent }}>{moment.sub}</motion.p>
        <motion.span
          className="impact-value"
          style={{ scale: valueScale, color: moment.accent }}
        >
          {moment.value}
        </motion.span>
        <motion.p className="impact-label">{moment.label}</motion.p>
        {moment.detail && (
          <motion.p className="impact-detail">{moment.detail}</motion.p>
        )}
      </motion.div>
    </motion.div>
  )
}

function ImpactDot({ scrollYProgress, index, total, accent }: { scrollYProgress: MotionValue<number>; index: number; total: number; accent: string }) {
  const progress = useDetachedProgress(scrollYProgress)
  const s = index / total
  const e = (index + 1) / total
  const dotOpacity = useTransform(
    progress,
    [Math.max(0, s - 0.02), Math.min(1, s + 0.05), Math.max(0, e - 0.05), Math.min(1, e)],
    [0.2, 1, 1, 0.2]
  )
  return <motion.div className="impact-dot" style={{ opacity: dotOpacity, background: accent }} />
}

function ProgressBar({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const progress = useDetachedProgress(scrollYProgress)
  const scaleX = useTransform(progress, [0, 1], [0, 1])
  return (
    <motion.div
      style={{ scaleX, transformOrigin: 'left', background: 'var(--blue)', height: 2, position: 'absolute', bottom: 0, left: 0, right: 0 }}
    />
  )
}

export default function Impact() {
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ['start start', 'end end'] })
  return (
    <div ref={outerRef} style={{ height: `${moments.length * 100}vh`, position: 'relative' }}>
      <div className="impact-sticky">
        <ProgressBar scrollYProgress={scrollYProgress} />
        {moments.map((m, i) => (
          <Moment
            key={i}
            moment={m}
            index={i}
            total={moments.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
        <div className="impact-index">
          {moments.map((m, i) => (
            <ImpactDot key={i} scrollYProgress={scrollYProgress} index={i} total={moments.length} accent={m.accent} />
          ))}
        </div>
      </div>
    </div>
  )
}
