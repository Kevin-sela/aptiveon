import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Stats from '../components/Stats'
import GroundFloor from '../components/GroundFloor'
import Impact from '../components/Impact'
import Gallery from '../components/Gallery'
import StickyShowcase from '../components/StickyShowcase'
import Integrations from '../components/Integrations'
import LiveFeed from '../components/LiveFeed'
import Testimonials from '../components/Testimonials'
import InProduction from '../components/InProduction'
import BrandMoment from '../components/BrandMoment'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <div className="container" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <Stats />
      </div>
      <GroundFloor />
      <Impact />
      <Gallery />
      <StickyShowcase />
      <Integrations />
      <LiveFeed />
      <Testimonials />
      <InProduction />
      <BrandMoment />
      <CTA />
    </main>
  )
}
