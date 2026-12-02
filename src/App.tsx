import { useEffect } from 'react'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useApp } from './store/app'
import { story } from './lib/story'
import { setAmbientMix } from './lib/audio'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Stage from './components/Stage'
import Hero from './components/sections/Hero'
import Welcome from './components/sections/Welcome'
import Dishes from './components/sections/Dishes'
import Menu from './components/sections/Menu'
import Reviews from './components/sections/Reviews'
import Visit from './components/sections/Visit'
import Footer from './components/Footer'
import MobileDock from './components/MobileDock'
import CartDrawer from './components/CartDrawer'
import DriveControls from './components/DriveControls'
import DhabaRadio from './components/DhabaRadio'

export default function App() {
  useSmoothScroll()
  const set = useApp((s) => s.set)
  const soundOn = useApp((s) => s.soundOn)

  useEffect(() => {
    const f = document.fonts
    Promise.all([f.load('40px "Yatra One"'), f.load('16px "Manrope Variable"'), f.load('20px "Baloo Paaji 2"', 'ਜੀ'), f.load('800 40px "Baloo Paaji 2"')])
      .catch(() => undefined)
      .then(() => f.ready)
      .then(() => set({ fontsReady: true }))
  }, [set])

  // crossfade highway hum → dhaba chatter as the story moves inside and back out
  useEffect(() => {
    if (!soundOn) return
    let raf = 0
    const loop = () => {
      const s = story.s
      const inside = s < 1 ? Math.max(0, (s - 0.55) / 0.45) : s < 5 ? 1 : 1 - (s - 5)
      setAmbientMix(inside)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [soundOn])

  return (
    <>
      <Loader />
      <Stage />
      <div className="grain" aria-hidden />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Welcome />
        <Dishes />
        <Menu />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileDock />
      <CartDrawer />
      <DriveControls />
      <DhabaRadio />
    </>
  )
}
