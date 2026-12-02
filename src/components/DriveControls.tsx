import { useCallback, useEffect, useRef, useState } from 'react'
import { useApp } from '../store/app'
import { getLenis } from '../lib/scroll'
import { honk, startMusic, stopMusic } from '../lib/audio'

/**
 * Truck "game controller".
 *   W  → drive forward (scroll down)
 *   S  → reverse       (scroll up)
 *   H  → horn
 *   M  → highway bhangra on/off
 * Works from the keyboard and from the on-screen pad (press & hold to drive).
 */

const MAX_SPEED = 1400 // px per second at full throttle
const ACCEL = 3.2 // how quickly throttle builds (per second)

const isTyping = (t: EventTarget | null) => {
  const el = t as HTMLElement | null
  if (!el) return false
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
}

export default function DriveControls() {
  const musicOn = useApp((s) => s.musicOn)
  const cartOpen = useApp((s) => s.cartOpen)
  const set = useApp((s) => s.set)

  const dir = useRef(0) // -1 reverse, 0 idle, 1 forward
  const held = useRef({ fwd: false, back: false })
  const [gear, setGear] = useState<'D' | 'R' | 'N'>('N')
  const [honking, setHonking] = useState(false)
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem('drivepad') !== 'closed'
    } catch {
      return true
    }
  })

  const syncDir = useCallback(() => {
    const { fwd, back } = held.current
    dir.current = fwd === back ? 0 : fwd ? 1 : -1
    setGear(dir.current === 1 ? 'D' : dir.current === -1 ? 'R' : 'N')
  }, [])

  const press = useCallback(
    (k: 'fwd' | 'back', down: boolean) => {
      held.current[k] = down
      syncDir()
    },
    [syncDir],
  )

  const blowHorn = useCallback(() => {
    honk()
    setHonking(true)
    window.setTimeout(() => setHonking(false), 900)
  }, [])

  const toggleMusic = useCallback(() => {
    const on = useApp.getState().musicOn
    if (on) stopMusic()
    else startMusic()
    set({ musicOn: !on })
  }, [set])

  // drive loop: throttle eases in/out so the truck doesn't jerk
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let throttle = 0
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const target = dir.current
      throttle += (target - throttle) * Math.min(1, ACCEL * dt * (target === 0 ? 2 : 1))
      if (Math.abs(throttle) < 0.01 && target === 0) throttle = 0
      if (throttle !== 0) {
        const dy = throttle * MAX_SPEED * dt
        const lenis = getLenis()
        if (lenis) lenis.scrollTo(lenis.targetScroll + dy, { programmatic: true })
        else window.scrollBy(0, dy)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  // keyboard
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target) || useApp.getState().cartOpen) return
      const k = e.key.toLowerCase()
      if (k === 'w') press('fwd', true)
      else if (k === 's') press('back', true)
      else if (k === 'h') {
        if (!e.repeat) blowHorn()
      } else if (k === 'm') {
        if (!e.repeat) toggleMusic()
      } else return
      e.preventDefault()
    }
    const up = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase()
      if (k === 'w') press('fwd', false)
      else if (k === 's') press('back', false)
    }
    const release = () => {
      held.current = { fwd: false, back: false }
      syncDir()
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', release)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', release)
    }
  }, [press, blowHorn, toggleMusic, syncDir])

  useEffect(() => {
    try {
      localStorage.setItem('drivepad', open ? 'open' : 'closed')
    } catch {
      /* storage unavailable */
    }
  }, [open])

  if (cartOpen) return null

  const hold = (k: 'fwd' | 'back') => ({
    onPointerDown: (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId)
      press(k, true)
    },
    onPointerUp: () => press(k, false),
    onPointerCancel: () => press(k, false),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  })

  const key =
    'grid h-11 w-11 select-none place-items-center rounded-xl border border-cream/15 bg-charcoal/60 font-display text-lg text-cream/85 transition active:scale-95 touch-none'
  const lit = 'border-turmeric bg-turmeric text-charcoal shadow-[0_0_18px_rgba(242,183,5,.55)]'

  if (!open)
    return (
      <button
        onClick={() => setOpen(true)}
        className="glass fixed bottom-24 right-3 z-40 rounded-full px-4 py-2 text-xs font-bold text-cream/80 hover:text-turmeric md:bottom-6 md:left-6 md:right-auto"
        aria-label="Show truck controls"
      >
        🚚 Drive
      </button>
    )

  return (
    <div
      className="glass fixed bottom-24 right-3 z-40 w-[184px] rounded-2xl p-3 md:bottom-6 md:left-6 md:right-auto"
      role="group"
      aria-label="Truck controls"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-cream/50">
          Gear <span className="ml-1 font-display text-sm text-turmeric">{gear}</span>
        </span>
        <button
          onClick={() => setOpen(false)}
          className="rounded-full px-1.5 text-cream/40 hover:text-cream"
          aria-label="Hide truck controls"
        >
          ×
        </button>
      </div>

      <div className="flex items-center gap-3">
        {/* throttle pad */}
        <div className="flex flex-col items-center gap-1.5">
          <button {...hold('fwd')} className={`${key} ${gear === 'D' ? lit : ''}`} aria-label="Drive forward (W)">
            W
          </button>
          <button {...hold('back')} className={`${key} ${gear === 'R' ? lit : ''}`} aria-label="Reverse (S)">
            S
          </button>
        </div>

        {/* horn + music */}
        <div className="flex flex-1 flex-col items-center gap-1.5">
          <button
            onClick={blowHorn}
            className={`grid h-16 w-16 place-items-center rounded-full border-2 border-tandoor bg-maroon/70 text-center font-display text-sm leading-none text-cream transition active:scale-95 ${
              honking ? 'scale-105 shadow-[0_0_24px_rgba(232,102,42,.8)]' : ''
            }`}
            aria-label="Horn (H)"
          >
            Horn
            <span className="block text-[10px] text-cream/60">H</span>
          </button>
          <button
            onClick={toggleMusic}
            aria-pressed={musicOn}
            className={`w-full rounded-full border px-2 py-1 text-[11px] font-bold transition ${
              musicOn ? 'border-turmeric bg-turmeric text-charcoal' : 'border-cream/15 text-cream/70 hover:text-turmeric'
            }`}
            aria-label="Toggle truck music (M)"
          >
            ♪ {musicOn ? 'Music on' : 'Music'} · M
          </button>
        </div>
      </div>

      <p className="mt-2 text-center text-[10px] text-cream/40">
        Hold W to drive · S to reverse
      </p>
      <span className="sr-only" aria-live="polite">
        {honking ? 'Pom pom!' : ''}
      </span>
    </div>
  )
}
