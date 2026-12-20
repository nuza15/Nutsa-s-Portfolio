import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { NAV } from '../data'
import { ease } from './Motion'

function Brand() {
  const letters = 'Razmadze'.split('')
  return (
    <Link to="/" className="group font-serif text-[26px] font-semibold tracking-[.01em] whitespace-nowrap no-underline" aria-label="Nutsa Razmadze, home">
      <motion.span initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }} className="inline-block">
        Nutsa
      </motion.span>{' '}
      <span className="italic text-rose">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            className="inline-block transition-transform duration-300 group-hover:-translate-y-1"
            style={{ transitionDelay: `${i * 25}ms` }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.04 }}
          >
            {l}
          </motion.span>
        ))}
      </span>
    </Link>
  )
}

export default function Header() {
    const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 20)
    setHidden(y > 160 && y > prev && !open)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : 0 }}
        transition={{ duration: 0.4, ease }}
        className={`sticky top-0 ${open ? "z-[70]" : "z-50"} transition-[background,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? 'bg-ivory/75 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : ''
        }`}
      >
        <div className={`mx-auto flex w-full max-w-[1120px] items-center justify-between gap-6 px-5 transition-[padding] duration-500 sm:px-8 ${scrolled ? 'py-4' : 'py-7'}`}>
          <Brand />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-9">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.07 }}
                >
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      `group relative block py-1.5 text-[13px] font-medium uppercase tracking-[.14em] no-underline transition-colors duration-300 ${
                        isActive ? 'text-ink' : 'text-muted hover:text-ink'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-rose/50 transition-transform duration-300 group-hover:scale-x-100" />
                        {isActive && (
                          <motion.span
                            layoutId="nav-underline"
                            className="absolute inset-x-0 bottom-0 h-px bg-rose"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative z-[70] grid size-11 place-items-center rounded-full border border-line bg-paper md:hidden"
          >
            <span className="relative block h-3 w-5">
              <motion.span className="absolute left-0 top-0 h-px w-5 bg-ink" animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
              <motion.span className="absolute left-0 top-1.5 h-px w-5 bg-ink" animate={{ opacity: open ? 0 : 1, x: open ? 10 : 0 }} />
              <motion.span className="absolute left-0 top-3 h-px w-5 bg-ink" animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[65] flex flex-col justify-center bg-ivory/95 px-8 backdrop-blur-lg md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 42px) 46px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 42px) 46px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 42px) 46px)' }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="eyebrow">Menu</p>
            <ul className="space-y-2">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.06 }}
                >
                  <NavLink
                    to={item.to}
                    end
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `font-serif text-5xl no-underline ${isActive ? 'italic text-rose' : 'text-ink'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
