import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { useContactModal } from './ContactModal'
import Logo1 from './Logo1'

const NAV_LINKS = [
  { label: 'Solutions',  to: '/solutions'  },
  { label: 'Products',   to: '/products'   },
  { label: 'Customers',  to: '/customers'  },
  // { label: 'Internship', to: '/internship' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { setOpen } = useContactModal()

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
            <Logo1 height={48} />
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

          <button className="navbar-cta" onClick={() => setOpen(true)}>Contact Us →</button>
        </div>
      </div>
    </motion.nav>
  )
}
