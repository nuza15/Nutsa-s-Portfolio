import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, animate, motion, useInView } from 'framer-motion'
import { AnimatedHeading, Reveal, Tilt, ease } from '../components/Motion'
import { LANGUAGES, PROGRAMMING } from '../data'

function CountUp({ to, run }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!run) return
    const c = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = `${Math.round(v)}%` },
    })
    return () => c.stop()
  }, [run, to])
  return <span ref={ref} className="tabular-nums">0%</span>
}

function SkillRow({ name, level, value, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      exit={{ opacity: 0, x: 16, transition: { duration: 0.2 } }}
      transition={{ duration: 0.6, ease, delay: i * 0.05 }}
      className="group -mx-3 rounded-xl px-3 py-2 transition-colors duration-300 hover:bg-rose-soft/40"
    >
      <div className="mb-[9px] flex items-baseline justify-between gap-3">
        <span className="font-medium transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-rose-deep">{name}</span>
        <span className="flex items-baseline gap-3 whitespace-nowrap text-xs uppercase tracking-[.12em] text-muted">
          <span className="font-serif text-base normal-case italic tracking-normal text-rose opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <CountUp to={value} run={inView} />
          </span>
          {level}
        </span>
      </div>
      <div className="relative h-[3px] overflow-hidden rounded-full bg-rose-soft transition-[height] duration-300 group-hover:h-[5px]">
        <motion.span
          className="absolute inset-y-0 left-0 block rounded-full bg-gradient-to-r from-rose-deep to-rose"
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.6, ease, delay: 0.15 + i * 0.05 }}
        >
          {/* shimmer */}
          <motion.span
            className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/70 to-transparent"
            initial={{ left: '-20%' }}
            animate={{ left: '120%' }}
            transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5 + i * 0.2, ease: 'easeInOut' }}
          />
        </motion.span>
      </div>
    </motion.li>
  )
}

const FILTERS = ['All', 'Advanced', 'Intermediate', 'Fundamentals', 'Basics']

export default function Skills() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? PROGRAMMING : PROGRAMMING.filter((s) => s.level === filter)

  return (
    <>
      <header className="mb-16 max-w-[760px]">
        <Reveal as="p" className="eyebrow" y={12}>My skills</Reveal>
        <AnimatedHeading className="text-[clamp(48px,7vw,84px)]" parts={[['The tools I'], ['work with.', true]]} />
      </header>

      <div className="grid items-start gap-10 md:grid-cols-[1.4fr_1fr] md:gap-8">
        <Reveal delay={0.25} y={40}>
          <Tilt max={4}>
            <section className="card">
              <h2 className="mb-5 text-[32px]">Programming Languages</h2>

              <LayoutGroup id="filters">
                <div role="tablist" aria-label="Filter by level" className="mb-6 flex flex-wrap gap-1 rounded-2xl sm:rounded-full border border-line bg-ivory/60 p-1">
                  {FILTERS.map((f) => (
                    <button
                      key={f}
                      role="tab"
                      aria-selected={filter === f}
                      onClick={() => setFilter(f)}
                      className={`relative rounded-full px-2.5 py-1.5 text-[11px] uppercase tracking-[.08em] transition-colors duration-300 ${
                        filter === f ? 'text-paper' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {filter === f && (
                        <motion.span
                          layoutId="filter-pill"
                          className="absolute inset-0 rounded-full bg-ink"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{f}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>

              <motion.ul layout className="grid gap-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {list.map((s, i) => <SkillRow key={s.name} {...s} i={i} />)}
                </AnimatePresence>
              </motion.ul>
            </section>
          </Tilt>
        </Reveal>

        <Reveal delay={0.4} y={40}>
          <Tilt max={5}>
            <section className="card">
              <h2 className="mb-7 text-[32px]">Languages</h2>
              <ul className="grid gap-3">
                {LANGUAGES.map((s, i) => <SkillRow key={s.name} {...s} i={i} />)}
              </ul>
            </section>
          </Tilt>
        </Reveal>
      </div>
    </>
  )
}
