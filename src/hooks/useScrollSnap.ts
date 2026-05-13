import { useEffect, type RefObject } from 'react'

// Module-level RAF handle so we can cancel in-flight scrolls
let _raf: number | null = null

function smoothScrollTo(targetY: number, durationMs = 680) {
  if (_raf !== null) { cancelAnimationFrame(_raf); _raf = null }
  const startY = window.scrollY
  const delta  = targetY - startY
  if (Math.abs(delta) < 1) return
  const t0 = performance.now()

  // Cubic ease-in-out
  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2

  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / durationMs)
    window.scrollTo(0, startY + delta * ease(t))
    if (t < 1) _raf = requestAnimationFrame(step)
    else        _raf = null
  }
  _raf = requestAnimationFrame(step)
}

export function useScrollSnap(outerRef: RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const outer = outerRef.current
    if (!outer) return

    let locked = false
    let accumulated = 0
    let resetTimer: ReturnType<typeof setTimeout> | null = null

    const THRESHOLD = 45   // px accumulated before snapping
    const LOCK_MS   = 820  // lock duration after snap

    const step     = () => (outer.offsetHeight - window.innerHeight) / count
    const getIndex = () => Math.max(0, Math.min(count - 1,
      Math.round((window.scrollY - outer.offsetTop) / step())))

    const snapTo = (index: number) => {
      const i = Math.max(0, Math.min(count - 1, index))
      locked = true
      accumulated = 0
      smoothScrollTo(Math.round(outer.offsetTop + i * step()), 680)
      setTimeout(() => { locked = false }, LOCK_MS)
    }

    const isActive = () => {
      const r = outer.getBoundingClientRect()
      return r.top <= 2 && r.bottom >= window.innerHeight - 2
    }

    const handleWheel = (e: WheelEvent) => {
      if (!isActive()) return
      e.preventDefault()
      if (locked) return

      accumulated += e.deltaY
      if (resetTimer) clearTimeout(resetTimer)
      resetTimer = setTimeout(() => { accumulated = 0 }, 140)

      if (Math.abs(accumulated) >= THRESHOLD) {
        const dir  = accumulated > 0 ? 1 : -1
        const next = getIndex() + dir
        if (next < 0 || next >= count) { accumulated = 0; return }
        snapTo(next)
      }
    }

    const handleKey = (e: KeyboardEvent) => {
      if (!isActive()) return
      if (e.key === 'ArrowDown') { e.preventDefault(); snapTo(getIndex() + 1) }
      if (e.key === 'ArrowUp')   { e.preventDefault(); snapTo(getIndex() - 1) }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKey)
      if (resetTimer) clearTimeout(resetTimer)
    }
  }, [outerRef, count])
}
