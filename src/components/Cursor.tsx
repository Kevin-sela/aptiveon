import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [visible, setVisible] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hovering, setHovering] = useState(false)

  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)

  const dotX = useSpring(mx, { stiffness: 1000, damping: 50 })
  const dotY = useSpring(my, { stiffness: 1000, damping: 50 })
  const ringX = useSpring(mx, { stiffness: 180, damping: 22 })
  const ringY = useSpring(my, { stiffness: 180, damping: 22 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      setVisible(true)
      const el = e.target as HTMLElement
      setHovering(!!(el.closest('a') || el.closest('button') || el.closest('.feature-card') || el.closest('.btn-primary') || el.closest('.btn-ghost')))
    }
    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.documentElement.addEventListener('mouseenter', onEnter)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.documentElement.removeEventListener('mouseenter', onEnter)
    }
  }, [mx, my])

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicking ? 0.4 : 1, opacity: visible ? 1 : 0 }}
        transition={{ scale: { duration: 0.1 }, opacity: { duration: 0.2 } }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 56 : clicking ? 24 : 38,
          height: hovering ? 56 : clicking ? 24 : 38,
          opacity: visible ? 1 : 0,
          borderColor: hovering ? 'rgba(96,165,250,1)' : 'rgba(96,165,250,0.5)',
          backgroundColor: hovering ? 'rgba(59,130,246,0.08)' : 'transparent',
        }}
        transition={{ duration: 0.2, opacity: { duration: 0.2 } }}
      />
    </>
  )
}
