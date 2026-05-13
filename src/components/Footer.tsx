import { Globe, Link, Share2 } from 'lucide-react'
import aptiveonLogo from '../assets/aptiveon-logo-v3.svg'

const links = {
  Products: ['Workflow Engine', 'AI Assistant', 'SOC Automation', 'Analytics'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Developers: ['Documentation', 'API Reference', 'SDKs', 'Status'],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-logo">
              <img src={aptiveonLogo} alt="Aptiveon" className="footer-logo-img" />
            </div>
            <p>
              Build systems that actually work. Intelligent automation for teams that
              move fast and need their infrastructure to keep up.
            </p>
          </div>

          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="footer-col">
              <h4>{group}</h4>
              <ul>
                {items.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aptiveon. All rights reserved.</p>
          <div className="footer-socials">
            {[Globe, Link, Share2].map((Icon, i) => (
              <a key={i} href="#" className="social-btn">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
