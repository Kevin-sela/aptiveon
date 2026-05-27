import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import gsap from 'gsap'

const N = 5000

const PALETTE = [
  new THREE.Color('#1A9BE0'),
  new THREE.Color('#1A9BE0'),
  new THREE.Color('#1A9BE0'),
  new THREE.Color('#5CB8F0'),
  new THREE.Color('#5CB8F0'),
  new THREE.Color('#B8D4F0'),
  new THREE.Color('#1280C0'),
]

/* Wait until element has a non-zero size */
function awaitSize(el: HTMLElement): Promise<{ w: number; h: number }> {
  return new Promise((resolve) => {
    const check = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (w > 0 && h > 0) { resolve({ w, h }); return }
      requestAnimationFrame(check)
    }
    check()
  })
}

export default function ParticleText({ label = 'aptiveon' }: { label?: string }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    let alive = true
    let raf   = 0
    let renderer: THREE.WebGLRenderer | null = null

    ;(async () => {
      /* ── 1. Wait for layout ──────────────────────────────── */
      const { w, h } = await awaitSize(el)
      if (!alive) return

      /* ── 2. Renderer ─────────────────────────────────────── */
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      renderer.setSize(w, h)

      /* Make canvas fill container */
      Object.assign(renderer.domElement.style, {
        position: 'absolute',
        top: '0', left: '0',
        width: '100%', height: '100%',
        pointerEvents: 'none',
      })
      el.appendChild(renderer.domElement)

      /* ── 3. Scene / Camera ────────────────────────────────── */
      const scene = new THREE.Scene()
      const cam   = new THREE.PerspectiveCamera(48, w / h, 0.1, 500)
      cam.position.z = 46

      const group = new THREE.Group()
      scene.add(group)

      /* ── 4. Resize handler ────────────────────────────────── */
      const onResize = () => {
        if (!renderer) return
        const nw = el.clientWidth, nh = el.clientHeight
        renderer.setSize(nw, nh)
        cam.aspect = nw / nh
        cam.updateProjectionMatrix()
      }
      window.addEventListener('resize', onResize)

      /* ── 5. Mouse tracking ────────────────────────────────── */
      const mouse = { x: 0, y: 0 }
      const rot   = { x: 0, y: 0 }
      const onMove = (e: MouseEvent) => {
        mouse.x =  (e.clientX / window.innerWidth  - 0.5) * 2
        mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
      }
      window.addEventListener('mousemove', onMove)

      /* ── 6. Load font ─────────────────────────────────────── */
      const fontMod = await import('three/examples/fonts/helvetiker_bold.typeface.json')
      if (!alive) return

      const loader = new FontLoader()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const font = loader.parse((fontMod.default ?? fontMod) as any)

      /* ── 7. Text geometry ─────────────────────────────────── */
      const tg = new TextGeometry(label, {
        font,
        size:           5.6,
        depth:          0.7,
        curveSegments:  10,
        bevelEnabled:   true,
        bevelThickness: 0.15,
        bevelSize:      0.08,
        bevelSegments:  3,
      })
      tg.center()

      /* ── 8. Sample surface points ─────────────────────────── */
      const mesh    = new THREE.Mesh(tg, new THREE.MeshBasicMaterial())
      const sampler = new MeshSurfaceSampler(mesh).build()

      const target = new Float32Array(N * 3)
      const tmp    = new THREE.Vector3()
      for (let i = 0; i < N; i++) {
        sampler.sample(tmp)
        target[i * 3]     = tmp.x
        target[i * 3 + 1] = tmp.y
        target[i * 3 + 2] = tmp.z
      }

      /* ── 9. Scatter starting positions ───────────────────── */
      const scatter = new Float32Array(N * 3)
      const current = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        const x = (Math.random() - 0.5) * 100
        const y = (Math.random() - 0.5) * 60
        const z = (Math.random() - 0.5) * 70
        scatter[i * 3] = current[i * 3] = x
        scatter[i * 3 + 1] = current[i * 3 + 1] = y
        scatter[i * 3 + 2] = current[i * 3 + 2] = z
      }

      /* ── 10. Per-particle colour ──────────────────────────── */
      const colors = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        const c = PALETTE[Math.floor(Math.random() * PALETTE.length)]
        colors[i * 3]     = c.r
        colors[i * 3 + 1] = c.g
        colors[i * 3 + 2] = c.b
      }

      /* ── 11. Build BufferGeometry ─────────────────────────── */
      const geo  = new THREE.BufferGeometry()
      const posA = new THREE.BufferAttribute(current, 3)
      geo.setAttribute('position', posA)
      geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3))

      const mat = new THREE.PointsMaterial({
        size:            0.18,
        sizeAttenuation: true,
        vertexColors:    true,
        transparent:     true,
        opacity:         0,
        depthWrite:      false,
      })

      const pts = new THREE.Points(geo, mat)
      group.add(pts)

      /* ── 12. GSAP: scatter → assemble ─────────────────────── */
      const proxy = { t: 0 }
      gsap.to(proxy, {
        t:        1,
        duration: 2.8,
        ease:     'expo.out',
        delay:    0.3,
        onUpdate() {
          const p = proxy.t
          for (let i = 0; i < N * 3; i++) {
            current[i] = scatter[i] + (target[i] - scatter[i]) * p
          }
          posA.needsUpdate = true
        },
      })
      gsap.to(mat, { opacity: 0.9, duration: 1.0, delay: 0.3, ease: 'power2.out' })

      /* Gentle continuous drift once settled */
      gsap.to(group.rotation, {
        z: 0.05, duration: 9, ease: 'sine.inOut',
        repeat: -1, yoyo: true, delay: 3.5,
      })

      /* ── 13. Render loop ──────────────────────────────────── */
      const tick = () => {
        if (!alive || !renderer) return
        rot.x += (mouse.y * 0.20 - rot.x) * 0.04
        rot.y += (mouse.x * 0.36 - rot.y) * 0.04
        group.rotation.x = rot.x
        group.rotation.y = rot.y
        renderer.render(scene, cam)
        raf = requestAnimationFrame(tick)
      }
      tick()

      /* Store cleanup refs in outer scope */
      ;(el as unknown as { _ptCleanup?: () => void })._ptCleanup = () => {
        window.removeEventListener('mousemove', onMove)
        window.removeEventListener('resize',    onResize)
      }
    })()

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      gsap.killTweensOf({})
      const cleanup = (el as unknown as { _ptCleanup?: () => void })._ptCleanup
      cleanup?.()
      if (renderer) {
        renderer.dispose()
        if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
        renderer = null
      }
    }
  }, [label])

  return (
    <div
      ref={rootRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    />
  )
}
