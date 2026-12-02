import { useId } from 'react'

/** Hand-painted truck-art band: chevrons + florals. Used as a section divider. */
export function TruckArtDivider({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`relative h-8 w-full overflow-hidden ${className}`} aria-hidden>
      <svg width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <pattern id={`chev-${id}`} width="28" height="32" patternUnits="userSpaceOnUse">
            <rect width="28" height="32" fill="#7A1F2B" />
            <path d="M0 0 L14 12 L28 0 L28 8 L14 20 L0 8Z" fill="#F2B705" />
            <path d="M0 14 L14 26 L28 14 L28 20 L14 32 L0 20Z" fill="#E8662A" />
          </pattern>
          <pattern id={`flower-${id}`} width="120" height="32" patternUnits="userSpaceOnUse">
            <g transform="translate(60 16)">
              {[0, 60, 120, 180, 240, 300].map((r) => (
                <ellipse key={r} rx="7" ry="3.4" cx="7" transform={`rotate(${r})`} fill="#F6EAD7" />
              ))}
              <circle r="4" fill="#7C9A2E" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#chev-${id})`} />
        <rect width="100%" height="100%" fill={`url(#flower-${id})`} />
      </svg>
      <div className="absolute inset-x-0 top-0 h-px bg-turmeric/70" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-turmeric/70" />
    </div>
  )
}

/** Small ornamental rule with a flower — a light-weight divider for inside cards. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-turmeric ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-turmeric/60" />
      <svg width="22" height="22" viewBox="-11 -11 22 22">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse key={r} rx="5" ry="2.4" cx="5" transform={`rotate(${r})`} fill="#E8662A" />
        ))}
        <circle r="2.6" fill="#F2B705" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-turmeric/60" />
    </div>
  )
}

/** Indian standard veg / non-veg marker. */
export function VegMark({ veg, size = 16 }: { veg: boolean; size?: number }) {
  const c = veg ? '#1E9E4A' : '#D23A2F'
  return (
    <span
      role="img"
      aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className="inline-flex shrink-0 items-center justify-center rounded-[3px] bg-white"
      style={{ width: size, height: size, border: `1.5px solid ${c}` }}
    >
      <span className="rounded-full" style={{ width: size * 0.5, height: size * 0.5, background: c }} />
    </span>
  )
}
