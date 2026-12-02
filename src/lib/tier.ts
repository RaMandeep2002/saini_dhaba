export type Tier = 'high' | 'low' | 'static'

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * high   → full 3D scene with bloom, shadows-free but rich detail
 * low    → lighter 3D (phones, low-core / low-memory devices)
 * static → 2.5D parallax illustration (reduced motion or no WebGL)
 */
export function detectTier(): Tier {
  if (typeof window === 'undefined') return 'static'
  const params = new URLSearchParams(window.location.search)
  const forced = params.get('tier')
  if (forced === 'high' || forced === 'low' || forced === 'static') return forced
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'static'
  if (!hasWebGL()) return 'static'
  const nav = navigator as Navigator & { deviceMemory?: number }
  const coarse = window.matchMedia('(pointer: coarse)').matches
  const small = window.innerWidth < 768
  const weakCpu = (nav.hardwareConcurrency ?? 8) <= 4
  const lowMem = (nav.deviceMemory ?? 8) <= 4
  if ((coarse && small) || weakCpu || lowMem) return 'low'
  return 'high'
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
