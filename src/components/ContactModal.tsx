import { createContext, useContext, useState, type CSSProperties } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, ExternalLink, MapPin } from 'lucide-react'

/* ── Context ────────────────────────────────────────────────── */
interface ContactCtx { open: boolean; setOpen: (v: boolean) => void }
export const ContactModalContext = createContext<ContactCtx>({ open: false, setOpen: () => {} })
export const useContactModal = () => useContext(ContactModalContext)

/* ── Provider (wraps entire app) ───────────────────────────── */
export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <ContactModalContext.Provider value={{ open, setOpen }}>
      {children}
      <ContactModalDialog />
    </ContactModalContext.Provider>
  )
}

/* ── Modal ──────────────────────────────────────────────────── */
const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@aptiveon.com',
    href: 'mailto:hello@aptiveon.com',
  },
  {
    icon: ExternalLink,
    label: 'LinkedIn',
    value: 'linkedin.com/company/aptiveon',
    href: 'https://linkedin.com/company/aptiveon',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Remote-first · Global team',
    href: null,
  },
]

function ContactModalDialog() {
  const { open, setOpen } = useContactModal()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cm-overlay"
          onClick={() => setOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          style={{ '--cm-z': 1000 } as CSSProperties}
        >
          <motion.div
            className="cm-modal"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.93, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cm-bar" />

            <button className="cm-close" onClick={() => setOpen(false)} aria-label="Close">
              <X size={15} />
            </button>

            <div className="cm-head">
              <span className="cm-tag">Get in touch</span>
              <h2 className="cm-title">Let's build something together</h2>
              <p className="cm-sub">
                Our team responds within one business day.
              </p>
            </div>

            <div className="cm-items">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="cm-item-icon"><Icon size={15} /></span>
                    <div className="cm-item-body">
                      <div className="cm-item-label">{label}</div>
                      <div className="cm-item-value">{value}</div>
                    </div>
                  </>
                )
                return href ? (
                  <a key={label} href={href} className="cm-item cm-item-link"
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="cm-item">{inner}</div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
