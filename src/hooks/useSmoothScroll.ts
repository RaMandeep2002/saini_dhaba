import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setLenis } from '../lib/scroll'
import { updateStory } from '../lib/story'
import { prefersReducedMotion } from '../lib/tier'

gsap.registerPlugin(ScrollTrigger)

/** Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger, plus the shared story value. */
export function useSmoothScroll() {
  useEffect(() => {
    const onScroll = () => updateStory()
    window.addEventListener('resize', onScroll)

    if (prefersReducedMotion()) {
      window.addEventListener('scroll', onScroll, { passive: true })
      updateStory()
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
      }
    }

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1.4 })
    setLenis(lenis)
    lenis.on('scroll', () => {
      ScrollTrigger.update()
      updateStory()
    })
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    updateStory()

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
