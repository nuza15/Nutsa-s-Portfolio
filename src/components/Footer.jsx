import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { CV_URL } from '../data'
import Clock from './Clock'
import { scrollToId } from './Smooth'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-night/80 pt-14">
      <div className="section flex flex-wrap items-center justify-between gap-6 text-sm text-muted">
        <span>© {YEAR} Nutsa Razmadze</span>
        <span className="flex items-center gap-2">Tbilisi <Clock className="text-ivory" /></span>
        <div className="flex items-center gap-6">
          <a href={CV_URL} download className="transition-colors hover:text-rose">Download CV</a>
          <button type="button" onClick={() => scrollToId('top')} className="transition-colors hover:text-rose">
            Back to top ↑
          </button>
        </div>
      </div>
      <motion.p
        aria-hidden="true"
        style={{ y }}
        className="mt-10 select-none whitespace-nowrap text-center font-display text-[17.5vw] leading-[0.78] tracking-[-.03em] text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,_var(--color-ivory)_16%,_transparent)]"
      >
        Nutsa <em className="[-webkit-text-stroke:1px_color-mix(in_srgb,_var(--color-rose)_50%,_transparent)]">Razmadze</em>
      </motion.p>
    </footer>
  )
}
