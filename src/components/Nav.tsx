import { useEffect, useState } from 'react'
import { useApp } from '../store/app'
import { useCart, cartSummary } from '../store/cart'
import { scrollToId } from '../lib/scroll'
import { startAmbient, stopAmbient } from '../lib/audio'
import { Bag, Music, Sound } from './ui/Icons'

const LINKS = [
  ['dishes', 'Specials'],
  ['menu', 'Menu'],
  ['reviews', 'Reviews'],
  ['visit', 'Visit'],
] as const

export default function Nav() {
  const { soundOn, radioOpen, set } = useApp()
  const lines = useCart((s) => s.lines)
  const { count } = cartSummary(lines)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const toggleSound = () => {
    if (soundOn) stopAmbient()
    else startAmbient()
    set({ soundOn: !soundOn })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-charcoal/70 py-2 backdrop-blur-md' : 'py-4'
      }`}
    >
      <a
        href="#menu"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('menu', { immediate: true })
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-turmeric focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Skip to menu
      </a>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToId('top')
          }}
          className="group flex items-baseline gap-2"
        >
          <span className="font-display text-2xl text-turmeric drop-shadow-[0_0_12px_rgba(242,183,5,.45)]">Saini Dhaba</span>
          <span className="hidden font-gurmukhi text-sm text-cream/60 sm:inline" lang="pa">
            ਸੈਣੀ ਢਾਬਾ
          </span>
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(id)
                  }}
                  className="rounded-full px-3 py-2 text-sm font-semibold text-cream/80 transition hover:bg-cream/10 hover:text-cream"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleSound}
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-charcoal/40 text-cream/80 backdrop-blur transition hover:text-turmeric"
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient sound'}
            title={soundOn ? 'Sound on' : 'Sound off'}
          >
            <Sound on={soundOn} size={18} />
          </button>
          <button
            onClick={() => set({ radioOpen: !radioOpen })}
            className={`grid h-10 w-10 place-items-center rounded-full border backdrop-blur transition ${
              radioOpen ? 'border-turmeric bg-turmeric text-charcoal' : 'border-cream/15 bg-charcoal/40 text-cream/80 hover:text-turmeric'
            }`}
            aria-pressed={radioOpen}
            aria-label={radioOpen ? 'Hide Dhaba Radio' : 'Open Dhaba Radio (Punjabi music)'}
            title="Dhaba Radio"
          >
            <Music size={18} />
          </button>
          <button
            onClick={() => set({ cartOpen: true })}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-cream/15 bg-charcoal/40 text-cream/80 backdrop-blur transition hover:text-turmeric"
            aria-label={`Open your plate, ${count} item${count === 1 ? '' : 's'}`}
          >
            <Bag size={18} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-tandoor px-1 text-[11px] font-bold text-charcoal">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
