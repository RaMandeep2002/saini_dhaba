import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { site, links } from '../../data/site'
import { scrollToId } from '../../lib/scroll'
import { Arrow, Phone, Star, MenuIcon, Bag } from '../ui/Icons'
import { useApp } from '../../store/app'
import { prefersReducedMotion } from '../../lib/tier'

function OrderOnline({ className }: { className: string }) {
  if (site.orderOnlineUrl)
    return (
      <a href={site.orderOnlineUrl} target="_blank" rel="noreferrer" className={className}>
        <Bag size={18} /> Order Online
      </a>
    )
  return (
    <button className={className} onClick={() => scrollToId('menu')}>
      <Bag size={18} /> Order Online
    </button>
  )
}

/** SCENE 1 — the arrival. A tall scroll track with a sticky viewport over the 3D drive. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const tier = useApp((s) => s.tier)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const cardOpacity = useTransform(scrollYProgress, [0, 0.16, 0.28, 0.78, 0.92], [1, 1, 0, 0, 1])
  const cardY = useTransform(scrollYProgress, [0, 0.28, 0.78, 0.92], [0, 30, 30, 0])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])
  const signOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.62, 0.72], [0, 1, 1, 0])
  const signX = useTransform(scrollYProgress, [0.1, 0.2], [40, 0])
  const [km, setKm] = useState('2.0')
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const k = Math.max(0, 2 * (1 - v / 0.66))
    setKm(k < 0.05 ? '0' : k.toFixed(1))
  })

  const isStatic = tier === 'static'

  return (
    <section id="top" ref={ref} className={`relative ${prefersReducedMotion() ? 'h-[180vh]' : 'h-[340vh]'}`} aria-label="Arrival at Saini Dhaba">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-end overflow-hidden px-4 pb-28 sm:px-8 md:pb-14">
        {/* soft vignette for legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />

        {/* green highway sign counting down */}
        <motion.div
          style={{ opacity: signOpacity, x: signX }}
          className="absolute right-4 top-24 rounded-lg border-[3px] border-white/90 bg-[#0d6b3a] px-5 py-3 text-white shadow-2xl sm:right-10"
          aria-hidden
        >
          <p className="text-[11px] font-bold tracking-[0.2em] text-white/80">NH · KHARAR–LANDRAN RD</p>
          <p className="mt-1 font-display text-2xl leading-none">Saini Dhaba</p>
          <p className="mt-1 flex items-center gap-2 text-lg font-bold tabular-nums">
            {km === '0' ? 'Aa gaye ji!' : `${km} km`} <Arrow size={18} className="rotate-[-35deg]" />
          </p>
        </motion.div>

        <motion.div style={{ opacity: cardOpacity, y: cardY }} className="relative mx-auto w-full max-w-7xl">
          <div className="max-w-xl">
            <p className="font-gurmukhi text-xl text-turmeric sm:text-2xl" lang="pa">
              {site.welcomeGurmukhi}
            </p>
            <h1 className="mt-1 font-display text-[3.4rem] leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(0,0,0,.6)] sm:text-7xl md:text-8xl">
              Saini <span className="neon-text">Dhaba</span>
            </h1>
            <p className="mt-3 text-xl font-semibold text-cream/90 sm:text-2xl">— {site.tagline}</p>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-cream/80">
              <span className="inline-flex items-center gap-1 text-turmeric">
                <Star size={16} /> {site.rating}
              </span>
              <span aria-hidden>·</span>
              <span>{site.reviewCount} Google reviews</span>
              <span aria-hidden>·</span>
              <span>{site.priceRange}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => scrollToId('menu')}>
                <MenuIcon size={18} /> View Menu
              </button>
              <OrderOnline className="btn-ember" />
              <a className="btn-ghost" href={links.call}>
                <Phone size={18} /> Call Now
              </a>
            </div>
          </div>
        </motion.div>

        {!isStatic && (
          <motion.div
            style={{ opacity: cueOpacity }}
            className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-bold tracking-[0.2em] text-cream/70 md:flex"
            aria-hidden
          >
            SCROLL TO PULL OVER
            <span className="h-10 w-px animate-pulse bg-gradient-to-b from-turmeric to-transparent" />
          </motion.div>
        )}

        <button
          onClick={() => scrollToId('menu', { immediate: true })}
          className="absolute bottom-28 right-4 rounded-full border border-cream/20 bg-charcoal/50 px-4 py-2 text-xs font-bold text-cream/80 backdrop-blur transition hover:border-turmeric hover:text-turmeric sm:right-8 md:bottom-8"
        >
          Skip intro → Menu
        </button>
      </div>
    </section>
  )
}
