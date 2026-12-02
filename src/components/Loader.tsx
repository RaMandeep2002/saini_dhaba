import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../store/app'
import { site } from '../data/site'

/** Themed loading screen: a roti spinning on a tawa with a % counter. */
export default function Loader() {
  const { tier, fontsReady, sceneMounted, sceneReady, introDone, set } = useApp()
  const [shown, setShown] = useState(0)
  const shownRef = useRef(0)

  const target = tier === 'static' ? (fontsReady ? 100 : 40) : (fontsReady ? 30 : 10) + (sceneMounted ? 30 : 0) + (sceneReady ? 40 : 0)

  useEffect(() => {
    let raf = 0
    const step = () => {
      const cur = shownRef.current
      // creep toward the target, and keep crawling slowly so it never feels stuck
      const goal = Math.max(target, Math.min(95, cur + 0.08))
      const next = cur + (goal - cur) * 0.08
      shownRef.current = target >= 100 && goal - next < 0.6 ? 100 : next
      setShown(shownRef.current)
      if (shownRef.current < 100) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target])

  useEffect(() => {
    if (shown >= 100 && !introDone) {
      const t = window.setTimeout(() => set({ introDone: true }), 350)
      return () => clearTimeout(t)
    }
  }, [shown, introDone, set])

  // failsafe: never trap a visitor behind the loader
  useEffect(() => {
    const t = window.setTimeout(() => set({ introDone: true }), 12000)
    return () => clearTimeout(t)
  }, [set])

  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          role="status"
          aria-live="polite"
          aria-label={`Loading Saini Dhaba, ${Math.round(shown)} percent`}
        >
          <div className="relative h-44 w-44">
            {/* fire glow */}
            <div className="absolute inset-x-6 bottom-0 h-10 rounded-full bg-tandoor/60 blur-2xl" />
            {/* tawa */}
            <div
              className="absolute inset-2 rounded-full"
              style={{
                background: 'radial-gradient(circle at 40% 35%, #4a4a4a, #161616 60%, #0b0b0b)',
                boxShadow: '0 0 0 6px #222, 0 18px 40px -10px rgba(0,0,0,.8)',
              }}
            />
            {/* roti */}
            <div
              className="absolute inset-7 rounded-full"
              style={{
                animation: 'spin-roti 2.6s linear infinite',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(122,58,20,.7) 0 6%, transparent 7%), radial-gradient(circle at 65% 55%, rgba(122,58,20,.65) 0 5%, transparent 6%), radial-gradient(circle at 45% 72%, rgba(122,58,20,.55) 0 4%, transparent 5%), radial-gradient(circle at 70% 28%, rgba(122,58,20,.5) 0 3%, transparent 4%), radial-gradient(circle, #e7b46a, #d29a4c 70%, #b57a35)',
                boxShadow: 'inset 0 0 18px rgba(90,40,10,.45)',
              }}
            />
          </div>
          <p className="mt-8 font-display text-5xl tabular-nums text-turmeric" aria-hidden>
            {Math.round(shown)}%
          </p>
          <p className="mt-2 font-gurmukhi text-lg text-cream/80" lang="pa">
            {site.welcomeGurmukhi}
          </p>
          <p className="mt-1 text-sm text-cream/50">Garam rotiyan aa rahi hain…</p>
          <button
            className="mt-8 text-xs text-cream/40 underline-offset-4 hover:text-cream hover:underline"
            onClick={() => set({ introDone: true })}
          >
            Skip loading
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
