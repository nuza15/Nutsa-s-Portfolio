import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PALETTES } from '../data'
import { ease } from './Motion'

const KEY = 'portfolio-palette-v2'
const read = () => {
  try { return localStorage.getItem(KEY) || PALETTES[0].id } catch { return PALETTES[0].id }
}

/** Floating button that switches between the colour palettes. */
export default function PalettePicker() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(read)

  useEffect(() => {
    const root = document.documentElement
    if (current === PALETTES[0].id) root.removeAttribute('data-palette')
    else root.setAttribute('data-palette', current)
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', PALETTES.find((p) => p.id === current)?.swatch[0] ?? '#0d120f')
    try { localStorage.setItem(KEY, current) } catch { /* private mode */ }
  }, [current])

  return (
    <div className="fixed bottom-4 right-4 z-[90] sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            id="palettes"
            className="absolute bottom-16 right-0 w-[280px] rounded-3xl border border-line bg-card/95 p-3 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.35, ease }}
          >
            <p className="px-2 pb-2 pt-1 text-xs uppercase tracking-[.16em] text-faint">Colour palette</p>
            <ul className="grid gap-1">
              {PALETTES.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setCurrent(p.id)}
                    aria-pressed={current === p.id}
                    className={`flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors ${current === p.id ? 'bg-ivory/10' : 'hover:bg-ivory/5'}`}
                  >
                    <span className="flex -space-x-1.5">
                      {p.swatch.map((c) => (
                        <span key={c} className="size-6 rounded-full border border-black/20 shadow-sm" style={{ background: c }} />
                      ))}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] leading-tight text-ivory">{p.name}</span>
                      <span className="block truncate text-xs text-faint">{p.note}</span>
                    </span>
                    {current === p.id && <span className="text-rose">●</span>}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="palettes"
        aria-label="Change colour palette"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="grid size-12 place-items-center rounded-full border border-line bg-card/90 shadow-xl backdrop-blur-xl"
      >
        <motion.span
          className="block size-6 rounded-full"
          style={{ background: 'conic-gradient(var(--color-rose), var(--color-rose-brand), var(--color-wine), var(--color-ivory), var(--color-rose))' }}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.6, ease }}
        />
      </motion.button>
    </div>
  )
}
