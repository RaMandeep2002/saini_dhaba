import { useEffect, useMemo, useRef } from 'react'
import { story } from '../lib/story'
import { rng } from '../lib/rng'
import { prefersReducedMotion } from '../lib/tier'

/**
 * 2.5D illustrated version of the arrival scene for reduced-motion visitors and
 * devices without WebGL. Layers drift at different speeds as you scroll.
 */
export default function ParallaxFallback() {
  const far = useRef<SVGGElement>(null)
  const dhaba = useRef<SVGGElement>(null)
  const road = useRef<SVGGElement>(null)
  const truck = useRef<SVGGElement>(null)
  const stars = useMemo(() => {
    const r = rng(5)
    return Array.from({ length: 140 }, () => ({ x: r() * 1600, y: r() * 420, s: r() * 1.6 + 0.3, o: 0.3 + r() * 0.7 }))
  }, [])
  const bulbs = useMemo(() => Array.from({ length: 22 }, (_, i) => i), [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    let raf = 0
    const loop = () => {
      const h = Math.min(1, story.s)
      const out = Math.max(0, story.s - 5)
      const scale = 1 + h * 0.55 - out * 0.4
      if (dhaba.current) dhaba.current.setAttribute('transform', `translate(1220 560) scale(${scale}) translate(-1220 -560) translate(${-h * 120} 0)`)
      if (far.current) far.current.setAttribute('transform', `translate(0 ${h * 12})`)
      if (road.current) road.current.setAttribute('transform', `translate(0 ${(performance.now() / 20) % 60 * (1 - h)})`)
      if (truck.current) truck.current.setAttribute('transform', `translate(${h * 260} ${h * 80}) scale(${1 - h * 0.15})`)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
        <defs>
          <linearGradient id="pf-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#07061a" />
            <stop offset=".55" stopColor="#1B1A3A" />
            <stop offset="1" stopColor="#5b2337" />
          </linearGradient>
          <radialGradient id="pf-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#F2B705" stopOpacity=".55" />
            <stop offset="1" stopColor="#E8662A" stopOpacity="0" />
          </radialGradient>
          <filter id="pf-neon" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect width="1600" height="900" fill="url(#pf-sky)" />
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#F6EAD7" opacity={s.o} />
        ))}
        <circle cx="260" cy="150" r="38" fill="#F6EAD7" />
        <circle cx="260" cy="150" r="80" fill="#F6EAD7" opacity=".06" />

        <g ref={far}>
          <path d="M0 560 Q200 470 420 540 T860 520 T1300 530 T1600 500 V600 H0Z" fill="#14132b" />
          <rect y="560" width="1600" height="340" fill="#1a2012" />
          {/* mustard field rows */}
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${590 + i * 34} Q400 ${575 + i * 34} 800 ${588 + i * 34} T1600 ${584 + i * 34}`}
              stroke={i % 2 ? '#7C9A2E' : '#a88a12'}
              strokeOpacity={0.25 + i * 0.05}
              strokeWidth={6 + i * 2}
              fill="none"
            />
          ))}
        </g>

        {/* road */}
        <path d="M790 560 L810 560 L1250 900 L350 900Z" fill="#26252b" />
        <g ref={road}>
          {Array.from({ length: 8 }, (_, i) => {
            const y = 570 + i * 50
            const w = 2 + i * 1.6
            return <rect key={i} x={800 - w / 2} y={y} width={w} height={18 + i * 4} fill="#F2B705" opacity=".8" />
          })}
        </g>

        {/* dhaba */}
        <g ref={dhaba}>
          <ellipse cx="1220" cy="560" rx="320" ry="90" fill="url(#pf-glow)" />
          <rect x="1040" y="470" width="360" height="100" fill="#d9c4a0" />
          <rect x="1040" y="535" width="360" height="35" fill="#7A1F2B" />
          <rect x="1060" y="488" width="320" height="70" fill="#ffcf73" opacity=".85" />
          <path d="M1020 470 L1420 470 L1410 456 L1030 456Z" fill="#8a3b2a" />
          {[1050, 1170, 1290, 1390].map((x) => (
            <rect key={x} x={x} y="470" width="7" height="100" fill="#F2B705" />
          ))}
          <rect x="1090" y="404" width="260" height="46" rx="4" fill="#2a0b10" stroke="#F2B705" strokeWidth="2" />
          <text
            x="1220"
            y="438"
            textAnchor="middle"
            fontFamily="Yatra One, serif"
            fontSize="30"
            fill="#fff3c4"
            filter="url(#pf-neon)"
            className="flicker"
          >
            SAINI DHABA
          </text>
          <path d="M1030 474 Q1120 500 1220 482 T1410 474" stroke="#111" fill="none" />
          {bulbs.map((i) => {
            const t = i / (bulbs.length - 1)
            const x = 1030 + t * 380
            const y = 476 + Math.sin(t * Math.PI * 2) * 8 + 4
            return <circle key={i} cx={x} cy={y} r="2.6" fill={['#F2B705', '#E8662A', '#ff3b5c', '#7CDA4E'][i % 4]} />
          })}
          {/* tandoor */}
          <path d="M1000 572 L1006 548 Q1016 540 1026 548 L1032 572Z" fill="#a9643f" />
          <ellipse cx="1016" cy="546" rx="8" ry="2.5" fill="#ffb347" />
          {/* charpai */}
          <rect x="1150" y="575" width="60" height="6" fill="#b8894a" />
          <rect x="1152" y="581" width="3" height="10" fill="#6b3f22" />
          <rect x="1205" y="581" width="3" height="10" fill="#6b3f22" />
        </g>

        {/* our truck, from behind */}
        <g ref={truck}>
          <g transform="translate(560 640)">
            <rect x="0" y="0" width="200" height="170" rx="6" fill="#1f6f8b" />
            <rect x="0" y="0" width="200" height="16" fill="#F2B705" />
            <rect x="0" y="154" width="200" height="16" fill="#E8662A" />
            <text x="100" y="80" textAnchor="middle" fontFamily="Yatra One, serif" fontSize="24" fill="#F6EAD7">
              HORN OK
            </text>
            <text x="100" y="112" textAnchor="middle" fontFamily="Yatra One, serif" fontSize="24" fill="#F6EAD7">
              PLEASE
            </text>
            <rect x="8" y="175" width="26" height="10" fill="#ff3b2f" />
            <rect x="166" y="175" width="26" height="10" fill="#ff3b2f" />
            <rect x="-6" y="190" width="212" height="22" fill="#111" />
          </g>
        </g>
      </svg>
    </div>
  )
}
