import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Stats from '../components/Stats'
import GroundFloor from '../components/GroundFloor'
import Gallery from '../components/Gallery'
import StickyShowcase from '../components/StickyShowcase'
import Integrations from '../components/Integrations'
import CTA from '../components/CTA'

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <div className="container" style={{ paddingTop: 100, paddingBottom: 80 }}>
        <Stats />
      </div>
      <GroundFloor />
      {/* <Impact /> */}
      <Gallery />
      <StickyShowcase />
      <Integrations />
      {/* <LiveFeed /> */}
      {/* <Testimonials /> */}
      {/* <InProduction /> */}
      {/* <BrandMoment /> */}
      <CTA />
    </main>
  )
}
