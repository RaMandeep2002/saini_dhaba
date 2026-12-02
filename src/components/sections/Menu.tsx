import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { menu } from '../../data/menu'
import { getLenis } from '../../lib/scroll'
import { prefersReducedMotion } from '../../lib/tier'
import Chalkboard from '../menu/Chalkboard'
import MenuCard from '../menu/MenuCard'
import { Search, Close } from '../ui/Icons'
import { VegMark, TruckArtDivider } from '../ui/TruckArt'

type Diet = 'all' | 'veg' | 'nonveg'

const STICKY_OFFSET = 150

/** SCENE 4 — the menu: chalkboard intro, then sticky tabs, search and veg filter. */
export default function Menu() {
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState<Diet>('all')
  const [activeCat, setActiveCat] = useState(menu[0].id)
  const q = useDeferredValue(query.trim().toLowerCase())
  const tabsRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () =>
      menu
        .map((c) => ({
          ...c,
          items: c.items.filter(
            (i) =>
              (diet === 'all' || (diet === 'veg' ? i.veg : !i.veg)) &&
              (!q || i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)),
          ),
        }))
        .filter((c) => c.items.length > 0),
    [q, diet],
  )
  const resultCount = filtered.reduce((a, c) => a + c.items.length, 0)

  // scroll-spy for the category tabs
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActiveCat(hit.target.getAttribute('data-cat')!)
      },
      { rootMargin: `-${STICKY_OFFSET}px 0px -60% 0px` },
    )
    document.querySelectorAll('[data-cat]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [filtered])

  // keep the active tab visible in the horizontal strip.
  // (scrolls only the strip — scrollIntoView() would also scroll the page and yank visitors to the menu on load)
  useEffect(() => {
    const strip = tabsRef.current
    const tab = strip?.querySelector<HTMLElement>(`[data-tab="${activeCat}"]`)
    if (!strip || !tab) return
    const left = tab.offsetLeft - strip.clientWidth / 2 + tab.offsetWidth / 2
    strip.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [activeCat])

  const jump = (id: string) => {
    const el = document.getElementById(`cat-${id}`)
    if (!el) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(el, { offset: -STICKY_OFFSET + 10, duration: 1.1 })
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - STICKY_OFFSET + 10, behavior: 'smooth' })
    setActiveCat(id)
  }

  return (
    <section id="menu" className="relative z-10 bg-charcoal pb-24 pt-16" aria-labelledby="menu-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="eyebrow">THE MENU</p>
        <h2 id="menu-title" className="section-title mt-2">
          Kya khaoge ji?
        </h2>
        <p className="mt-3 max-w-xl text-cream/70">
          From the tawa, the tandoor and the wok — prices in ₹. Tap <strong className="text-turmeric">Add to plate</strong> to build an order and send it on WhatsApp.
        </p>
      </div>

      <Chalkboard />

      {/* sticky controls */}
      <div className="sticky top-[56px] z-30 mt-4 border-y border-cream/10 bg-charcoal/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-8 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search the menu</span>
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cream/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search paneer, parantha, lassi…"
              className="w-full rounded-full border border-cream/15 bg-white/5 py-2.5 pl-10 pr-10 text-sm text-cream placeholder:text-cream/40 focus:border-turmeric focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream" aria-label="Clear search">
                <Close size={16} />
              </button>
            )}
          </label>
          <div role="radiogroup" aria-label="Diet filter" className="flex shrink-0 rounded-full border border-cream/15 bg-white/5 p-1">
            {(
              [
                ['all', 'All'],
                ['veg', 'Veg'],
                ['nonveg', 'Non-Veg'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                role="radio"
                aria-checked={diet === k}
                onClick={() => setDiet(k)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  diet === k ? 'bg-cream text-charcoal' : 'text-cream/75 hover:text-cream'
                }`}
              >
                {k !== 'all' && <VegMark veg={k === 'veg'} size={12} />}
                {label}
              </button>
            ))}
          </div>
        </div>
        <div ref={tabsRef} className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 sm:px-8" role="tablist" aria-label="Menu categories">
          {filtered.map((c) => (
            <button
              key={c.id}
              role="tab"
              data-tab={c.id}
              aria-selected={activeCat === c.id}
              onClick={() => jump(c.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                activeCat === c.id ? 'bg-turmeric text-charcoal shadow-glow' : 'bg-white/5 text-cream/70 hover:bg-white/10 hover:text-cream'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="sr-only" aria-live="polite">
          {resultCount} dishes shown
        </p>
        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-display text-3xl text-turmeric">Kuch nahi mila!</p>
            <p className="mt-2 text-cream/60">Nothing matches “{query}”. Try “paneer” or “roti”.</p>
          </div>
        )}
        {filtered.map((c) => (
          <div key={c.id} id={`cat-${c.id}`} data-cat={c.id} className="scroll-mt-40 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h3 className="font-display text-3xl text-cream sm:text-4xl">{c.name}</h3>
              <p className="text-sm italic text-cream/50">{c.blurb}</p>
            </div>
            <div className="mt-2 h-[3px] w-24 rounded-full bg-gradient-to-r from-turmeric via-tandoor to-maroon" aria-hidden />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.items.map((i) => (
                <MenuCard key={i.id} item={i} />
              ))}
            </div>
          </div>
        ))}
        <p className="mt-12 text-center text-xs text-cream/40">
          <VegMark veg size={10} /> Vegetarian &nbsp; <VegMark veg={false} size={10} /> Non-vegetarian · Prices in ₹
        </p>
      </div>
      <TruckArtDivider className="mt-20" />
    </section>
  )
}
