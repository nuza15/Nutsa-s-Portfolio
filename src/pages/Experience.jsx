import { motion } from 'framer-motion'
import { AnimatedHeading, Reveal, ease } from '../components/Motion'
import { EXPERIENCE } from '../data'

function Entry({ year, title, meta, points }) {
  return (
    <article className="relative grid gap-4 py-12 pl-8 md:grid-cols-[180px_1fr] md:gap-12 md:pl-12">
      {/* timeline node */}
      <span aria-hidden="true" className="absolute left-0 top-[58px] -translate-x-1/2">
        <motion.span
          className="relative block size-3.5 rounded-full border-2 border-rose bg-paper"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.3 }}
        />
        <span className="absolute inset-0 animate-ping rounded-full bg-rose/40" />
      </span>

      <motion.div
        className="font-serif text-[44px] italic leading-none text-rose"
        initial={{ opacity: 0, y: 30, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
      >
        {year}
      </motion.div>

      <div>
        <Reveal as="h3" delay={0.3} className="mb-1.5 text-[34px]">{title}</Reveal>
        <Reveal as="p" delay={0.35} className="mb-[26px] text-sm uppercase tracking-[.12em] text-muted">{meta}</Reveal>
        <ul className="grid gap-3.5">
          {points.map((p, i) => (
            <motion.li
              key={i}
              className="group relative pl-7 text-[#4a3f42] transition-colors duration-300 hover:text-ink"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.7, ease, delay: 0.4 + i * 0.1 }}
            >
              <motion.span
                aria-hidden="true"
                className="absolute left-0 top-[.78em] h-px w-3.5 origin-left bg-rose transition-[width] duration-300 group-hover:w-5"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.55 + i * 0.1 }}
              />
              {p}
            </motion.li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <>
      <header className="mb-16 max-w-[760px]">
        <Reveal as="p" className="eyebrow" y={12}>Experience</Reveal>
        <AnimatedHeading className="text-[clamp(48px,7vw,84px)]" parts={[['My working'], ['experience.', true]]} />
      </header>

      <div className="relative border-y border-line">
        {/* the timeline line draws itself in when it comes into view */}
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-px origin-top bg-rose"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease, delay: 0.2 }}
        />
        {EXPERIENCE.map((e) => <Entry key={e.title} {...e} />)}
      </div>

      <Reveal delay={0.3} className="mt-14 flex items-center gap-4 font-serif text-2xl italic text-muted">
        <motion.span
          aria-hidden="true"
          className="text-rose"
          animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
        >
          ✦
        </motion.span>
        More chapters coming soon.
      </Reveal>
    </>
  )
}
