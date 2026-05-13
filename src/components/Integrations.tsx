import { motion } from 'framer-motion'
import {
  SiSlack, SiGithub, SiSalesforce, SiGooglecloud,
  SiHubspot, SiNotion, SiStripe, SiJira,
  SiPostgresql, SiZapier, SiLinear, SiFigma,
  SiTwilio, SiOpenai, SiSnowflake, SiDatadog,
} from 'react-icons/si'

const integrations = [
  { name: 'Slack',       Icon: SiSlack,              color: '#E01E5A', bg: 'rgba(224,30,90,0.07)'   },
  { name: 'GitHub',      Icon: SiGithub,             color: '#1a1a2e', bg: 'rgba(26,26,46,0.06)'    },
  { name: 'Salesforce',  Icon: SiSalesforce,         color: '#00A1E0', bg: 'rgba(0,161,224,0.07)'   },
  { name: 'GCP',         Icon: SiGooglecloud,        color: '#4285F4', bg: 'rgba(66,133,244,0.07)'  },
  { name: 'HubSpot',     Icon: SiHubspot,            color: '#FF7A59', bg: 'rgba(255,122,89,0.07)'  },
  { name: 'Notion',      Icon: SiNotion,             color: '#1a1a2e', bg: 'rgba(26,26,46,0.05)'    },
  { name: 'Stripe',      Icon: SiStripe,             color: '#5469d4', bg: 'rgba(84,105,212,0.07)'  },
  { name: 'Jira',        Icon: SiJira,               color: '#0052CC', bg: 'rgba(0,82,204,0.07)'    },
  { name: 'PostgreSQL',  Icon: SiPostgresql,         color: '#336791', bg: 'rgba(51,103,145,0.07)'  },
  { name: 'Zapier',      Icon: SiZapier,             color: '#FF4A00', bg: 'rgba(255,74,0,0.07)'    },
  { name: 'Linear',      Icon: SiLinear,             color: '#5E6AD2', bg: 'rgba(94,106,210,0.07)'  },
  { name: 'Figma',       Icon: SiFigma,              color: '#F24E1E', bg: 'rgba(242,78,30,0.07)'   },
  { name: 'Twilio',      Icon: SiTwilio,             color: '#F22F46', bg: 'rgba(242,47,70,0.07)'   },
  { name: 'OpenAI',      Icon: SiOpenai,             color: '#10a37f', bg: 'rgba(16,163,127,0.07)'  },
  { name: 'Snowflake',   Icon: SiSnowflake,          color: '#29B5E8', bg: 'rgba(41,181,232,0.07)'  },
  { name: 'Datadog',     Icon: SiDatadog,            color: '#774AA4', bg: 'rgba(119,74,164,0.07)'  },
]

const row1 = integrations.slice(0, 8)
const row2 = integrations.slice(8, 16)

function LogoRow({ items, reverse = false }: { items: typeof integrations; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div className="logo-row-wrap">
      <div className={`logo-row${reverse ? ' reverse' : ''}`}>
        {doubled.map((item, i) => (
          <div
            key={i}
            className="logo-card"
            style={{ background: item.bg, borderColor: item.color + '28' }}
          >
            <div className="logo-icon" style={{ color: item.color }}>
              <item.Icon size={22} />
            </div>
            <span className="logo-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Integrations() {
  return (
    <section className="section integrations-section">
      <div className="container">
        <motion.div
          className="integrations-header"
          initial={{ opacity: 0, scale: 0.92, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <span className="section-tag">Integrations</span>
          <h2 className="section-title">Connects with the tools<br />you already use</h2>
          <p className="section-sub">
            200+ native integrations. If there's an API, Aptiveon can talk to it.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-5%' }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
      >
        <LogoRow items={row1} />
        <LogoRow items={row2} reverse />
      </motion.div>

      <div className="container">
        <motion.p
          className="integrations-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          + 180 more via REST API, GraphQL, and webhooks
        </motion.p>
      </div>
    </section>
  )
}
