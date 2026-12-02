import { memo, useRef } from 'react'
import type { MenuItem } from '../../data/menu'
import { rupee, useCart } from '../../store/cart'
import { Minus, Plus } from '../ui/Icons'
import { VegMark } from '../ui/TruckArt'

const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Menu item card that tilts in 3D toward the cursor. */
function MenuCard({ item }: { item: MenuItem }) {
  const ref = useRef<HTMLElement>(null)
  const qty = useCart((s) => s.lines[item.id] ?? 0)
  const add = useCart((s) => s.add)
  const remove = useCart((s) => s.remove)

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || !canTilt()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateZ(6px)`
    el.style.setProperty('--gx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--gy', `${(y + 0.5) * 100}%`)
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 transition-[transform,border-color,box-shadow] duration-200 ease-out sm:p-5 ${
        item.special ? 'border-turmeric/50 bg-maroon/25' : 'border-cream/10 bg-white/[0.035]'
      } hover:border-turmeric/60 hover:shadow-ember`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(242,183,5,.12), transparent 55%)' }}
        aria-hidden
      />
      {item.special && (
        <span className="absolute right-3 top-3 rounded-full bg-turmeric px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-charcoal">
          ★ CHEF’S SPECIAL
        </span>
      )}
      <div className={`flex items-start gap-2.5 ${item.special ? 'pr-24' : ''}`}>
        <span className="mt-1">
          <VegMark veg={item.veg} size={14} />
        </span>
        <div>
          <h4 className="font-sans text-base font-bold leading-snug text-cream">{item.name}</h4>
          {item.serving && <p className="mt-0.5 text-xs font-semibold text-turmeric/90">{item.serving}</p>}
        </div>
      </div>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/65">{item.desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-display text-2xl text-turmeric">{rupee(item.price)}</span>
        {qty === 0 ? (
          <button
            onClick={() => add(item.id)}
            className="inline-flex items-center gap-1 rounded-full border border-turmeric/60 px-3 py-1.5 text-xs font-bold text-turmeric transition hover:bg-turmeric hover:text-charcoal"
            aria-label={`Add ${item.name} to plate`}
          >
            <Plus size={14} /> Add to plate
          </button>
        ) : (
          <div className="flex items-center gap-1 rounded-full bg-turmeric p-1 text-charcoal">
            <button onClick={() => remove(item.id)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-black/10" aria-label={`Remove one ${item.name}`}>
              <Minus size={14} />
            </button>
            <span className="min-w-5 text-center text-sm font-extrabold tabular-nums" aria-live="polite" aria-label={`${qty} on plate`}>
              {qty}
            </span>
            <button onClick={() => add(item.id)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-black/10" aria-label={`Add one more ${item.name}`}>
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </article>
  )
}

export default memo(MenuCard)
