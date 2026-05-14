import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const BAR_COLORS = [
  'linear-gradient(180deg, #93c5fd 0%, #3b82f6 100%)',
  'linear-gradient(180deg, #60a5fa 0%, #1d4ed8 100%)',
  'linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 100%)',
  'linear-gradient(180deg, #34d399 0%, #059669 100%)',
  'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
  'linear-gradient(180deg, #93c5fd 0%, #60a5fa 100%)',
  'linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)',
]

function randomBars() {
  return Array.from({ length: 7 }, () => Math.floor(Math.random() * 55 + 25))
}

function WordAnim({ text, delay = 0, color, gradient }: {
  text: string; delay?: number; color?: string; gradient?: string
}) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'inline-block',
            marginRight: '0.22em',
            color,
            ...(gradient ? {
              background: gradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            } : {}),
          }}
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}

/* ── Antigravity 3-D Sphere Field ── */
const SPHERE_PALETTES: [number, number, number][] = [
  [14,  165, 233],  // sky blue
  [56,  189, 248],  // light sky
  [79,  70,  229],  // indigo
  [6,   182, 212],  // cyan
  [20,  184, 166],  // teal
  [99,  102, 241],  // violet-blue
  [2,   132, 199],  // deep sky
  [16,  185, 129],  // emerald
]

type DepthLayer = 0 | 1 | 2   // 0 = far, 1 = mid, 2 = near

interface Sphere {
  x: number; y: number
  vx: number; vy: number
  radius: number
  rgb: [number, number, number]
  opacity: number
  layer: DepthLayer
}

const LAYER_CFG = [
  /* far  */ { count: 18, sizeMin: 5,  sizeMax: 12, speedMin: 0.18, speedMax: 0.40, opMin: 0.07, opMax: 0.14 },
  /* mid  */ { count: 22, sizeMin: 12, sizeMax: 24, speedMin: 0.38, speedMax: 0.72, opMin: 0.13, opMax: 0.21 },
  /* near */ { count: 10, sizeMin: 24, sizeMax: 44, speedMin: 0.65, speedMax: 1.20, opMin: 0.18, opMax: 0.28 },
]

function makeSphere(w: number, h: number, layer: DepthLayer, fromBottom = false): Sphere {
  const cfg = LAYER_CFG[layer]
  return {
    x: Math.random() * w,
    y: fromBottom ? h + cfg.sizeMax + Math.random() * 80 : Math.random() * h,
    vx: (Math.random() - 0.5) * 0.5,
    vy: -(cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin)),
    radius: cfg.sizeMin + Math.random() * (cfg.sizeMax - cfg.sizeMin),
    rgb: SPHERE_PALETTES[Math.floor(Math.random() * SPHERE_PALETTES.length)],
    opacity: cfg.opMin + Math.random() * (cfg.opMax - cfg.opMin),
    layer,
  }
}

function drawSphere(ctx: CanvasRenderingContext2D, s: Sphere) {
  const { x, y, radius: r, rgb: [rv, gv, bv], opacity } = s

  /* Shadow */
  ctx.shadowColor = `rgba(${rv},${gv},${bv},0.18)`
  ctx.shadowBlur = r * 0.9
  ctx.shadowOffsetX = r * 0.05
  ctx.shadowOffsetY = r * 0.12

  /* Main sphere – radial gradient for 3-D depth */
  const body = ctx.createRadialGradient(
    x - r * 0.32, y - r * 0.32, r * 0.06,
    x, y, r
  )
  body.addColorStop(0,   `rgba(${rv},${gv},${bv},${opacity})`)
  body.addColorStop(0.55, `rgba(${rv},${gv},${bv},${opacity * 0.75})`)
  body.addColorStop(1,   `rgba(${rv},${gv},${bv},${opacity * 0.12})`)

  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = body
  ctx.fill()

  /* Specular highlight */
  ctx.shadowBlur = 0
  const spec = ctx.createRadialGradient(
    x - r * 0.38, y - r * 0.38, 0,
    x - r * 0.28, y - r * 0.28, r * 0.48
  )
  spec.addColorStop(0, `rgba(255,255,255,${0.55 - opacity * 0.5})`)
  spec.addColorStop(1, 'rgba(255,255,255,0)')

  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = spec
  ctx.fill()

  ctx.shadowBlur = 0
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 0
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -999, y: -999 })
  const [chartBars, setChartBars] = useState([35, 55, 42, 70, 60, 85, 65])
  const [execCount, setExecCount] = useState(87041)

  /* ── Canvas loop ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    /* Build sphere pool across all depth layers */
    const spheres: Sphere[] = LAYER_CFG.flatMap((_, i) =>
      Array.from({ length: LAYER_CFG[i].count }, () => makeSphere(w, h, i as DepthLayer))
    )

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    const onMouseMove = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }
    const onMouseLeave = () => { mouseRef.current = { x: -999, y: -999 } }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    let raf = 0
    let animating = false
    const startLoop = () => { if (!animating) { animating = true; raf = requestAnimationFrame(draw) } }
    const stopLoop = () => { animating = false; cancelAnimationFrame(raf) }

    document.addEventListener('visibilitychange', () => { if (!document.hidden) { stopLoop(); startLoop() } })
    const observer = new IntersectionObserver(([e]) => e.isIntersecting ? startLoop() : stopLoop(), { threshold: 0 })
    observer.observe(canvas)

    const draw = () => {
      if (!animating) return
      ctx.clearRect(0, 0, w, h)

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      /* Draw far → near so near spheres render on top */
      for (let layer = 0 as DepthLayer; layer <= 2; layer++) {
        for (const s of spheres) {
          if (s.layer !== layer) continue

          /* Mouse repulsion — strength scales with depth layer */
          if (mx > 0) {
            const dx = s.x - mx
            const dy = s.y - my
            const dist = Math.sqrt(dx * dx + dy * dy)
            const influenceR = 120 + s.layer * 40
            if (dist < influenceR && dist > 0) {
              const strength = 0.02 + s.layer * 0.025
              const f = ((influenceR - dist) / influenceR) * strength
              s.vx += (dx / dist) * f * 1.6
              s.vy += (dy / dist) * f * 1.6
            }
          }

          /* Damping + restore upward float */
          s.vx *= 0.974
          if (s.vy > -LAYER_CFG[s.layer].speedMin * 0.5) s.vy -= 0.014
          s.vy *= 0.997

          s.x += s.vx
          s.y += s.vy

          /* Horizontal wrap */
          const pad = s.radius * 2
          if (s.x < -pad) s.x = w + s.radius
          if (s.x > w + pad) s.x = -s.radius

          /* Respawn at bottom when exiting top */
          if (s.y < -s.radius * 4) {
            Object.assign(s, makeSphere(w, h, s.layer, true))
          }

          drawSphere(ctx, s)
        }
      }

      raf = requestAnimationFrame(draw)
    }

    startLoop()
    return () => {
      stopLoop()
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  /* ── Live chart interval ── */
  useEffect(() => {
    const id = setInterval(() => {
      setChartBars(randomBars())
      setExecCount(c => c + Math.floor(Math.random() * 12 + 4))
    }, 2200)
    return () => clearInterval(id)
  }, [])

  const formatK = (n: number) => (n / 1000).toFixed(1) + 'K'

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-inner">
        {/* ── Left ── */}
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
              <WordAnim text="actually run." delay={0.36} gradient="linear-gradient(90deg, #0ea5e9 0%, #38bdf8 100%)" />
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
            <a href="#cta" className="btn-primary hero-btn-primary">
              Talk to sales <ArrowRight size={15} />
            </a>
            <a href="#showcase" className="btn-ghost">
              <Play size={14} fill="currentColor" /> See it in action
            </a>
          </motion.div>
        </div>

        {/* ── Right — performance card ── */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 48, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero-card">
            <div className="hero-card-top-bar" />

            <div className="hero-card-header">
              <span className="hero-card-title">Workflow Performance</span>
              <span className="hero-efficiency-chip">
                <span className="hero-efficiency-arrow">↑</span>
                20.2% this month
              </span>
            </div>

            <div className="hero-chart">
              {chartBars.map((h, i) => (
                <motion.div
                  key={i}
                  className="chart-bar"
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  style={{ background: BAR_COLORS[i] }}
                />
              ))}
            </div>

            <div className="hero-stat-row">
              <div className="hero-stat">
                <AnimatePresence mode="wait">
                  <motion.div key={execCount} className="hero-stat-value"
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.2 }}
                    style={{ color: '#1d4ed8' }}
                  >
                    {formatK(execCount)}
                  </motion.div>
                </AnimatePresence>
                <div className="hero-stat-label">runs / min</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value" style={{ color: '#0ea5e9' }}>2.3s</div>
                <div className="hero-stat-label">avg process</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value" style={{ color: '#10b981' }}>99.6%</div>
                <div className="hero-stat-label">success rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll">
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="1" y="1" width="12" height="20" rx="6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
          <rect x="5.5" y="4" width="3" height="5" rx="1.5" fill="currentColor" fillOpacity="0.5" />
        </svg>
        Scroll to explore
      </div>
    </section>
  )
}
