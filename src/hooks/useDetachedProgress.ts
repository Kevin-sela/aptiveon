import { useSpring, useMotionValueEvent, type MotionValue } from 'framer-motion'

export function useDetachedProgress(source: MotionValue<number>): MotionValue<number> {
  const smoothed = useSpring(source.get(), { stiffness: 320, damping: 38, mass: 0.6 })
  useMotionValueEvent(source, 'change', (v) => smoothed.set(v))
  return smoothed
}
