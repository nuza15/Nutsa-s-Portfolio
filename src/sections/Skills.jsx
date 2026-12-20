import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, animate, motion, useInView } from 'framer-motion'
import { Reveal, Spotlight, ease } from '../components/Motion'
import { SectionHead } from './About'
import { LANGUAGES, PROGRAMMING } from '../data'

function CountUp({ to, run, className }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!run) return
    const c = animate(0, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) },
    })
    return () => c.stop()
  }, [run, to])
  return <span ref={ref} className={`tabular-nums ${className ?? ''}`}>0</span>
}

function SkillRow({ name, level, value, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.6, ease, delay: i * 0.04 }}
      className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-b border-line py-5 last:border-b-0"
    >
      <div className="flex items-baseline gap-4">
        <span className="text-xl transition-[color,transform] duration-300 group-hover:translate-x-1.5 group-hover:text-rose sm:text-2xl">{name}</span>
        <span className="text-xs uppercase tracking-[.14em] text-faint">{level}</span>
      </div>
      <span className="font-display text-3xl text-muted transition-colors duration-300 group-hover:text-ivory">
        <CountUp to={value} run={inView} />
        <span className="text-lg text-faint">%</span>
      </span>
      <div className="relative col-span-2 h-px bg-line">
        <motion.span
          className="absolute inset-y-[-1px] left-0 block bg-gradient-to-r from-rose-brand to-rose"
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : {}}
          transition={{ duration: 1.6, ease, delay: 0.1 + i * 0.04 }}
        >
          <span className="absolute -right-1 -top-[3px] size-2 rounded-full bg-rose shadow-[0_0_14px_3px_color-mix(in_srgb,_var(--color-rose)_60%,_transparent)]" />
        </motion.span>
      </div>
    </motion.li>
  )
}

function Ring({ name, level, value, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const r = 42
  return (
    <div ref={ref} className="group flex flex-col items-center text-center">
      <div className="relative size-28 sm:size-32">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--color-line)" strokeWidth="3" />
          <motion.circle
            cx="50" cy="50" r={r} fill="none" stroke="url(#ring)" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: value / 100 } : {}}
            transition={{ duration: 1.8, ease, delay: 0.2 + i * 0.12 }}
          />
          <defs>
            <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--color-rose-brand)" />
              <stop offset="1" stopColor="var(--color-rose)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 grid place-items-center transition-transform duration-500 group-hover:scale-110">
          <span className="font-display text-3xl">
            <CountUp to={value} run={inView} />
            <span className="text-base text-faint">%</span>
          </span>
        </div>
      </div>
      <p className="mt-4 text-lg">{name}</p>
      <p className="text-xs uppercase tracking-[.14em] text-faint">{level}</p>
    </div>
  )
}

const FILTERS = ['All', 'Advanced', 'Intermediate', 'Fundamentals', 'Basics']

export default function Skills() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? PROGRAMMING : PROGRAMMING.filter((s) => s.level === filter)

  return (
    <section id="skills" className="relative bg-night-2/60 py-28 sm:py-36">
      <div className="section">
        <SectionHead index="02" label="Skills" title="The tools I *work *with." />

        <div className="grid gap-12 md:grid-cols-[200px_1fr]">
          <Reveal className="md:sticky md:top-28 md:self-start">
            <p className="mb-4 text-lg">Programming</p>
            <LayoutGroup id="filters">
              <div role="tablist" aria-label="Filter by level" className="flex flex-wrap gap-1.5 md:flex-col md:items-start">
                {FILTERS.map((f) => {
                  const n = f === 'All' ? PROGRAMMING.length : PROGRAMMING.filter((s) => s.level === f).length
                  return (
                    <button
                      key={f}
                      role="tab"
                      aria-selected={filter === f}
                      onClick={() => setFilter(f)}
                      className={`relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] transition-colors duration-300 ${
                        filter === f ? 'text-night' : 'text-muted hover:text-ivory'
                      }`}
                    >
                      {filter === f && (
                        <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ivory" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                      )}
                      <span className="relative">{f}</span>
                      <span className={`relative text-xs ${filter === f ? 'text-night/60' : 'text-faint'}`}>{n}</span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
          </Reveal>

          <motion.ul layout className="border-t border-line">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((s, i) => <SkillRow key={s.name} {...s} i={i} />)}
            </AnimatePresence>
          </motion.ul>
        </div>

        <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
          <Reveal as="p" className="text-lg">Languages</Reveal>
          <Reveal y={40}>
            <Spotlight className="grid grid-cols-2 gap-y-10 px-6 py-10 sm:grid-cols-4">
              {LANGUAGES.map((l, i) => <Ring key={l.name} {...l} i={i} />)}
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
