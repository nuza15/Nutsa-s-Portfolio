import { motion } from 'framer-motion'
import { Reveal, Spotlight, ease } from '../components/Motion'
import { SectionHead } from './About'
import { EXPERIENCE } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="section py-28 sm:py-36">
      <SectionHead index="03" label="Experience" title="My working *experience." />

      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div aria-hidden="true" />
        <div className="grid gap-4">
          {EXPERIENCE.map((e) => (
            <Reveal key={e.title} y={50}>
              <Spotlight className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[220px_1fr] lg:gap-12">
                <div className="flex items-start justify-between lg:flex-col lg:justify-start">
                  <motion.span
                    className="font-display text-[88px] leading-[.8] text-transparent [-webkit-text-stroke:1px_var(--color-rose)] sm:text-[112px]"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease, delay: 0.15 }}
                  >
                    {e.year}
                  </motion.span>
                  <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[.14em] text-muted lg:mt-6">{e.meta}</span>
                </div>
                <div>
                  <h3 className="text-4xl sm:text-5xl">{e.title}</h3>
                  <ul className="mt-7 grid gap-1">
                    {e.points.map((p, i) => (
                      <motion.li
                        key={i}
                        className="group grid grid-cols-[36px_1fr] gap-2 rounded-2xl px-3 py-3 text-muted transition-colors duration-300 hover:bg-ivory/[.04] hover:text-ivory"
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-30px' }}
                        transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.08 }}
                      >
                        <span className="pt-0.5 font-display text-lg text-rose/70 transition-colors group-hover:text-rose">0{i + 1}</span>
                        <span>{p}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
