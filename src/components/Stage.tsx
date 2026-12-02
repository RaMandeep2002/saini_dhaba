import { lazy, Suspense, useEffect } from 'react'
import { useApp } from '../store/app'
import ParallaxFallback from './ParallaxFallback'

const Experience = lazy(() => import('../three/Experience'))

/**
 * Fixed background stage behind the page. Renders the 3D world (high/low tiers) or the
 * 2.5D illustration (static tier), and pauses rendering while opaque sections cover it.
 */
export default function Stage() {
  const tier = useApp((s) => s.tier)
  const fontsReady = useApp((s) => s.fontsReady)
  const set = useApp((s) => s.set)

  useEffect(() => {
    const ids = ['top', 'welcome', 'visit']
    const visible = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)))
        set({ canvasActive: visible.size > 0 })
      },
      { rootMargin: '10% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [set])

  if (tier === 'static') return <ParallaxFallback />
  // wait for fonts so the canvas-painted signs use the real typefaces
  if (!fontsReady) return null
  return (
    <Suspense fallback={null}>
      <Experience />
    </Suspense>
  )
}
