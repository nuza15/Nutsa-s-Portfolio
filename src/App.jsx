import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Marquee from './components/Marquee'
import Footer from './components/Footer'
import Backdrop from './components/Backdrop'
import PalettePicker from './components/PalettePicker'
import { SHOW_PALETTE_PICKER } from './data'
import { startSmoothScroll } from './components/Smooth'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => startSmoothScroll(), [])

  return (
    // reducedMotion="user": visitors who ask their device for less motion get a calm site
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={done} />}</AnimatePresence>
      <Backdrop />
      <Cursor />
      <ScrollProgress />
      <Nav ready={!loading} />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      {SHOW_PALETTE_PICKER && !loading && <PalettePicker />}
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[250] opacity-[.06] mix-blend-overlay" />
    </MotionConfig>
  )
}
