import { motion } from 'framer-motion'
import Products from '../components/Products'
import Features from '../components/Features'
import Integrations from '../components/Integrations'
import CTA from '../components/CTA'

export default function ProductsPage() {
  return (
    <main style={{ paddingTop: 100 }}>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">Products</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2.8rem,6vw,5rem)' }}>
              Platform-first.<br />Products as tenants.
            </h1>
            <p className="section-sub">
              Two products built on one engine — AWE handles the orchestration layer
              so each product inherits retrieval, integrations, and human review for free.
            </p>
          </motion.div>
        </div>
      </section>
      <Products />
      <Features />
      <Integrations />
      <CTA />
    </main>
  )
}
