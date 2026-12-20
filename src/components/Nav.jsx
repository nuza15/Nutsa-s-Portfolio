import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { CV_URL, NAV } from '../data'
import { Download } from './Icons'
import Logo from './Logo'
import { ease } from './Motion'
import { lockScroll, scrollToId } from './Smooth'

/** Tracks which section is in the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ['top', ...NAV.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export default function Nav({ ready }) {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 40))

  useEffect(() => { lockScroll(open) }, [open])

  const go = (id) => { setOpen(false); scrollToId(id) }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease, delay: 0.5 }}
      >
        <div
          className={`mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full border px-3 py-2 transition-[background-color,border-color,backdrop-filter] duration-500 sm:px-4 ${
            scrolled || open ? 'border-line bg-night/70 backdrop-blur-xl' : 'border-transparent'
          }`}
        >
          <button type="button" onClick={() => go('top')} className="group flex items-center gap-3 pl-0.5" aria-label="Nutsa Razmadze, back to top">
            <Logo size={42} />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-[15px] font-medium tracking-[-.01em]">
                Nutsa <span className="font-display text-[17px] italic text-rose">Razmadze</span>
              </span>
              <span className="mt-1 text-[10.5px] uppercase tracking-[.22em] text-faint transition-colors duration-300 group-hover:text-muted">Full-Stack · Tbilisi</span>
            </span>
          </button>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-ivory/[.03] p-1">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => go(n.id)}
                    className={`relative rounded-full px-4 py-1.5 text-[14px] transition-colors duration-300 ${
                      active === n.id ? 'text-night' : 'text-muted hover:text-ivory'
                    }`}
                    aria-current={active === n.id ? 'true' : undefined}
                  >
                    {active === n.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-ivory"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={CV_URL} download className="btn btn-primary hidden h-10 px-5 sm:inline-flex">
              <span>Download CV</span> <Download />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-2.5 w-4">
                <motion.span className="absolute left-0 top-0 h-px w-4 bg-ivory" animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} />
                <motion.span className="absolute bottom-0 left-0 h-px w-4 bg-ivory" animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-night px-6 pb-10 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
          >
            <ul className="border-t border-line">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.id}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.2 + i * 0.06 }}
                >
                  <button type="button" onClick={() => go(n.id)} className="flex w-full items-baseline justify-between py-4 text-left">
                    <span className="font-display text-5xl">{n.label}</span>
                    <span className="text-sm text-faint">0{i + 1}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href={CV_URL}
              download
              className="btn btn-primary mt-8 self-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span>Download CV</span> <Download />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
