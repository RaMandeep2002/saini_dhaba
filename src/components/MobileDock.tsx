import { links } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { useCart, cartSummary, rupee } from '../store/cart'
import { useApp } from '../store/app'
import { MenuIcon, Phone, Pin, Bag } from './ui/Icons'

/** Sticky bottom bar on phones: Call · Directions · Menu (+ plate when it has items). */
export default function MobileDock() {
  const lines = useCart((s) => s.lines)
  const { count, total } = cartSummary(lines)
  const set = useApp((s) => s.set)
  const item = 'flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-cream/85 active:text-turmeric'
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-50 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Quick actions"
    >
      {count > 0 && (
        <button
          onClick={() => set({ cartOpen: true })}
          className="mb-2 flex w-full items-center justify-between rounded-2xl bg-turmeric px-4 py-3 text-sm font-extrabold text-charcoal shadow-glow"
        >
          <span className="flex items-center gap-2">
            <Bag size={18} /> {count} on your plate
          </span>
          <span>{rupee(total)} →</span>
        </button>
      )}
      <div className="glass flex rounded-2xl">
        <a href={links.call} className={item}>
          <Phone size={20} /> Call
        </a>
        <a href={links.directions} target="_blank" rel="noreferrer" className={item}>
          <Pin size={20} /> Directions
        </a>
        <button onClick={() => scrollToId('menu')} className={item}>
          <MenuIcon size={20} /> Menu
        </button>
      </div>
    </nav>
  )
}
