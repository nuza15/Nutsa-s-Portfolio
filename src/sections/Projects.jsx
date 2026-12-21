import { motion } from 'framer-motion'
import { Magnetic, Reveal, Spotlight, ease } from '../components/Motion'
import { Arrow } from '../components/Icons'
import { SectionHead } from './About'
import { PROJECTS } from '../data'

/** A tiny, animated window that previews the Y2K site's look. */
function Y2KPreview() {
  const stars = [
    { l: '14%', t: '22%', d: 0 },
    { l: '82%', t: '18%', d: 0.6 },
    { l: '70%', t: '72%', d: 1.2 },
    { l: '22%', t: '78%', d: 1.8 },
  ]
  return (
    <div
      aria-hidden="true"
      className="relative min-h-[300px] overflow-hidden bg-[#0b0420] [perspective:600px] sm:min-h-[380px]"
    >
      {/* vaporwave sun and grid */}
      <div className="absolute left-1/2 top-[18%] size-40 -translate-x-1/2 rounded-full bg-[linear-gradient(#ffe14d,#ff2fb3_70%)] opacity-80 [mask-image:repeating-linear-gradient(#000_0_14px,transparent_14px_18px)] sm:size-52" />
      <motion.div
        className="absolute inset-x-[-50%] bottom-[-10%] h-[55%] origin-top [transform:rotateX(62deg)] bg-[linear-gradient(#22d3ff_1px,transparent_1px),linear-gradient(90deg,#22d3ff_1px,transparent_1px)] bg-[size:36px_36px] opacity-60"
        animate={{ backgroundPositionY: ['0px', '36px'] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
      {stars.map((s, i) => (
        <motion.span
          key={i}
          className="absolute text-xl text-[#c6ff3d]"
          style={{ left: s.l, top: s.t }}
          animate={{ scale: [0.4, 1.2, 0.4], rotate: [0, 90, 180], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: s.d }}
        >
          ✦
        </motion.span>
      ))}

      {/* the window */}
      <motion.div
        className="absolute left-1/2 top-1/2 w-[78%] max-w-[340px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md border-2 border-[#e9e9f2] bg-[#1a0b3d] shadow-[6px_6px_0_#ff2fb3] transition-transform duration-700 ease-[cubic-bezier(.22,.75,.2,1)] group-hover/proj:-rotate-2 group-hover/proj:scale-[1.04]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center justify-between bg-[linear-gradient(90deg,#2f5bff,#ff2fb3)] px-2.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-white">
          <span>NUTSA.EXE</span>
          <span className="flex gap-1">
            {['_', '□', '×'].map((c) => (
              <span key={c} className="grid size-4 place-items-center border border-white/80 bg-white/20 text-[9px] leading-none">{c}</span>
            ))}
          </span>
        </div>
        <div className="p-4">
          <p className="bg-[linear-gradient(90deg,#c6ff3d,#22d3ff,#ff2fb3,#c6ff3d)] bg-[length:200%_auto] bg-clip-text font-sans text-[32px] font-black leading-none tracking-tight text-transparent animate-[y2kshine_3s_linear_infinite] sm:text-[40px]">
            NUTSA OS
            <br />
            2000
          </p>
          <div className="mt-4 grid grid-cols-5 gap-1.5">
            {['#c96f4a', '#34d399', '#38bdf8', '#ff5a1f', '#2f5bff'].map((c, i) => (
              <motion.span
                key={c}
                className="aspect-[3/4] rounded-[3px] border border-white/40"
                style={{ background: `linear-gradient(135deg, ${c}, #ffffff55)` }}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-sm border border-white/40">
            <motion.div
              className="h-full bg-[repeating-linear-gradient(90deg,#c6ff3d_0_8px,transparent_8px_10px)]"
              animate={{ width: ['0%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section py-28 sm:py-36">
      <SectionHead index="04" label="Projects" title="Things I *built, *played with." />

      <div className="grid gap-12 md:grid-cols-[200px_1fr]">
        <div aria-hidden="true" />
        <div className="grid gap-4">
          {PROJECTS.map((p) => (
            <Reveal key={p.title} y={50}>
              <Spotlight className="group/proj grid overflow-hidden lg:grid-cols-[1.05fr_1fr]">
                <Y2KPreview />
                <div className="flex flex-col p-7 sm:p-10">
                  <span className="self-start rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[.14em] text-muted">{p.kind}</span>
                  <h3 className="mt-6 text-4xl sm:text-5xl">{p.title}</h3>
                  <p className="mt-5 text-muted">{p.blurb}</p>

                  <p className="label mt-8">{p.apps.length} apps inside</p>
                  <ul className="mt-3 grid gap-1">
                    {p.apps.map((a, i) => (
                      <motion.li
                        key={a}
                        className="grid grid-cols-[36px_1fr] gap-2 rounded-2xl px-3 py-2 text-muted transition-colors duration-300 hover:bg-ivory/[.04] hover:text-ivory"
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-30px' }}
                        transition={{ duration: 0.7, ease, delay: 0.2 + i * 0.07 }}
                      >
                        <span className="font-display text-lg text-rose/70">0{i + 1}</span>
                        <span>{a}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-full bg-ivory/[.05] px-3 py-1 text-xs text-muted">{t}</span>
                    ))}
                  </div>

                  <Magnetic className="mt-9 self-start">
                    <a href={p.href} target="_blank" rel="noreferrer" className="btn btn-primary">
                      <span>Open the site</span> <Arrow />
                    </a>
                  </Magnetic>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
