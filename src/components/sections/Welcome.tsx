import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../../data/site'
import { prefersReducedMotion } from '../../lib/tier'
import { Clock } from '../ui/Icons'
import { Flourish } from '../ui/TruckArt'

gsap.registerPlugin(ScrollTrigger)

const BADGES = [
  { title: 'All Day Breakfast', sub: 'Paranthas from sunrise to closing', icon: 'parantha' },
  { title: 'Fresh from the Tandoor', sub: 'Rotis slapped hot, every order', icon: 'tandoor' },
  { title: 'Open till 11:30 PM', sub: 'Late dinner on the highway', icon: 'clock' },
] as const

function BadgeIcon({ kind }: { kind: (typeof BADGES)[number]['icon'] }) {
  if (kind === 'clock') return <Clock size={26} />
  if (kind === 'tandoor')
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M6 21h12l1.5-9A6 6 0 0 0 16 7H8a6 6 0 0 0-3.5 5z" />
        <path d="M9 4c0-1 1-1 1-2M13 4c0-1 1-1 1-2" />
      </svg>
    )
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 10h.01M14 8h.01M15 14h.01M10 15h.01" strokeWidth="3" />
    </svg>
  )
}

/** SCENE 2 — welcomed inside. The camera walks past the counter while this card animates in. */
export default function Welcome() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return
    const ctx = gsap.context(() => {
      const trigger = { trigger: root.current, start: 'top 70%', once: true }
      gsap.from('[data-w="line"]', { scrollTrigger: trigger, y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('[data-w="badge"]', {
        scrollTrigger: { ...trigger, start: 'top 45%' },
        y: 50,
        opacity: 0,
        rotateX: -50,
        duration: 0.9,
        stagger: 0.14,
        ease: 'back.out(1.6)',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="welcome" ref={root} className="relative h-[230vh]" aria-labelledby="welcome-title">
      <div className="sticky top-0 flex h-[100svh] items-center px-4 sm:px-8">
        <div className="mx-auto flex w-full max-w-7xl justify-end">
          <div className="glass w-full max-w-lg rounded-3xl p-6 sm:p-9" style={{ perspective: 800 }}>
            <p data-w="line" className="font-gurmukhi text-2xl text-turmeric" lang="pa">
              {site.welcomeGurmukhi}
            </p>
            <h2 data-w="line" id="welcome-title" className="section-title mt-1">
              Aao ji, baitho!
            </h2>
            <p data-w="line" className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
              Pull up a charpai. At Saini Dhaba the tandoor never sleeps — authentic Punjabi food cooked the highway way,
              rotis straight off the fire, and paranthas served all day long with white butter and achar.
            </p>
            <p data-w="line" className="mt-3 inline-flex items-center gap-2 rounded-full bg-mustard/20 px-3 py-1 text-sm font-bold text-[#c6e07a]">
              Always offers all you can eat
            </p>
            <Flourish className="my-6" />
            <ul className="grid gap-3 sm:grid-cols-3">
              {BADGES.map((b) => (
                <li
                  key={b.title}
                  data-w="badge"
                  className="rounded-2xl border border-turmeric/25 bg-charcoal/50 p-4 text-center transition hover:-translate-y-1 hover:border-turmeric/70 hover:shadow-glow"
                >
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-turmeric/15 text-turmeric">
                    <BadgeIcon kind={b.icon} />
                  </span>
                  <p className="mt-2 font-display text-lg leading-tight">{b.title}</p>
                  <p className="mt-1 text-xs text-cream/65">{b.sub}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
