const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
};

const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUp: <path d="M7 17 17 7M8 7h9v9" />,
  sparkle: (
    <>
      <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />
      <path d="M19 3v3M17.5 4.5h3M5 17v3M3.5 18.5h3" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6.5" r="2.5" />
      <circle cx="6" cy="17.5" r="2.5" />
      <path d="M8.2 7.7 20 17M8.2 16.3 20 7" />
    </>
  ),
  nail: (
    <>
      <path d="M8 21V10a4 4 0 0 1 8 0v11" />
      <path d="M10 10.5a2 2 0 0 1 4 0V14h-4v-3.5Z" />
    </>
  ),
  brush: (
    <>
      <path d="M14.5 3.5 20.5 9.5 11 19l-6-6 9.5-9.5Z" />
      <path d="M5 13c-1.5 1.5-2 4-2 7 3 0 5.5-.5 7-2" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M6 6.5 4.5 4.5M12 5.5V3M18 6.5l1.5-2" />
    </>
  ),
  comb: (
    <>
      <rect x="3" y="5" width="18" height="5" rx="1.5" />
      <path d="M6 10v8M9 10v6M12 10v8M15 10v6M18 10v8" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19.5 6v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.4" />
    </>
  ),
  crown: (
    <>
      <path d="M3.5 8 7.5 12 12 5l4.5 7 4-4-1.8 10.5H5.3L3.5 8Z" />
      <path d="M5.5 21h13" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4-2.2 1.4a11 11 0 0 0 6.8 6.8L16 14l4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />,
  gift: (
    <>
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5V20h14v-7.5M12 8.5V20M12 8.5S10.5 4 8 4.5 7 8.5 12 8.5ZM12 8.5S13.5 4 16 4.5s1 4-4 4Z" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8.5 5 3.5-5 3.5v-7Z" fill="currentColor" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-13.5 14-14 .2 9-5.4 14-13 14Z" />
      <path d="M5 19c3-4 6-6.5 9.5-8.5" />
    </>
  ),
  threads: (
    <path d="M16.6 11.2c-.3-2.6-2-4-4.6-4-2.3 0-3.8 1.2-4.3 3M12.4 12.2c2.7-.1 5 .7 5 3.2 0 2.6-2.6 4.6-5.6 4.6-4.4 0-7.3-3-7.3-8s3-8 7.4-8c3.7 0 6 1.9 6.9 5M12.4 12.2c-2.3.1-3.7 1-3.7 2.4 0 1.3 1.2 2.1 2.8 2.1 2.4 0 3.6-1.8 3.4-4.7" />
  ),
  quote: <path d="M5 17c0-5 1.5-8.5 5-10M14 17c0-5 1.5-8.5 5-10M5 17h4v-4H5M14 17h4v-4h-4" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" />,
  facebook: <path d="M14.5 21v-7.5h2.7l.4-3.2h-3.1V8.4c0-.9.3-1.6 1.6-1.6h1.6V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.3H8.6v3.2h2.7V21" />,
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9Z" />,
  map: (
    <>
      <path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  drop: <path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6Z" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.5 5.3 16A8.5 8.5 0 1 1 8.4 19.1L4 20.5Z" />
      <path d="M9 8.5c.3 2.8 2.6 5.6 6 6.6l1.2-1.6-2-1.1-.9.8c-1-.5-2.2-1.6-2.7-2.6l.8-.9-1-2-1.4.8Z" fill="currentColor" stroke="none" />
    </>
  ),
  razor: (
    <>
      <path d="M3.5 14.5 14 4a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L9 17" />
      <path d="M3.5 14.5 6 17l3 0" />
      <path d="m9 17 2.2 2.2a1.6 1.6 0 0 0 2.3 0l6-6" />
    </>
  ),
  clipper: (
    <>
      <rect x="7" y="7" width="10" height="14" rx="3" />
      <path d="M6.5 3.5h11M8 3.5V7M11 3.5V7M13 3.5V7M16 3.5V7M10 12h4" />
    </>
  )
};

export default function Icon({ name, size = 24, strokeWidth, className }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={strokeWidth ?? base.strokeWidth} className={className}>
      {paths[name]}
    </svg>
  );
}

// Poste de barbero con franjas que giran (CSS). `progress` lo convierte en barra de avance.
export function Pole({ size = 'md', className = '' }) {
  return (
    <span className={`pole pole--${size} ${className}`} aria-hidden="true">
      <span className="pole__cap" />
      <span className="pole__glass">
        <span className="pole__stripes" />
        <span className="pole__shine" />
      </span>
      <span className="pole__cap pole__cap--bottom" />
    </span>
  );
}

// Logo provisional: monograma AC sobre el escudo de navajas. Reemplazable por el logo oficial.
export function Badge({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={`badge ${className}`} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#0f0e0d" stroke="#c9a25a" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="25.5" fill="none" stroke="#c9a25a" strokeOpacity="0.45" strokeDasharray="1.5 3" />
      <g stroke="#ece4d6" strokeWidth="2.2" strokeLinecap="round">
        <path d="M20 44 44 20" />
        <path d="M20 20l24 24" />
      </g>
      <circle cx="32" cy="32" r="9" fill="#c8321e" />
      <text x="32" y="36" textAnchor="middle" fill="#ece4d6" fontFamily="Anton, Impact, sans-serif" fontSize="10.5">AC</text>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Badge size={40} />
      <span className="logo__stack">
        <span className="logo__word">Arte &amp; Corte</span>
        <span className="logo__sub">barbershop · vía argentina</span>
      </span>
    </span>
  );
}
