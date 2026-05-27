import { motion } from 'framer-motion'
import GroundFloor from '../components/GroundFloor'
import ServiceCases from '../components/ServiceCases'
import AIAssistants from '../components/AIAssistants'
import RAGSystems from '../components/RAGSystems'
import RealSystems from '../components/RealSystems'
import CTA from '../components/CTA'

export default function SolutionsPage() {
  return (
    <main style={{ paddingTop: 100 }}>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-tag">Solutions</span>
            <h1 className="section-title" style={{ fontSize: 'clamp(2.8rem,6vw,5rem)' }}>
              What we build<br />and how we build it.
            </h1>
            <p className="section-sub">
              Practical systems for teams that need things to actually work in production.
            </p>
          </motion.div>
        </div>
      </section>
      <GroundFloor />
      <ServiceCases />
      <AIAssistants />
      <RAGSystems />
      <RealSystems />
      <CTA />
    </main>
  )
}
