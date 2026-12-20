import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Background from './components/Background'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import { ease } from './components/Motion'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Experience from './pages/Experience'
import Contact from './pages/Contact'

const TITLES = {
  '/': 'Nutsa Razmadze — Portfolio',
  '/about': 'About — Nutsa Razmadze',
  '/skills': 'Skills — Nutsa Razmadze',
  '/experience': 'Experience — Nutsa Razmadze',
  '/contact': 'Contact — Nutsa Razmadze',
}

function Page({ children }) {
  return (
    <motion.main
      className="flex-1 pb-24 pt-8 sm:pt-10"
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
      transition={{ duration: 0.55, ease }}
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">{children}</div>
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    document.title = TITLES[location.pathname] ?? TITLES['/']
  }, [location.pathname])

  return (
    // reducedMotion="user": visitors who ask their OS for less motion get a calm site
    <MotionConfig reducedMotion="user">
      <Background />
      <ScrollProgress />
      <Cursor />
      <div className="flex min-h-svh flex-col">
        <Header />
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Home /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/skills" element={<Page><Skills /></Page>} />
            <Route path="/experience" element={<Page><Experience /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
            <Route path="*" element={<Page><Home /></Page>} />
          </Routes>
        </AnimatePresence>
        <Footer />
      </div>
    </MotionConfig>
  )
}
