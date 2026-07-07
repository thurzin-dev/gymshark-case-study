// Ícones SVG (stroke volt) usados nos cards. Animáveis via className.
const base = {
  width: 40,
  height: 40,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function IconBag({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export function IconMegaphone({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1Z" />
      <path d="M17 8a4 4 0 0 1 0 8" />
    </svg>
  )
}

export function IconPeople({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5" />
      <path d="M17 14a6 6 0 0 1 4 6" />
    </svg>
  )
}

export function IconBarbell({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <line x1="3" y1="12" x2="21" y2="12" />
      <rect x="2" y="8.5" width="2.4" height="7" rx="0.6" />
      <rect x="5" y="6.5" width="2.6" height="11" rx="0.7" />
      <rect x="16.4" y="6.5" width="2.6" height="11" rx="0.7" />
      <rect x="19.6" y="8.5" width="2.4" height="7" rx="0.6" />
    </svg>
  )
}

export function IconDumbbell({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <line x1="8.5" y1="12" x2="15.5" y2="12" />
      <rect x="3.5" y="7.5" width="3" height="9" rx="0.8" />
      <rect x="6.6" y="9.5" width="1.9" height="5" rx="0.6" />
      <rect x="15.5" y="9.5" width="1.9" height="5" rx="0.6" />
      <rect x="17.5" y="7.5" width="3" height="9" rx="0.8" />
    </svg>
  )
}

export function IconPlate({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3" />
      <line x1="12" y1="3.5" x2="12" y2="6" />
      <line x1="12" y1="18" x2="12" y2="20.5" />
      <line x1="3.5" y1="12" x2="6" y2="12" />
      <line x1="18" y1="12" x2="20.5" y2="12" />
    </svg>
  )
}

export function IconApp({ className = '' }) {
  return (
    <svg {...base} className={className} aria-hidden="true">
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.4" />
      <line x1="10" y1="18.5" x2="14" y2="18.5" />
      <path d="M10 7.5l2.2 5 1.8-3 1.8 3" transform="translate(-2 1)" />
    </svg>
  )
}

export const ICONS = {
  bag: IconBag,
  megaphone: IconMegaphone,
  people: IconPeople,
  barbell: IconBarbell,
  dumbbell: IconDumbbell,
  plate: IconPlate,
  app: IconApp,
}
