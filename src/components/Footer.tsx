import { useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { site, links } from '../data/site'
import { honk } from '../lib/audio'
import { socialIcon } from './ui/Icons'
import { TruckArtDivider } from './ui/TruckArt'

/** Little painted truck — click it to honk. */
function HonkTruck() {
  const controls = useAnimationControls()
  const [honks, setHonks] = useState(0)
  const onClick = () => {
    honk()
    setHonks((h) => h + 1)
    void controls.start({ x: [0, -3, 3, -2, 2, 0], rotate: [0, -1, 1, 0], transition: { duration: 0.45 } })
  }
  return (
    <button onClick={onClick} className="group flex flex-col items-center gap-1" aria-label="Honk the truck horn">
      <motion.svg animate={controls} width="132" height="70" viewBox="0 0 132 70" aria-hidden>
        <rect x="2" y="8" width="78" height="44" rx="4" fill="#1f6f8b" />
        <rect x="2" y="8" width="78" height="6" fill="#F2B705" />
        <rect x="2" y="46" width="78" height="6" fill="#E8662A" />
        {[18, 41, 64].map((x) => (
          <g key={x} transform={`translate(${x} 30)`}>
            {[0, 60, 120, 180, 240, 300].map((r) => (
              <ellipse key={r} rx="5" ry="2.4" cx="5" transform={`rotate(${r})`} fill="#F6EAD7" />
            ))}
            <circle r="2.4" fill="#7A1F2B" />
          </g>
        ))}
        <path d="M82 20 h26 l14 16 v16 H82z" fill="#E8662A" />
        <path d="M88 24 h17 l9 11 H88z" fill="#20304a" />
        <rect x="80" y="14" width="30" height="5" rx="2" fill="#7A1F2B" />
        <circle cx="122" cy="44" r="2.5" fill="#fff3c4" />
        {[22, 60, 104].map((x) => (
          <g key={x}>
            <circle cx={x} cy="56" r="9" fill="#111" />
            <circle cx={x} cy="56" r="3.5" fill="#d7dbe0" />
          </g>
        ))}
      </motion.svg>
      <span className="font-display text-xl text-turmeric transition group-hover:scale-105">Horn OK Please 🚚</span>
      <span className="text-[11px] text-cream/40" aria-live="polite">
        {honks === 0 ? 'go on, give it a honk' : honks < 5 ? `Pom pom! ×${honks}` : 'Arre bas karo ji! 😄'}
      </span>
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="relative z-10 bg-charcoal pb-28 md:pb-10">
      <TruckArtDivider />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-12 sm:px-8 md:grid-cols-3 md:items-center">
        <div>
          <p className="font-display text-3xl text-turmeric">Saini Dhaba</p>
          <p className="mt-1 font-gurmukhi text-cream/60" lang="pa">
            ਸੈਣੀ ਢਾਬਾ · {site.welcomeGurmukhi}
          </p>
          <p className="mt-3 text-sm text-cream/60">
            {site.address.line1}, {site.address.line2}, {site.address.line3}
          </p>
          <p className="mt-1 text-sm text-cream/60">
            {site.hours} ·{' '}
            <a href={links.call} className="text-cream hover:text-turmeric">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="flex justify-center">
          <HonkTruck />
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <ul className="flex gap-2" aria-label="Social links">
            {site.socials.map((s) => {
              const Icon = socialIcon[s.icon]
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/75 transition hover:border-turmeric hover:text-turmeric"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="text-xs text-cream/40">© {new Date().getFullYear()} Saini Dhaba. Use dipper at night.</p>
        </div>
      </div>
    </footer>
  )
}
