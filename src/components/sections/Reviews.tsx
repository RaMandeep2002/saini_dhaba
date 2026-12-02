import { useRef } from 'react'
import { motion } from 'framer-motion'
import { reviews } from '../../data/reviews'
import { site } from '../../data/site'
import { ChevronLeft, ChevronRight, Star } from '../ui/Icons'
import { Flourish } from '../ui/TruckArt'

/** SCENE 5 — rating summary + horizontally scrolling review cards. */
export default function Reviews() {
  const track = useRef<HTMLUListElement>(null)
  const scrollBy = (dir: number) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(420, el.clientWidth * 0.85), behavior: 'smooth' })
  }
  const full = Math.floor(site.rating)
  const frac = site.rating - full

  return (
    <section id="reviews" className="relative z-10 overflow-hidden bg-night py-24" aria-labelledby="reviews-title">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-tandoor/20 blur-3xl" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[320px_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }}>
          <p className="eyebrow">WHAT GUESTS SAY</p>
          <h2 id="reviews-title" className="section-title mt-2">
            Reviews
          </h2>
          <div className="glass mt-6 rounded-3xl p-6">
            <p className="font-display text-7xl leading-none text-turmeric">{site.rating}</p>
            <div className="mt-2 flex gap-1 text-turmeric" role="img" aria-label={`${site.rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="relative inline-block">
                  <Star size={22} filled={false} />
                  {(i < full || (i === full && frac > 0)) && (
                    <span className="absolute inset-0 overflow-hidden" style={{ width: i < full ? '100%' : `${frac * 100}%` }}>
                      <Star size={22} />
                    </span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-cream/75">from {site.reviewCount} Google reviews</p>
            <Flourish className="my-4" />
            <a
              className="btn-ghost w-full"
              href={site.socials.find((s) => s.icon === 'google')?.href}
              target="_blank"
              rel="noreferrer"
            >
              Read reviews on Google
            </a>
          </div>
        </motion.div>

        <div className="min-w-0">
          <div className="mb-4 flex items-center justify-end gap-2">
            <button onClick={() => scrollBy(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 hover:border-turmeric hover:text-turmeric" aria-label="Previous reviews">
              <ChevronLeft />
            </button>
            <button onClick={() => scrollBy(1)} className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 hover:border-turmeric hover:text-turmeric" aria-label="Next reviews">
              <ChevronRight />
            </button>
          </div>
          <ul
            ref={track}
            data-lenis-prevent-wheel
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            aria-label="Guest reviews"
            tabIndex={0}
          >
            {reviews.map((r, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass relative w-[85%] shrink-0 snap-start rounded-3xl p-6 sm:w-[360px]"
              >
                {r.placeholder && (
                  <span className="absolute right-4 top-4 rounded-full border border-dashed border-tandoor/70 px-2 py-0.5 text-[10px] font-bold tracking-wider text-tandoor">
                    PLACEHOLDER
                  </span>
                )}
                <div className="flex gap-0.5 text-turmeric" role="img" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <Star key={k} size={16} filled={k < r.rating} />
                  ))}
                </div>
                <p className="mt-4 font-display text-6xl leading-[0.4] text-turmeric/40" aria-hidden>
                  “
                </p>
                <p className="text-cream/85">{r.text}</p>
                <p className="mt-5 text-sm font-bold">
                  {r.author} <span className="font-normal text-cream/50">{r.when}</span>
                </p>
              </motion.li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-cream/45">
            These cards are placeholders — replace them in <code className="text-cream/70">src/data/reviews.ts</code> with real Google reviews.
          </p>
        </div>
      </div>
    </section>
  )
}
