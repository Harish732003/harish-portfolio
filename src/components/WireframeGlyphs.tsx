/**
 * Precision duotone architectural glyphs in strict black/white/blue.
 * Designed as sculpted studio line-art diagrams with cobalt focal nodes.
 */
export function WireframeGlyph({
  variant,
}: {
  variant: 'search' | 'sparkles' | 'workflow' | 'fileText'
}) {
  if (variant === 'search') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className="h-20 w-20 transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <circle cx="48" cy="48" r="34" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="48" cy="48" r="22" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.25" />
        <circle cx="48" cy="48" r="22" fill="var(--accent)" fillOpacity="0.06" />
        <line x1="20" y1="20" x2="76" y2="76" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="76" y1="20" x2="20" y2="76" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="48" cy="48" r="5" fill="var(--accent)" />
        <circle cx="48" cy="26" r="2.5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
        <circle cx="70" cy="48" r="2.5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>
    )
  }

  if (variant === 'sparkles') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className="h-20 w-20 transition-transform duration-500 ease-out group-hover:-translate-y-1"
        aria-hidden="true"
      >
        <path
          d="M48 16L78 31L48 46L18 31L48 16Z"
          fill="var(--accent)"
          fillOpacity="0.1"
          stroke="var(--accent)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M18 45L48 60L78 45"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 59L48 74L78 59"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="31" r="3.5" fill="var(--accent)" />
      </svg>
    )
  }

  if (variant === 'workflow') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        className="h-20 w-20 transition-transform duration-700 ease-out group-hover:rotate-12"
        aria-hidden="true"
      >
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 16
          const isMajor = i % 2 === 0
          const inner = isMajor ? 14 : 18
          const outer = isMajor ? 34 : 26
          const x1 = 48 + Math.cos(angle) * inner
          const y1 = 48 + Math.sin(angle) * inner
          const x2 = 48 + Math.cos(angle) * outer
          const y2 = 48 + Math.sin(angle) * outer
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={isMajor ? 'var(--accent)' : 'currentColor'}
              strokeOpacity={isMajor ? 0.78 : 0.35}
              strokeWidth={isMajor ? '1.35' : '1'}
              strokeLinecap="round"
            />
          )
        })}
        <circle cx="48" cy="48" r="10" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeWidth="1.35" />
        <circle cx="48" cy="48" r="3.5" fill="var(--accent)" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className="h-20 w-20 transition-transform duration-500 ease-out group-hover:scale-105"
      aria-hidden="true"
    >
      <rect
        x="30"
        y="22"
        width="44"
        height="54"
        rx="6"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        fill="var(--accent)"
        fillOpacity="0.04"
      />
      <rect
        x="20"
        y="16"
        width="44"
        height="54"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="currentColor"
        strokeOpacity="0.68"
        strokeWidth="1.25"
      />
      <rect x="28" y="25" width="20" height="4" rx="2" fill="var(--accent)" />
      <line x1="28" y1="37" x2="56" y2="37" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="45" x2="52" y2="45" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.25" strokeLinecap="round" />
      <line x1="28" y1="53" x2="46" y2="53" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}
