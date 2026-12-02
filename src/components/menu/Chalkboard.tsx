import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { menu } from '../../data/menu'
import { useApp } from '../../store/app'

/**
 * The dhaba's hanging chalkboard menu. As you scroll it swings flat toward you,
 * then dissolves into the browsable 2D menu below.
 */
export default function Chalkboard() {
  const ref = useRef<HTMLDivElement>(null)
  const isStatic = useApp((s) => s.tier === 'static')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotateX = useTransform(scrollYProgress, [0, 0.45], [48, 0])
  const rotateZ = useTransform(scrollYProgress, [0, 0.45], [-4, 0])
  const scale = useTransform(scrollYProgress, [0, 0.45, 0.8], [0.78, 1, 1.12])
  const opacity = useTransform(scrollYProgress, [0.62, 0.85], [1, 0])

  return (
    <div ref={ref} className="relative mx-auto max-w-5xl px-4 pb-6 pt-10" style={{ perspective: 1200 }} aria-hidden>
      <motion.div
        style={isStatic ? undefined : { rotateX, rotateZ, scale, opacity, transformOrigin: '50% 0%' }}
        className="relative"
      >
        {/* rope */}
        <svg className="absolute -top-10 left-1/2 -translate-x-1/2" width="320" height="48" viewBox="0 0 320 48">
          <path d="M10 46 L160 4 L310 46" stroke="#b8894a" strokeWidth="3" fill="none" />
          <circle cx="160" cy="5" r="5" fill="#d7dbe0" />
        </svg>
        <div className="chalk relative rounded-xl border-[14px] border-[#7a4a26] p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,.8),inset_0_0_60px_rgba(0,0,0,.5)] sm:p-10">
          <p className="text-center font-display text-4xl text-turmeric sm:text-6xl" style={{ textShadow: '0 0 1px #F2B705' }}>
            Aaj ka Menu
          </p>
          <p className="mt-1 text-center font-gurmukhi text-lg text-cream/70" lang="pa">
            ਅੱਜ ਦਾ ਮੀਨੂ
          </p>
          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {menu.map((c) => (
              <p key={c.id} className="font-display text-base text-cream/85 sm:text-xl" style={{ opacity: 0.9 }}>
                ✦ {c.name}
                <span className="ml-1 font-sans text-xs text-cream/40">({c.items.length})</span>
              </p>
            ))}
          </div>
          <p className="mt-6 text-center font-display text-lg text-tandoor">~ Horn OK Please ~</p>
        </div>
      </motion.div>
    </div>
  )
}
