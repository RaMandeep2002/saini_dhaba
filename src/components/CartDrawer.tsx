import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../store/app'
import { useCart, cartSummary, rupee } from '../store/cart'
import { site, links } from '../data/site'
import { getLenis, scrollToId } from '../lib/scroll'
import { Close, Minus, Plus, Phone, WhatsApp } from './ui/Icons'
import { VegMark } from './ui/TruckArt'

/** "Your plate" mini-cart. Sends the order as a WhatsApp message or prompts a call. */
export default function CartDrawer() {
  const open = useApp((s) => s.cartOpen)
  const set = useApp((s) => s.set)
  const { lines, add, remove, clear } = useCart()
  const { rows, count, total } = cartSummary(lines)
  const panel = useRef<HTMLDivElement>(null)
  const close = () => set({ cartOpen: false })

  useEffect(() => {
    if (!open) return
    getLenis()?.stop()
    const prev = document.activeElement as HTMLElement | null
    panel.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('button, a[href]')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      getLenis()?.start()
      prev?.focus()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const message = [
    `Sat Sri Akal ${site.name}! I'd like to order:`,
    '',
    ...rows.map((r) => `${r.qty} × ${r.item.name} — ${rupee(r.qty * r.item.price)}`),
    '',
    `Total: ${rupee(total)}`,
    '',
    'Name:',
    'Pickup / dine-in time:',
  ].join('\n')

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="plate-title"
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col bg-charcoal shadow-2xl outline-none"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-cream/10 p-5">
              <div>
                <h2 id="plate-title" className="font-display text-3xl text-turmeric">
                  Your plate
                </h2>
                <p className="text-xs text-cream/50">{count === 0 ? 'Nothing yet — bhookh lagi hai?' : `${count} item${count > 1 ? 's' : ''}`}</p>
              </div>
              <button onClick={close} className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-turmeric hover:text-turmeric" aria-label="Close plate">
                <Close size={18} />
              </button>
            </div>

            <ul className="flex-1 space-y-3 overflow-y-auto p-5">
              {rows.length === 0 && (
                <li className="py-16 text-center">
                  <p className="text-cream/60">Your thali is empty.</p>
                  <button
                    className="btn-primary mt-5"
                    onClick={() => {
                      close()
                      scrollToId('menu')
                    }}
                  >
                    Browse the menu
                  </button>
                </li>
              )}
              {rows.map(({ item, qty }) => (
                <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-cream/10 bg-white/[0.03] p-3">
                  <VegMark veg={item.veg} size={14} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    <p className="text-xs text-cream/50">
                      {rupee(item.price)} × {qty}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-cream/15 p-1">
                    <button onClick={() => remove(item.id)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10" aria-label={`Remove one ${item.name}`}>
                      <Minus size={14} />
                    </button>
                    <span className="min-w-5 text-center text-sm font-bold tabular-nums">{qty}</span>
                    <button onClick={() => add(item.id)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10" aria-label={`Add one ${item.name}`}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="w-16 text-right font-bold tabular-nums text-turmeric">{rupee(item.price * qty)}</p>
                </li>
              ))}
            </ul>

            {rows.length > 0 && (
              <div className="space-y-3 border-t border-cream/10 p-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-cream/70">Total</span>
                  <span className="font-display text-4xl text-turmeric">{rupee(total)}</span>
                </div>
                <a className="btn-primary w-full" href={links.whatsapp(message)} target="_blank" rel="noreferrer">
                  <WhatsApp size={18} /> Send order on WhatsApp
                </a>
                <a className="btn-ghost w-full" href={links.call}>
                  <Phone size={18} /> Or call {site.phoneDisplay}
                </a>
                <button onClick={clear} className="w-full text-xs text-cream/45 hover:text-cream">
                  Clear plate
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
