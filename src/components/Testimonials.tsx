import { motion } from 'framer-motion'

const cards = [
  {
    quote: "Aptiveon cut our onboarding automation build time from 3 weeks to 2 days. The visual editor is genuinely intuitive.",
    name: "Sarah Chen",
    title: "Head of Engineering",
    company: "Meridian Health",
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
    color: '#3b82f6',
  },
  {
    quote: "The AI Knowledge Assistant replaced our internal wiki. Engineers just ask questions and get real answers backed by our actual docs.",
    name: "Marcus Webb",
    title: "CTO",
    company: "Stackline",
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
    color: '#8b5cf6',
  },
  {
    quote: "We automated our entire SOC triage pipeline. What took 3 analysts now runs unattended. Response time down 80%.",
    name: "Priya Nair",
    title: "Director of Security",
    company: "Vantage Financial",
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
    color: '#06b6d4',
  },
  {
    quote: "99.9% uptime on 400+ active workflows. We've been running Aptiveon in prod for 14 months without a single incident.",
    name: "James Okafor",
    title: "VP Infrastructure",
    company: "Lumos Labs",
    photo: 'https://randomuser.me/api/portraits/men/7.jpg',
    color: '#10b981',
  },
  {
    quote: "The internship program was the best experience of my career. Shipped to production in week one. They treat you like a full engineer.",
    name: "Aisha Torres",
    title: "Software Engineer",
    company: "Formerly Aptiveon Intern",
    photo: 'https://randomuser.me/api/portraits/women/25.jpg',
    color: '#f59e0b',
  },
  {
    quote: "Developer API is clean and the SDKs actually work. We integrated Aptiveon with our internal tooling in under a day.",
    name: "Liam Park",
    title: "Platform Engineer",
    company: "Novu Systems",
    photo: 'https://randomuser.me/api/portraits/men/19.jpg',
    color: '#3b82f6',
  },
]

const doubled = [...cards, ...cards]

export default function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Trusted by teams<br />that move fast</h2>
        </motion.div>
      </div>

      <div className="testimonial-track-wrap">
        <div className="testimonial-fade-left" />
        <div className="testimonial-fade-right" />
        <div className="testimonial-track">
          {doubled.map((card, i) => (
            <div key={i} className="testimonial-card">
              <p className="testimonial-quote">"{card.quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ borderColor: card.color + '55' }}>
                  <img src={card.photo} alt={card.name} />
                </div>
                <div>
                  <div className="testimonial-name">{card.name}</div>
                  <div className="testimonial-role">{card.title} · {card.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
