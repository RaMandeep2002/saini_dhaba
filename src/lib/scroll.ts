import type Lenis from 'lenis'
import { prefersReducedMotion } from './tier'

let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => (lenis = l)
export const getLenis = () => lenis

/** Scroll to a section id, via Lenis when active. Moves focus for keyboard/screen-reader users. */
export function scrollToId(id: string, opts: { immediate?: boolean } = {}) {
  const el = document.getElementById(id)
  if (!el) return
  const immediate = opts.immediate || prefersReducedMotion()
  if (lenis) lenis.scrollTo(el, { immediate, duration: immediate ? 0 : 1.6, offset: 0 })
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
  window.setTimeout(() => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }, immediate ? 0 : 900)
}
