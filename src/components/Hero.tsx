import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const WF_NODES = [
  { label: 'Webhook',   icon: '⚡' },
  { label: 'Validate',  icon: '🔍' },
  { label: 'Route',     icon: '⬡' },
  { label: 'Transform', icon: '🔄' },
  { label: 'Notify',    icon: '📧' },
]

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

function WordAnim({ text, delay = 0, color }: { text: string; delay?: number; color?: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.55, delay: delay + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-block', marginRight: '0.22em', color }}
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [chartBars, setChartBars] = useState([35, 55, 42, 70, 60, 85, 65])
  const [activeNode, setActiveNode] = useState(2)
  const [execCount, setExecCount] = useState(87041)
  const [activeFlows, setActiveFlows] = useState(7697)

  /* ── Hexagonal Neural Field ─────────── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const R = 46
    const COL_STEP = R * 1.5
    const ROW_STEP = R * Math.sqrt(3)

    interface Cell { cx: number; cy: number; energy: number; hue: number; neighbors: number[] }
    let cells: Cell[] = []

    function buildGrid() {
      cells = []
      const cols = Math.ceil(w / COL_STEP) + 3
      const rows = Math.ceil(h / ROW_STEP) + 3
      for (let c = -1; c < cols; c++) {
        for (let r = -1; r < rows; r++) {
          cells.push({
            cx: c * COL_STEP,
            cy: r * ROW_STEP + (c % 2 !== 0 ? ROW_STEP / 2 : 0),
            energy: 0,
            hue: 210 + Math.random() * 55,
            neighbors: [],
          })
        }
      }
      const NDIST = R * 2.2
      for (let i = 0; i < cells.length; i++) {
        for (let j = i + 1; j < cells.length; j++) {
          const dx = cells[i].cx - cells[j].cx
          const dy = cells[i].cy - cells[j].cy
          if (dx * dx + dy * dy < NDIST * NDIST) {
            cells[i].neighbors.push(j)
            cells[j].neighbors.push(i)
          }
        }
      }
    }
    buildGrid()

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
      buildGrid()
    }
    window.addEventListener('resize', onResize)

    /* Moving energy hotspots */
    const hotspots = [
      { px: 0.0,  py: 0.0,  sx: 0.000085, sy: 0.000065, r: 270, i: 0.72 },
      { px: 1.4,  py: 2.1,  sx: 0.000065, sy: 0.000105, r: 210, i: 0.65 },
      { px: 3.0,  py: 1.5,  sx: 0.000120, sy: 0.000078, r: 230, i: 0.58 },
      { px: 0.7,  py: 3.3,  sx: 0.000058, sy: 0.000095, r: 190, i: 0.52 },
    ]

    /* Data-hop particles racing along hex edges */
    interface Hop {
      fromX: number; fromY: number
      toX: number; toY: number
      cellIdx: number
      progress: number; speed: number
      hue: number; alpha: number
      trail: { x: number; y: number }[]
    }
    const hops: Hop[] = Array.from({ length: 48 }, () => {
      const idx = Math.floor(Math.random() * cells.length)
      const cell = cells[idx]
      return {
        fromX: cell.cx, fromY: cell.cy,
        toX: cell.cx, toY: cell.cy,
        cellIdx: idx,
        progress: Math.random(),
        speed: 0.016 + Math.random() * 0.030,
        hue: [212, 192, 258, 168, 230][Math.floor(Math.random() * 5)],
        alpha: 0.45 + Math.random() * 0.45,
        trail: [],
      }
    })

    /* Burst events — data injection flashes */
    interface Burst { cellIdx: number; startTime: number }
    const bursts: Burst[] = []
    let nextBurstAt = Date.now() + 1800

    /* Scan-line sweep */
    let scanX = -300
    let scanning = false
    let nextScanAt = Date.now() + 4500

    function hexPath(cx: number, cy: number, r: number) {
      ctx.beginPath()
      for (let a = 0; a < 6; a++) {
        const angle = (Math.PI / 3) * a - Math.PI / 6
        const x = cx + r * Math.cos(angle)
        const y = cy + r * Math.sin(angle)
        a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
      }
      ctx.closePath()
    }

    let raf = 0
    let animating = false

    const startLoop = () => {
      if (animating) return
      animating = true
      raf = requestAnimationFrame(draw)
    }

    const stopLoop = () => {
      animating = false
      cancelAnimationFrame(raf)
    }

    const onVisibility = () => {
      if (!document.hidden) { stopLoop(); startLoop() }
    }
    document.addEventListener('visibilitychange', onVisibility)

    const observer = new IntersectionObserver(
      ([entry]) => { entry.isIntersecting ? startLoop() : stopLoop() },
      { threshold: 0 }
    )
    observer.observe(canvas)

    const draw = () => {
      if (!animating) return
      const t = Date.now()
      ctx.clearRect(0, 0, w, h)

      /* Hotspot world positions */
      const hsPos = hotspots.map(hs => ({
        x: (0.5 + 0.42 * Math.sin(t * hs.sx + hs.px)) * w,
        y: (0.5 + 0.40 * Math.cos(t * hs.sy + hs.py)) * h,
        r: hs.r, i: hs.i,
      }))

      /* Trigger scan */
      if (!scanning && t > nextScanAt) { scanning = true; scanX = -90 }
      if (scanning) {
        scanX += 3.8
        if (scanX > w + 90) { scanning = false; nextScanAt = t + 7000 + Math.random() * 5000 }
      }

      /* Trigger burst */
      if (t > nextBurstAt) {
        const idx = Math.floor(Math.random() * cells.length)
        bursts.push({ cellIdx: idx, startTime: t })
        nextBurstAt = t + 1200 + Math.random() * 2200
      }

      /* Update cell energies */
      for (const cell of cells) {
        let e = 0
        for (const hs of hsPos) {
          const dx = cell.cx - hs.x, dy = cell.cy - hs.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < hs.r) e += hs.i * Math.pow(1 - d / hs.r, 1.5)
        }
        if (scanning) {
          const sd = Math.abs(cell.cx - scanX)
          if (sd < 100) e += Math.pow(1 - sd / 100, 2) * 0.95
        }
        cell.energy += (Math.min(1, e) - cell.energy) * 0.055
      }

      /* Apply burst energy */
      for (let b = bursts.length - 1; b >= 0; b--) {
        const burst = bursts[b]
        const age = (t - burst.startTime) / 700
        if (age > 1) { bursts.splice(b, 1); continue }
        const pulse = Math.sin(age * Math.PI)
        const cell = cells[burst.cellIdx]
        cells[burst.cellIdx].energy = Math.max(cell.energy, pulse)
        for (const ni of cell.neighbors) {
          cells[ni].energy = Math.max(cells[ni].energy, pulse * 0.75)
          for (const nni of cells[ni].neighbors) {
            cells[nni].energy = Math.max(cells[nni].energy, pulse * 0.35)
          }
        }
      }

      /* === Draw faint hex grid skeleton === */
      ctx.strokeStyle = 'rgba(14,165,233,0.065)'
      ctx.lineWidth = 0.6
      for (const cell of cells) {
        hexPath(cell.cx, cell.cy, R * 0.94)
        ctx.stroke()
      }

      /* === Draw energized hex fills + bright edges === */
      for (const cell of cells) {
        if (cell.energy < 0.02) continue
        hexPath(cell.cx, cell.cy, R * 0.90)
        ctx.fillStyle = `hsla(${cell.hue},80%,60%,${cell.energy * 0.16})`
        ctx.fill()
        ctx.strokeStyle = `hsla(${cell.hue},85%,64%,${cell.energy * 0.65})`
        ctx.lineWidth = cell.energy * 1.3
        ctx.stroke()

        /* Inner glow dot at hex center for high-energy cells */
        if (cell.energy > 0.55) {
          const gr = ctx.createRadialGradient(cell.cx, cell.cy, 0, cell.cx, cell.cy, R * 0.4)
          gr.addColorStop(0, `hsla(${cell.hue},90%,72%,${(cell.energy - 0.55) * 0.5})`)
          gr.addColorStop(1, `hsla(${cell.hue},90%,72%,0)`)
          ctx.fillStyle = gr
          hexPath(cell.cx, cell.cy, R * 0.90)
          ctx.fill()
        }
      }

      /* === Scan line glow === */
      if (scanning) {
        const sg = ctx.createLinearGradient(scanX - 70, 0, scanX + 70, 0)
        sg.addColorStop(0,   'rgba(14,165,233,0)')
        sg.addColorStop(0.4, 'rgba(14,165,233,0.10)')
        sg.addColorStop(0.5, 'rgba(56,189,248,0.22)')
        sg.addColorStop(0.6, 'rgba(14,165,233,0.10)')
        sg.addColorStop(1,   'rgba(14,165,233,0)')
        ctx.fillStyle = sg
        ctx.fillRect(scanX - 70, 0, 140, h)

        /* Leading edge line */
        ctx.beginPath()
        ctx.moveTo(scanX, 0)
        ctx.lineTo(scanX, h)
        ctx.strokeStyle = 'rgba(56,189,248,0.45)'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      /* === Data-hop particles === */
      for (const hop of hops) {
        if (hop.progress >= 1) {
          hop.fromX = hop.toX
          hop.fromY = hop.toY
          // Guard against stale index after a resize/rebuild
          if (hop.cellIdx >= cells.length) hop.cellIdx = 0
          const cell = cells[hop.cellIdx]
          if (cell && cell.neighbors.length > 0) {
            const nextIdx = cell.neighbors[Math.floor(Math.random() * cell.neighbors.length)]
            hop.cellIdx = nextIdx
            hop.toX = cells[nextIdx].cx
            hop.toY = cells[nextIdx].cy
          }
          hop.progress = 0
          hop.trail = []
        }

        hop.progress = Math.min(1, hop.progress + hop.speed)
        const p = hop.progress
        const ep = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2

        const x = hop.fromX + (hop.toX - hop.fromX) * ep
        const y = hop.fromY + (hop.toY - hop.fromY) * ep
        hop.trail.unshift({ x, y })
        if (hop.trail.length > 9) hop.trail.pop()

        /* Trail */
        ctx.lineCap = 'round'
        for (let i = 0; i < hop.trail.length - 1; i++) {
          const a = hop.alpha * (1 - i / hop.trail.length)
          ctx.beginPath()
          ctx.moveTo(hop.trail[i].x, hop.trail[i].y)
          ctx.lineTo(hop.trail[i + 1].x, hop.trail[i + 1].y)
          ctx.strokeStyle = `hsla(${hop.hue},90%,62%,${a * 0.60})`
          ctx.lineWidth = 1.8 - i * 0.16
          ctx.stroke()
        }

        /* Head glow */
        const grd = ctx.createRadialGradient(x, y, 0, x, y, 9)
        grd.addColorStop(0, `hsla(${hop.hue},95%,72%,${hop.alpha * 0.50})`)
        grd.addColorStop(1, `hsla(${hop.hue},95%,72%,0)`)
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(x, y, 9, 0, Math.PI * 2)
        ctx.fill()

        /* Head dot */
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${hop.hue},98%,74%,${hop.alpha})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    startLoop()
    return () => {
      stopLoop()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  /* ── Live data intervals ────────────────────────── */
  useEffect(() => {
    const id = setInterval(() => {
      setChartBars(randomBars())
      setExecCount(c => c + Math.floor(Math.random() * 12 + 4))
      setActiveFlows(c => c + Math.floor(Math.random() * 2))
    }, 2200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setActiveNode(n => (n + 1) % WF_NODES.length)
    }, 900)
    return () => clearInterval(id)
  }, [])

  const formatK = (n: number) => (n / 1000).toFixed(1) + 'K'

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hero-orb hero-orb-4" />

      <div className="hero-inner">
        {/* ── Left ──────────────────────────────── */}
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
              <WordAnim text="think for" delay={0.36} color="#1d4ed8" />
            </div>
            <div className="hero-title-line">
              <WordAnim text="themselves." delay={0.52} />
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

          <motion.div
            className="hero-trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
          >
            <span className="trust-avatars">
              {['women/44','men/32','women/25','men/7','women/68'].map((p, i) => (
                <span key={p} className="trust-avatar" style={{ left: i * 22, zIndex: 5 - i }}>
                  <img src={`https://randomuser.me/api/portraits/${p}.jpg`} alt="user" />
                </span>
              ))}
            </span>
            <span className="trust-text">
              Trusted by <strong>2,500+</strong> teams worldwide
            </span>
          </motion.div>
        </div>

        {/* ── Right — dashboard card ──────────── */}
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
                20.2% efficiency boost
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

            <div className="hero-wf-trace">
              {WF_NODES.map((node, i) => (
                <div key={i} className="hero-wf-item">
                  <motion.div
                    className="hero-wf-node"
                    animate={activeNode === i
                      ? { borderColor: '#1d4ed8', background: 'rgba(29,78,216,0.1)', color: '#1d4ed8' }
                      : { borderColor: 'rgba(0,0,0,0.08)', background: 'rgba(0,0,0,0.03)', color: '#9ca3af' }
                    }
                    transition={{ duration: 0.2 }}
                  >
                    <span className="hero-wf-icon">{node.icon}</span>
                    <span className="hero-wf-label">{node.label}</span>
                    {activeNode === i && (
                      <motion.span
                        className="hero-wf-ping"
                        initial={{ scale: 0.7, opacity: 0.9 }}
                        animate={{ scale: 2.0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                      />
                    )}
                  </motion.div>
                  {i < WF_NODES.length - 1 && (
                    <motion.div
                      className="hero-wf-edge"
                      animate={{ background: activeNode > i ? '#1d4ed8' : 'rgba(0,0,0,0.08)' }}
                      transition={{ duration: 0.25 }}
                    />
                  )}
                </div>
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
              <div className="hero-stat">
                <AnimatePresence mode="wait">
                  <motion.div key={activeFlows} className="hero-stat-value"
                    initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.2 }}
                    style={{ color: '#7c3aed' }}
                  >
                    {activeFlows.toLocaleString()}
                  </motion.div>
                </AnimatePresence>
                <div className="hero-stat-label">active flows</div>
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
