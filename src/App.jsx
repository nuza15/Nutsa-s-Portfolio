import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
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
import { jumpTo, startSmoothScroll } from './components/Smooth'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

// The gothic art page lives at #/art and loads only when someone opens it.
const ArtPage = lazy(() => import('./art/ArtPage'))
const isArt = () => window.location.hash.startsWith('#/art')

export default function App() {
  const [art, setArt] = useState(isArt)
  const [loading, setLoading] = useState(() => !isArt())
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    const onHash = () => {
      const a = isArt()
      setArt(a)
      // after the new page renders, land at the top of the art page, or at the section named in the hash
      setTimeout(() => jumpTo(a ? 'top' : window.location.hash.slice(1) || 'top'), 60)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (art) {
    return (
      <MotionConfig reducedMotion="user">
        <Cursor />
        <Suspense fallback={<div className="min-h-screen bg-[#0a0708]" />}>
          <ArtPage />
        </Suspense>
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[250] opacity-[.06] mix-blend-overlay" />
      </MotionConfig>
    )
  }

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
