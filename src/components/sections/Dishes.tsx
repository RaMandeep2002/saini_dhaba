import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { findItem } from '../../data/menu'
import { rupee, useCart } from '../../store/cart'
import { useApp } from '../../store/app'
import { prefersReducedMotion } from '../../lib/tier'
import { ChevronLeft, ChevronRight, Plus } from '../ui/Icons'
import { VegMark, TruckArtDivider } from '../ui/TruckArt'

const LazySusan = lazy(() => import('../../three/dishes/LazySusan'))

/** Display titles for the carousel, mapped to real menu items (for price/veg/desc). */
const DISHES = [
  { title: 'Paneer Tikka', item: 'Paneer Tikka', plate: ['#f3d9a6', '#c94f2a'] },
  { title: 'Butter Chicken', item: 'Butter Chicken', plate: ['#d2561f', '#fff4e0'] },
  { title: 'Dal Makhani Tadka', item: 'Dal Makhani Tadka', plate: ['#5a2414', '#ffe08a'] },
  { title: 'Aloo Parantha with Curd & Achar', item: 'Two Aloo Paratha + Curd + Achar + 1 Tea', plate: ['#d99a46', '#fbf7ef'] },
  { title: 'Indian Saini Thali', item: 'Indian Saini Thali', plate: ['#e3a92b', '#6a8b2a'] },
  { title: 'Chilli Chicken', item: 'Chilli Chicken', plate: ['#6b1d12', '#2e8b3a'] },
].map((d) => ({ ...d, menu: findItem(d.item)! }))

const N = DISHES.length
const mod = (n: number) => ((n % N) + N) % N

/** SCENE 3 — signature dishes on a rotating lazy susan. Drag, swipe, arrow keys or buttons. */
export default function Dishes() {
  const tier = useApp((s) => s.tier)
  const add = useCart((s) => s.add)
  const pos = useRef(0)
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)
  const [hovering, setHovering] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; start: number } | null>(null)
  const use3D = tier !== 'static'

  const go = useCallback((delta: number) => {
    pos.current = Math.round(pos.current) + delta
    setActive(mod(pos.current))
  }, [])

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // gentle auto-rotate while visible & idle
  useEffect(() => {
    if (!inView || hovering || prefersReducedMotion()) return
    const t = window.setInterval(() => go(1), 4800)
    return () => clearInterval(t)
  }, [inView, hovering, go])

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: pos.current }
    ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return
    const w = wrap.current?.clientWidth ?? 800
    pos.current = drag.current.start - ((e.clientX - drag.current.x) / w) * 3
    const a = mod(Math.round(pos.current))
    if (a !== active) setActive(a)
  }
  const onUp = () => {
    if (!drag.current) return
    drag.current = null
    go(0)
  }

  const d = DISHES[active]

  return (
    <section id="dishes" className="relative z-10 bg-gradient-to-b from-transparent via-charcoal to-charcoal pt-24" aria-labelledby="dishes-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="eyebrow">CHEF’S TABLE</p>
        <h2 id="dishes-title" className="section-title mt-2">
          Signature dishes
        </h2>
        <p className="mt-3 max-w-xl text-cream/75">Give the lazy susan a spin — drag it, swipe it, or use the arrows.</p>
      </div>

      <div className="mx-auto mt-6 grid max-w-7xl items-center gap-6 px-4 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div
          ref={wrap}
          className="relative aspect-[4/3] w-full cursor-grab touch-pan-y select-none overflow-hidden rounded-[2rem] active:cursor-grabbing"
          style={{ background: 'radial-gradient(ellipse at 50% 55%, rgba(232,102,42,.25), rgba(27,26,58,.6) 55%, transparent 75%)' }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => {
            setHovering(false)
            onUp()
          }}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={`Signature dishes, showing ${d.title}. Use left and right arrow keys to rotate.`}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
        >
          {use3D ? (
            <Suspense fallback={<div className="grid h-full place-items-center text-cream/50">Plating up…</div>}>
              {inView || pos.current !== 0 ? <LazySusan pos={pos} active={active} running={inView} /> : null}
            </Suspense>
          ) : (
            <div className="grid h-full place-items-center">
              <div
                className="h-56 w-56 rounded-full border-8 border-[#d9dde2] shadow-ember"
                style={{ background: `radial-gradient(circle at 40% 40%, ${d.plate[1]} 0 12%, ${d.plate[0]} 13% 70%, #f4efe6 71%)` }}
                role="img"
                aria-label={d.title}
              />
            </div>
          )}
        </div>

        <div className="glass relative rounded-3xl p-6 sm:p-8" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <VegMark veg={d.menu.veg} />
                <span className="text-xs font-bold tracking-widest text-cream/60">{d.menu.veg ? 'VEG' : 'NON-VEG'}</span>
                {d.menu.special && (
                  <span className="ml-auto rounded-full bg-maroon px-2.5 py-1 text-[11px] font-bold text-turmeric">Chef’s Special</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{d.title}</h3>
              {d.menu.serving && <p className="mt-1 text-sm text-turmeric/90">{d.menu.serving}</p>}
              {d.title !== d.menu.name && <p className="mt-1 text-sm text-turmeric/90">Served as: {d.menu.name}</p>}
              <p className="mt-3 text-cream/80">{d.menu.desc}</p>
              <p className="mt-5 font-display text-4xl text-turmeric">{rupee(d.menu.price)}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 flex items-center gap-3">
            <button className="btn-primary" onClick={() => add(d.menu.id)}>
              <Plus size={16} /> Add to plate
            </button>
            <div className="ml-auto flex gap-2">
              <button className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 hover:border-turmeric hover:text-turmeric" onClick={() => go(-1)} aria-label="Previous dish">
                <ChevronLeft />
              </button>
              <button className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 hover:border-turmeric hover:text-turmeric" onClick={() => go(1)} aria-label="Next dish">
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="mt-5 flex justify-center gap-1.5" aria-hidden>
            {DISHES.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-turmeric' : 'w-1.5 bg-cream/30'}`} />
            ))}
          </div>
        </div>
      </div>
      <TruckArtDivider className="mt-20" />
    </section>
  )
}
