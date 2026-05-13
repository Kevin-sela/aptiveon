import { useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'Solutions',  to: '/solutions'  },
  { label: 'Products',   to: '/products'   },
  { label: 'Customers',  to: '/customers'  },
  { label: 'Internship', to: '/internship' },
]

function AtomMark({ size = 34 }: { size?: number }) {
  const uid = useId().replace(/:/g, 'x')
  const gf  = `${uid}-gf`
  const gd  = `${uid}-gd`
  const cr  = `${uid}-cr`
  const ig  = `${uid}-ig`

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <defs>
        <filter id={gf} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id={gd} x="-90%" y="-90%" width="280%" height="280%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.8" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <radialGradient id={cr} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E8F4FF"/>
          <stop offset="100%" stopColor="#7EC8F4"/>
        </radialGradient>
        <radialGradient id={ig} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0A3A6B"/>
          <stop offset="100%" stopColor="#062244"/>
        </radialGradient>
      </defs>

      {/* Outer thin ring */}
      <circle cx="32" cy="32" r="28" stroke="#1A7FCC" strokeWidth="1.1" opacity="0.55"/>
      {/* Main ring with glow */}
      <circle cx="32" cy="32" r="21" stroke="#56AEF0" strokeWidth="2.2" filter={`url(#${gf})`} opacity="0.92"/>
      {/* Inner dark circle */}
      <circle cx="32" cy="32" r="8"  fill={`url(#${ig})`}/>
      {/* Glowing core */}
      <circle cx="32" cy="32" r="3.5" fill={`url(#${cr})`} filter={`url(#${gf})`}/>

      {/* Tilted orbit ellipse */}
      <ellipse cx="32" cy="32" rx="28" ry="9"
        stroke="#2196F3" strokeWidth="1.5" strokeDasharray="5 3.5"
        transform="rotate(-35 32 32)" opacity="0.72"/>

      {/* Orbiting dot */}
      <circle cx="50" cy="17" r="4.2" fill="#38BDF8" filter={`url(#${gd})`}/>
      {/* Trailing dots */}
      <circle cx="45" cy="12" r="2.2" fill="#56AEF0" opacity="0.5"/>
      <circle cx="40" cy="8"  r="1.2" fill="#90D0F8" opacity="0.25"/>
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`navbar${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        <div className="navbar-inner">

          <Link to="/" className="navbar-logo">
            <AtomMark size={34} />
            <span className="navbar-wordmark">
              <span className="nw-cap">A</span>ptiveon
            </span>
          </Link>

          <ul className="navbar-links">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className={pathname === to ? 'nav-active' : ''}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/products" className="navbar-cta">Talk to sales →</Link>
        </div>
      </div>
    </motion.nav>
  )
}
