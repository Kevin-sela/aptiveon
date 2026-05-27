import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { useContactModal } from './ContactModal'

/* ─────────────────────────────────────────────────────────────
   Particle system — pure Canvas 2D
   ───────────────────────────────────────────────────────────── */

interface Pt {
  x:  number; y:  number   // current
  hx: number; hy: number   // home (resting) position
  vx: number; vy: number   // velocity
  r:  number               // radius
  op: number               // opacity
  layer: 0 | 1 | 2         // depth (0=far, 2=near)
  ph: number               // random phase for drift
  rgb: readonly [number, number, number]
}

const LAYER_CFG = [
  /* far  */ { count: 55, rMin: 1.0, rMax: 2.5, opMin: 0.12, opMax: 0.27, rgb: [184, 212, 240] as const },
  /* mid  */ { count: 75, rMin: 2.5, rMax: 4.5, opMin: 0.22, opMax: 0.42, rgb: [ 92, 184, 240] as const },
  /* near */ { count: 35, rMin: 4.5, rMax: 7.5, opMin: 0.30, opMax: 0.58, rgb: [ 26, 155, 224] as const },
]

/* Secondary hue for subtle per-particle color drift (Antigravity-style) */
const LAYER_SHIFT: readonly [number, number, number][] = [
  [160, 190, 255],   // far  → soft violet-blue
  [ 80, 200, 255],   // mid  → bright cyan
  [ 60, 100, 255],   // near → electric indigo-blue
]

const LINE_DIST  = 125   // max px for connection lines
const REPEL_BASE = 105   // base repel radius
const REVEAL_R   = 200   // full-brightness radius around mouse
const FADE_R     = 380   // fade-to-zero radius around mouse

function makePt(w: number, h: number, layer: 0 | 1 | 2): Pt {
  const cfg = LAYER_CFG[layer]
  const hx  = Math.random() * w
  const hy  = Math.random() * h
  return {
    x: hx, y: hy, hx, hy, vx: 0, vy: 0,
    r:   cfg.rMin + Math.random() * (cfg.rMax  - cfg.rMin),
    op:  cfg.opMin + Math.random() * (cfg.opMax - cfg.opMin),
    layer, ph: Math.random() * Math.PI * 2,
    rgb: cfg.rgb,
  }
}

function initParticles(w: number, h: number): Pt[] {
  return LAYER_CFG.flatMap((cfg, i) =>
    Array.from({ length: cfg.count }, () => makePt(w, h, i as 0 | 1 | 2))
  )
}

/* ─────────────────────────────────────────────────────────────
   Word-by-word blur entrance
   ───────────────────────────────────────────────────────────── */
function WordAnim({ text, delay = 0, gradient }: {
  text: string; delay?: number; gradient?: string
}) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'inline-block', marginRight: '0.22em',
            ...(gradient ? {
              background: gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            } : {}),
          }}
        >
          {w}
        </motion.span>
      ))}
    </>
  )
}

/* ─────────────────────────────────────────────────────────────
   Animated workflow card (right column visual)
   ───────────────────────────────────────────────────────────── */
const WF_STEPS = [
  { emoji: '📥', label: 'Ingest',   event: '1,240 records ingested',    color: '#1A9BE0' },
  { emoji: '🔍', label: 'Validate', event: 'Schema validated (0 errors)', color: '#8b5cf6' },
  { emoji: '⚡', label: 'Process',  event: 'AI pipeline complete',       color: '#f59e0b' },
  { emoji: '🚀', label: 'Deploy',   event: 'Deployed to production',     color: '#10b981' },
]

const STEP_DURATION_MS = 2600

function HeroWorkflow() {
  const [step, setStep] = useState(0)
  const [log, setLog] = useState<string[]>([])

  useEffect(() => {
    const id = setInterval(() => {
      setStep(s => {
        setLog(prev => [`✓ ${WF_STEPS[s].event}`, ...prev].slice(0, 3))
        return (s + 1) % WF_STEPS.length
      })
    }, STEP_DURATION_MS)
    return () => clearInterval(id)
  }, [])

  const current = WF_STEPS[step]

  return (
    <motion.div
      className="hero-stat-card"
      initial={{ opacity: 0, x: 48, y: 16 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="hsc-bar" />

      {/* Header */}
      <div className="hsc-header">
        <span className="hsc-label">Workflow Engine</span>
        <span className="hsc-live"><span className="hsc-dot" />Running</span>
      </div>

      {/* Step nodes */}
      <div className="hwf-steps">
        {WF_STEPS.map((s, i) => (
          <div key={i} className="hwf-step-wrap">
            <div className={`hwf-node ${i === step ? 'hwf-active' : ''} ${i < step ? 'hwf-done' : ''}`}
              style={{ '--hwf-color': s.color } as CSSProperties}>
              <span className="hwf-emoji">{s.emoji}</span>
              <span className="hwf-node-label">{s.label}</span>
              {i === step && <span className="hwf-ring" />}
            </div>
            {i < WF_STEPS.length - 1 && (
              <div className={`hwf-edge ${i < step ? 'hwf-edge-done' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {/* Progress bar — key forces CSS animation restart each step */}
      <div className="hwf-progress-wrap">
        <div className="hwf-progress-label" style={{ color: current.color }}>
          {current.emoji} {current.event}
        </div>
        <div className="hwf-progress-track">
          <div
            key={step}
            className="hwf-progress-fill"
            style={{ '--hwf-bar-color': current.color, '--hwf-duration': `${STEP_DURATION_MS}ms` } as CSSProperties}
          />
        </div>
      </div>

      {/* Event log */}
      <div className="hwf-log">
        {log.map((line, i) => (
          <motion.div
            key={`${line}-${i}`}
            className="hwf-log-line"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1 - i * 0.3, x: 0 }}
            transition={{ duration: 0.25 }}
          >
            {line}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────────────────────
   Hero
   ───────────────────────────────────────────────────────────── */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef  = useRef({ x: -999, y: -999 })
  const { setOpen } = useContactModal()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx     = canvas.getContext('2d')!
    const section = canvas.parentElement as HTMLElement
    let w = canvas.width  = section?.offsetWidth  || window.innerWidth
    let h = canvas.height = section?.offsetHeight || window.innerHeight

    let pts    = initParticles(w, h)
    let alive  = true
    let raf    = 0
    let time   = 0

    /* Resize */
    const onResize = () => {
      w = canvas.width  = section?.offsetWidth  || window.innerWidth
      h = canvas.height = section?.offsetHeight || window.innerHeight
      pts = initParticles(w, h)
    }
    window.addEventListener('resize', onResize)

    /* Mouse */
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const onLeave = () => { mouseRef.current = { x: -999, y: -999 } }
    canvas.parentElement?.addEventListener('mousemove', onMove)
    canvas.parentElement?.addEventListener('mouseleave', onLeave)

    /* Visibility — pause off-screen */
    let paused = false
    const visObs = new IntersectionObserver(([e]) => { paused = !e.isIntersecting })
    visObs.observe(canvas)

    /* ── Main loop ─────────────────────────────────────────── */
    const tick = () => {
      if (!alive) return
      raf = requestAnimationFrame(tick)
      if (paused) return

      time++
      ctx.clearRect(0, 0, w, h)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      /* ── Physics update ──────────────────────────────────── */
      for (const p of pts) {
        /* Mouse repulsion */
        const dx  = p.x - mx
        const dy  = p.y - my
        const d   = Math.sqrt(dx * dx + dy * dy)
        const R   = REPEL_BASE + p.layer * 32
        if (d < R && d > 0) {
          const f = ((R - d) / R) * 2.8
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }

        /* Spring toward home */
        p.vx += (p.hx - p.x) * 0.009
        p.vy += (p.hy - p.y) * 0.009

        /* Organic drift via sine/cosine field */
        const t  = time * 0.00038
        const lm = (p.layer + 1) * 0.035
        p.vx += Math.sin(t + p.ph)         * lm
        p.vy += Math.cos(t + p.ph * 1.37)  * lm

        /* Damping */
        p.vx *= 0.925
        p.vy *= 0.925

        p.x += p.vx
        p.y += p.vy
      }

      const offscreen = mx < 0

      /* helper: opacity multiplier based on distance from mouse */
      const mAlpha = (dx: number, dy: number): number => {
        if (offscreen) return 0.10
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist <= REVEAL_R) return 1
        if (dist >= FADE_R)   return 0
        return 1 - (dist - REVEAL_R) / (FADE_R - REVEAL_R)
      }

      /* ── Draw connection lines (layer-matched only) ──────── */
      ctx.save()
      ctx.lineWidth = 0.55
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (pts[i].layer !== pts[j].layer) continue
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const d  = dx * dx + dy * dy
          if (d > LINE_DIST * LINE_DIST) continue
          const midX = (pts[i].x + pts[j].x) * 0.5
          const midY = (pts[i].y + pts[j].y) * 0.5
          const ma   = mAlpha(midX - mx, midY - my)
          if (ma <= 0) continue
          const alpha = (1 - Math.sqrt(d) / LINE_DIST) * 0.11 * ma
          const [r, g, b] = pts[i].rgb
          ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`
          ctx.beginPath()
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[j].x, pts[j].y)
          ctx.stroke()
        }
      }
      ctx.restore()

      /* ── Draw particles: far → near for correct depth ────── */
      for (let layer = 0; layer <= 2; layer++) {
        const glowBlur = [6, 10, 16][layer]

        ctx.save()

        for (const p of pts) {
          if (p.layer !== layer) continue
          const pa = mAlpha(p.x - mx, p.y - my)
          if (pa <= 0) continue

          /* Subtle hue drift: each particle slowly oscillates toward its shift colour */
          const mix = (Math.sin(time * 0.0005 + p.ph) + 1) * 0.5 * 0.38
          const [r0, g0, b0] = p.rgb
          const [r1, g1, b1] = LAYER_SHIFT[layer]
          const r = Math.round(r0 + (r1 - r0) * mix)
          const g = Math.round(g0 + (g1 - g0) * mix)
          const b = Math.round(b0 + (b1 - b0) * mix)

          /* Particles very close to cursor get a brighter punch */
          const distToCursor = mx < 0 ? Infinity : Math.sqrt((p.x-mx)**2 + (p.y-my)**2)
          const nearBoost = distToCursor < 80 ? 1 + (1 - distToCursor / 80) * 0.5 : 1

          ctx.shadowBlur  = glowBlur * pa * nearBoost
          ctx.shadowColor = `rgb(${r},${g},${b})`
          ctx.fillStyle   = `rgba(${r},${g},${b},${Math.min(1, p.op * pa * nearBoost)})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * nearBoost, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      }
    }

    tick()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      visObs.disconnect()
      window.removeEventListener('resize', onResize)
      canvas.parentElement?.removeEventListener('mousemove', onMove)
      canvas.parentElement?.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-inner">

        {/* ── Left: copy ──────────────────────────────────── */}
        <div>
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <span className="badge-pulse" />
            Now with AI-powered automation
          </motion.div>

          <h1 className="hero-title">
            <div className="hero-title-line">
              <WordAnim text="Build systems" delay={0.15} />
            </div>
            <div className="hero-title-line">
              <WordAnim text="that" delay={0.28} />
              {' '}
              <WordAnim
                text="actually run."
                delay={0.36}
                gradient="linear-gradient(90deg, #1A9BE0 0%, #5CB8F0 100%)"
              />
            </div>
          </h1>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            Aptiveon helps teams design, automate, and scale intelligent
            workflows that adapt, learn, and deliver real business impact.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.9 }}
          >
            <motion.button className="btn-primary hero-btn-dark" onClick={() => setOpen(true)} whileTap={{ scale: 0.97 }}>
              Contact Us <ArrowRight size={15} />
            </motion.button>
            <motion.a href="#showcase" className="btn-ghost" whileTap={{ scale: 0.97 }}>
              <Play size={14} fill="currentColor" /> See it in action
            </motion.a>
          </motion.div>
        </div>

        {/* ── Right: animated workflow ─────────────────────── */}
        <HeroWorkflow />

      </div>

      <div className="hero-scroll">
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="1" y="1" width="12" height="20" rx="6"
            stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
          <rect x="5.5" y="4" width="3" height="5" rx="1.5"
            fill="currentColor" fillOpacity="0.5" />
        </svg>
        Scroll to explore
      </div>
    </section>
  )
}
