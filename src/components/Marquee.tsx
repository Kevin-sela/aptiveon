const items = [
  'Workflow Automation', 'AI Knowledge Systems', 'Real-time Processing',
  'Enterprise Security', 'Multi-Cloud Deploy', 'SOC Automation',
  'Applied Systems', 'Neural Networks', 'Data Pipelines',
  'Workflow Automation', 'AI Knowledge Systems', 'Real-time Processing',
  'Enterprise Security', 'Multi-Cloud Deploy', 'SOC Automation',
  'Applied Systems', 'Neural Networks', 'Data Pipelines',
]

export default function Marquee() {
  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
