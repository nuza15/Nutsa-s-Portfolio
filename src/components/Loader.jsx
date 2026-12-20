import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ease } from './Motion'
import Logo from './Logo'

/** Short intro: a counter runs to 100, then the curtain lifts. */
export default function Loader({ onDone }) {
  const num = useRef(null)
  useEffect(() => {
    const start = performance.now()
    const total = 1100
    let id
    const tick = (t) => {
      const p = Math.min(1, (t - start) / total)
      const eased = 1 - Math.pow(1 - p, 3)
      if (num.current) num.current.textContent = String(Math.round(eased * 100)).padStart(3, '0')
      if (p < 1) id = requestAnimationFrame(tick)
      else onDone()
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-night p-6 sm:p-10"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.9, ease }}
    >
      <motion.div
        className="flex items-center justify-between text-sm text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span>Nutsa Razmadze</span>
        <span>Portfolio</span>
      </motion.div>
      <div className="flex items-end justify-between">
        <Logo size={120} className="sm:!size-[160px]" />
        <span ref={num} className="font-display text-[clamp(56px,10vw,140px)] leading-none tabular-nums text-ivory">000</span>
      </div>
    </motion.div>
  )
}
