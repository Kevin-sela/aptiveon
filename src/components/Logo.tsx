import { useId } from 'react'

interface LogoProps {
  size?: number
}

export function AptiveonLogo({ size = 40 }: LogoProps) {
  const uid = useId().replace(/:/g, 'x')
  const h   = Math.round(size * (118 / 100))
  const G   = `${uid}-g`
  const G2  = `${uid}-g2`
  const BL  = `${uid}-bl`
  const AU  = `${uid}-au`

  return (
    <svg
      width={size}
      height={h}
      viewBox="0 0 100 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Aptiveon"
    >
      <defs>
        {/* Electric Coral → Soft Lilac → Bright Sky Blue → Deep Night */}
        <linearGradient id={G} x1="50" y1="0" x2="50" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#ff2d55" />
          <stop offset="28%"  stopColor="#ff6b81" />
          <stop offset="54%"  stopColor="#c084fc" />
          <stop offset="76%"  stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#1a1a2e" />
        </linearGradient>

        {/* Secondary: Light Coral → Periwinkle → Bright Sky Blue */}
        <linearGradient id={G2} x1="20" y1="0" x2="80" y2="118" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="#ff9fb3" />
          <stop offset="40%"  stopColor="#818cf8" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>

        <filter id={BL} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Coral-to-sky ambient aura */}
        <radialGradient id={AU} cx="50%" cy="44%" r="52%">
          <stop offset="0%"   stopColor="#ff2d55" stopOpacity="0.18" />
          <stop offset="55%"  stopColor="#0ea5e9" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0"    />
        </radialGradient>
      </defs>

      {/* Ambient aura */}
      <ellipse cx="50" cy="55" rx="48" ry="50" fill={`url(#${AU})`} />

      {/* Blurred glow backing */}
      <path
        d="M 50 28 L 34 6 L 3 40 L 21 57 L 44 70 L 50 114 L 56 70 L 79 57 L 97 40 L 66 6 Z"
        fill={`url(#${G})`}
        opacity="0.45"
        filter={`url(#${BL})`}
      />

      {/* 1 — Left outer wing */}
      <path d="M 50 28 L 34 6 L 3 40 L 21 57 Z"  fill={`url(#${G})`}  opacity="1"    />
      {/* 2 — Right outer wing */}
      <path d="M 50 28 L 66 6 L 97 40 L 79 57 Z" fill={`url(#${G2})`} opacity="0.82" />
      {/* 3 — Left inner facet */}
      <path d="M 50 28 L 21 57 L 44 70 Z"         fill={`url(#${G})`}  opacity="0.65" />
      {/* 4 — Right inner facet */}
      <path d="M 50 28 L 79 57 L 56 70 Z"         fill={`url(#${G2})`} opacity="0.56" />
      {/* 5 — Center neck */}
      <path d="M 50 28 L 44 70 L 56 70 Z"         fill={`url(#${G})`}  opacity="0.92" />
      {/* 6 — Blade */}
      <path d="M 44 70 L 56 70 L 50 114 Z"        fill={`url(#${G})`}  opacity="0.82" />

      {/* Facet dividers */}
      <g stroke="rgba(60,0,30,0.55)" strokeWidth="1.8" strokeLinecap="round">
        <line x1="50" y1="28" x2="21" y2="57" />
        <line x1="50" y1="28" x2="79" y2="57" />
        <line x1="50" y1="28" x2="44" y2="70" />
        <line x1="50" y1="28" x2="56" y2="70" />
        <line x1="44" y1="70" x2="56" y2="70" />
      </g>
    </svg>
  )
}

export default AptiveonLogo
