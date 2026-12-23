import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './art.css'
import { ease } from '../components/Motion'
import { scrollToId } from '../components/Smooth'
import { useCanvas } from './useCanvas'
import { roseWindow } from './pieces/roseWindow'
import { mothChoir } from './pieces/mothChoir'
import { briar } from './pieces/briar'
import { stormGlass } from './pieces/stormGlass'
import { inkRequiem } from './pieces/inkRequiem'
import Sigil, { mottoFor } from './pieces/Sigil'
import ArchFrame, { Bats, TextRing } from './Frame'
import Atmosphere from './Atmosphere'
import { Corners, Ivy, LabelFrame, Lantern, Medallion, OrnamentDefs, Petals, SparkTrail, Web } from './Ornaments'
import Tarot from './Tarot'

const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Grenze+Gotisch:wght@400..700&display=swap'

const WORKS = [
  {
    n: 'I', id: 'rose-window', title: 'Rose Window', sketch: roseWindow, medium: 'Canvas 2D, radial symmetry',
    text: 'Stained glass that is lit by you. Your cursor is the sun: wherever it falls, the glass wakes up, and the rest sinks back into the dark.',
    hint: 'Move to light it. Click for a new window.', ring: 'ex umbra in lucem · out of the dark, into the light · ',
  },
  {
    n: 'II', id: 'moth-choir', title: 'The Moth Choir', sketch: mothChoir, medium: 'Canvas 2D, steering behaviours',
    text: 'Forty six moths that cannot stop circling a candle. Each one has its own orbit, wing beat and nerve. They follow the flame wherever you carry it.',
    hint: 'Carry the flame. Click to blow on it.', ring: 'all that burns is beautiful · tout ce qui brûle · ',
  },
  {
    n: 'III', id: 'briar', title: 'Sleeping Briar', sketch: briar, medium: 'Canvas 2D, growth on a noise field',
    text: 'Thorned stems climb out of the dark, reach toward your hand and end in roses that open petal by petal. The garden never stops growing.',
    hint: 'Hold still and they reach for you. Click to plant.', ring: 'sub rosa · every rose has its thorn · sub rosa · ',
  },
  {
    n: 'IV', id: 'storm-glass', title: 'Storm Glass', sketch: stormGlass, medium: 'Canvas 2D, layered compositing',
    text: 'A cathedral in a thunderstorm, seen through a window that keeps fogging up. Rain runs down the glass and clears its own little paths.',
    hint: 'Wipe the fog away. Click to call the lightning.', ring: 'fiat lux · let there be lightning · fiat lux · ',
  },
  {
    n: 'V', id: 'marginalia', title: 'Marginalia', sketch: inkRequiem, medium: 'Canvas 2D, curl noise',
    text: 'Ink and a little gold leaf drifting over old parchment on currents you cannot see. Nothing here is drawn twice.',
    hint: 'Your cursor is the quill. Click to drop ink.', ring: 'littera scripta manet · the written word remains · ',
  },
]

function Ornament({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 24" className={`mx-auto h-6 w-60 ${className}`} fill="none" stroke="#c9a14a" strokeOpacity=".7">
      <path d="M0 12H92M148 12H240" />
      <path d="M120 2 L128 12 L120 22 L112 12Z" fill="#8e1b22" fillOpacity=".8" />
      <path d="M92 12c6-8 14-8 20 0M128 12c6-8 14-8 20 0M92 12c6 8 14 8 20 0M128 12c6 8 14 8 20 0" />
      <circle cx="80" cy="12" r="2" fill="#c9a14a" /><circle cx="160" cy="12" r="2" fill="#c9a14a" />
    </svg>
  )
}

function Placard({ n, title, medium, text, hint, children, right }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.1, ease, delay: 0.15 }}
      className={`relative rounded-[4px] bg-[linear-gradient(160deg,rgba(18,10,13,.82),rgba(30,10,16,.6))] p-7 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)] backdrop-blur-[2px] sm:p-10 ${right ? 'lg:order-first lg:text-right' : ''}`}
    >
      <LabelFrame />
      <p className={`flex items-center gap-4 text-[15px] italic text-[#c9a14a] ${right ? 'lg:justify-end' : ''}`}>
        <span className="gothic text-[30px] not-italic text-[#b3242e]">{n}</span>
        <span aria-hidden="true" className="h-px w-14 bg-gradient-to-r from-[#c9a14a] to-transparent" />
        {medium}, 2026
      </p>
      <h2 className="gothic gilt engraved mt-4 text-[60px] leading-[.85] sm:text-[96px]">{title}</h2>
      <p className={`dropcap mt-8 max-w-md text-[21px] leading-[1.55] text-[#e9e1d3]/90 sm:text-[23px] ${right ? 'lg:ml-auto lg:text-left' : ''}`}>{text}</p>
      <p className={`mt-6 flex items-center gap-3 text-[18px] italic text-[#f3d98b]/80 ${right ? 'lg:justify-end' : ''}`}>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0 fill-[#b3242e]"><path d="M10 0l2.4 7.6L20 10l-7.6 2.4L10 20l-2.4-7.6L0 10l7.6-2.4z" /></svg>{hint}
      </p>
      <div className={`mt-8 flex flex-wrap gap-3 ${right ? 'lg:justify-end' : ''}`}>{children}</div>
    </motion.div>
  )
}

function Btn({ children, ...rest }) {
  return (
    <button type="button" className="rounded-full border border-[#c9a14a]/45 px-5 py-2.5 font-sans text-[13px] tracking-wide text-[#e9e1d3] transition-colors duration-300 hover:border-[#c9a14a] hover:bg-[#c9a14a] hover:text-[#0a0708]" {...rest}>
      {children}
    </button>
  )
}

const fullscreen = (el) => (document.fullscreenElement ? document.exitFullscreen() : el?.requestFullscreen?.())

/** Big outlined numeral drifting behind a section. */
function GhostNumeral({ n, right, target }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['25%', '-25%'])
  return (
    <motion.span aria-hidden="true" style={{ y }}
      className={`gothic outline-numeral pointer-events-none absolute top-[8%] select-none text-[44vw] leading-none lg:text-[30vw] ${right ? 'left-[-4%]' : 'right-[-4%]'}`}>
      {n}
    </motion.span>
  )
}

function Work({ w, i }) {
  const [canvas, api] = useCanvas(w.sketch, [])
  const frame = useRef(null)
  const sec = useRef(null)
  const right = i % 2 === 1
  return (
    <section ref={sec} id={w.id} aria-label={`${w.n}. ${w.title}`} className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:py-40">
      <GhostNumeral n={w.n} right={!right} target={sec} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 80, rotate: right ? 2 : -2 }}
        whileInView={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.6, ease }}
        className="relative mx-auto w-full max-w-[500px]"
      >
        <ArchFrame label={w.title} frameRef={frame} numeral={w.n}>
          <canvas ref={canvas} className="block h-full w-full touch-pan-y" data-cursor />
        </ArchFrame>
        <TextRing text={w.ring} className={`absolute top-[2%] size-28 sm:size-36 ${right ? '-left-6 sm:-left-14' : '-right-6 sm:-right-14'}`} />
      </motion.div>
      <Placard {...w} right={right}>
        <Btn onClick={() => api.current.reseed?.()}>New variation</Btn>
        <Btn onClick={() => api.current.save?.(`nocturne-${w.id}`)}>Save image</Btn>
        <Btn onClick={() => fullscreen(frame.current)}>Full view</Btn>
      </Placard>
    </section>
  )
}

function SigilWork() {
  const [name, setName] = useState('Nutsa Razmadze')
  const sigil = useRef(null)
  const frame = useRef(null)
  const sec = useRef(null)
  return (
    <section ref={sec} id="sigil" aria-label="VI. Sigil" className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:py-40">
      <GhostNumeral n="VI" target={sec} />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 60 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.4, ease }}
        className="relative mx-auto w-full max-w-[500px]"
      >
        <ArchFrame label="Sigil" frameRef={frame} numeral="VI">
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_60%,#2a0d14,#0a0708_70%)] px-2 pt-[24%]">
            <Sigil ref={sigil} name={name} />
          </div>
        </ArchFrame>
        <TextRing text="nomen est omen · the name is a sign · " className="absolute top-[2%] -right-6 size-28 sm:-right-14 sm:size-36" />
      </motion.div>
      <Placard
        n="VI" right title="Sigil" medium="SVG, generated from text"
        text="Write a name and it is sealed. The vowels and repeated letters fall away, the rest become points on the wheel, and one golden line joins them in order. Every name has its own seal."
        hint={mottoFor(name)}
      >
        <label className="flex w-full max-w-sm items-center gap-3 rounded-full border border-[#c9a14a]/45 py-1.5 pl-5 pr-1.5 lg:ml-auto">
          <span className="sr-only">Name for the sigil</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 24))}
            placeholder="Your name"
            className="min-w-0 flex-1 bg-transparent font-sans text-[15px] text-[#e9e1d3] outline-none placeholder:text-[#e9e1d3]/40"
          />
          <button type="button" onClick={() => sigil.current?.save()} className="rounded-full bg-[#c9a14a] px-4 py-2 font-sans text-[13px] text-[#0a0708] transition-colors hover:bg-[#f3d98b]">Save seal</button>
        </label>
        <Btn onClick={() => fullscreen(frame.current)}>Full view</Btn>
      </Placard>
    </section>
  )
}

function HeroRose() {
  const [canvas] = useCanvas(roseWindow, [])
  return (
    <motion.div aria-hidden="true" initial={{ opacity: 0, scale: 0.7, rotate: -20 }} animate={{ opacity: 0.5, scale: 1, rotate: 0 }} transition={{ duration: 3, ease, delay: 0.6 }}
      className="absolute left-1/2 top-[44%] aspect-square w-[min(118vw,820px)] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(circle,#000_38%,transparent_70%)]">
      <canvas ref={canvas} className="h-full w-full" />
    </motion.div>
  )
}

/** Opening hall: arches drawing themselves, candles, fog and the title. */
function Entrance() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const arches = [0, 1, 2, 3, 4, 5]
  const title = 'Nocturne'
  return (
    <header ref={ref} className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 pb-24 pt-28 text-center">
      {/* receding arches of a nave */}
      <motion.svg style={{ y }} aria-hidden="true" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="nv-glow" cx="50%" cy="58%" r="40%">
            <stop offset="0" stopColor="#8e1b22" stopOpacity=".45" />
            <stop offset="1" stopColor="#0a0708" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="800" fill="url(#nv-glow)" />
        {arches.map((k) => {
          const s = 1 - k * 0.15, w = 820 * s, h = 760 * s, x = 500 - w / 2, b = 800 - k * 34
          const d = `M${x} ${b}V${b - h * 0.55}C${x} ${b - h * 0.85} ${x + w * 0.25} ${b - h * 0.97} ${500} ${b - h}C${x + w * 0.75} ${b - h * 0.97} ${x + w} ${b - h * 0.85} ${x + w} ${b - h * 0.55}V${b}`
          return (
            <motion.path key={k} d={d} fill="none" stroke="#c9a14a" strokeOpacity={0.5 - k * 0.06} strokeWidth={1.4 - k * 0.12}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease, delay: 0.2 + k * 0.18 }} />
          )
        })}
      </motion.svg>

      {/* a real, living rose window behind the title */}
      <HeroRose />
      <Ivy className="left-0 top-0 w-[38vw] max-w-[300px]" />
      <Ivy className="right-0 top-0 w-[38vw] max-w-[300px]" flip />
      <Web className="left-0 top-0 w-[30vw] max-w-[170px] opacity-80" />
      <Web className="right-0 top-0 hidden w-[22vw] max-w-[150px] opacity-70 sm:block" flip />
      <Lantern className="left-[14%] hidden md:block" len={150} />
      <Lantern className="right-[14%] hidden md:block" len={110} delay={-2} />
      <Lantern className="left-[30%] hidden lg:block" len={60} delay={-1} />
      <Lantern className="right-[30%] hidden lg:block" len={190} delay={-3} />
      <Bats />

      {/* candles along the floor */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex items-end justify-between px-[6%]">
        {[64, 92, 50, 110, 70, 96, 58].map((h, i) => (
          <div key={i} className={`relative flex flex-col items-center ${i % 2 ? 'hidden sm:flex' : 'flex'}`}>
            <span className="absolute -top-12 size-24 rounded-full bg-[radial-gradient(circle,rgba(255,170,80,.35),transparent_65%)]" />
            <span className="candle-flame block h-6 w-2.5 rounded-[50%_50%_50%_50%/70%_70%_30%_30%] bg-[radial-gradient(ellipse_at_50%_80%,#fff7d6,#ffb347_45%,#e0561f_80%)]" style={{ animationDelay: `${i * 0.27}s` }} />
            <span className="block w-4 rounded-t-sm bg-[linear-gradient(90deg,#cfc3ad,#efe6d4_40%,#a99c86)]" style={{ height: h }} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="fog pointer-events-none absolute inset-x-[-10%] bottom-0 h-56" />
      {Array.from({ length: 18 }, (_, i) => (
        <span key={i} aria-hidden="true" className="mote absolute bottom-0 size-[3px] rounded-full bg-[#f3d98b]"
          style={{ left: `${(i * 53) % 100}%`, animationDuration: `${9 + (i % 5) * 2}s`, animationDelay: `${(i * 0.7) % 8}s` }} />
      ))}

      <motion.div style={{ opacity: fade }} className="relative z-10">
        <div aria-hidden="true" className="absolute inset-[-12%_-8%] -z-10 bg-[radial-gradient(ellipse_at_center,rgba(8,5,10,.82),rgba(8,5,10,.5)_45%,transparent_72%)]" />
        <motion.p initial={{ opacity: 0, letterSpacing: '0.6em' }} animate={{ opacity: 1, letterSpacing: '0.32em' }} transition={{ duration: 2, ease, delay: 0.4 }}
          className="text-[13px] uppercase text-[#c9a14a]">
          A gallery by Nutsa Razmadze
        </motion.p>
        <svg aria-hidden="true" viewBox="0 0 600 40" className="mx-auto mt-6 w-[min(86vw,560px)]">
          <g fill="none" stroke="url(#orn-gold)" strokeLinecap="round">
            <path d="M10 20H250M350 20H590" strokeWidth="1.2" />
            <path d="M250 20C262 4 280 4 290 14 282 22 272 16 276 10M350 20C338 4 320 4 310 14 318 22 328 16 324 10M250 20C262 36 280 36 290 26M350 20C338 36 320 36 310 26" strokeWidth="1.4" />
          </g>
          <path d="M300 6L307 20 300 34 293 20Z" fill="#b3242e" stroke="url(#orn-gold)" />
          <circle cx="10" cy="20" r="3" fill="url(#orn-gold)" /><circle cx="590" cy="20" r="3" fill="url(#orn-gold)" />
        </svg>
        <h1 className="gothic mt-2 text-[clamp(84px,19vw,230px)]" aria-label={title}>
          {[...title].map((c, i) => (
            <motion.span key={i} aria-hidden="true" className="gilt engraved inline-block"
              initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.6, ease, delay: 0.7 + i * 0.09 }}>
              {c}
            </motion.span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 1.7 }}
          className="mx-auto mt-6 max-w-xl text-[21px] italic leading-relaxed text-[#e9e1d3] [text-shadow:0_2px_12px_#000] sm:text-[24px]">
          Six living pictures, drawn by code in your browser as you watch. No two visits look the same. Touch them.
        </motion.p>
        <motion.a href="#rose-window" onClick={(e) => { e.preventDefault(); scrollToId('rose-window') }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 1 }}
          className="mt-12 inline-flex flex-col items-center gap-3 font-sans text-[12px] uppercase tracking-[.3em] text-[#e9e1d3]/70 transition-colors hover:text-[#c9a14a]">
          Enter the nave
          <motion.span aria-hidden="true" className="block h-12 w-px bg-gradient-to-b from-[#c9a14a] to-transparent" animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }} transition={{ duration: 2.2, repeat: Infinity }} />
        </motion.a>
      </motion.div>
    </header>
  )
}

function Marquee({ reverse }) {
  const words = ['Ars longa', 'Vita brevis', 'Memento lucis', 'Nocturne', 'Ex umbra in lucem']
  const row = [...words, ...words]
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-[#c9a14a]/25 py-6">
      <div className={`${reverse ? 'nocturne-marquee-rev' : 'nocturne-marquee'} flex w-max`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={i} className={`gothic flex items-center gap-10 pr-10 text-[44px] sm:text-[60px] ${reverse ? 'text-[#b3242e]' : 'gilt'}`}>
                {w}<span className="text-[22px] text-[#8e1b22]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ArtPage() {
  useEffect(() => {
    document.title = 'Nocturne, a gothic gallery by Nutsa Razmadze'
    if (!document.getElementById('nocturne-fonts')) {
      const l = document.createElement('link'); l.id = 'nocturne-fonts'; l.rel = 'stylesheet'; l.href = FONTS
      document.head.appendChild(l)
    }
    const prev = document.documentElement.style.background
    document.documentElement.style.background = '#0a0708'
    return () => { document.documentElement.style.background = prev; document.title = 'Nutsa Razmadze — Aspiring Full-Stack Developer' }
  }, [])

  return (
    <div className="nocturne relative min-h-screen overflow-x-clip">
      <Atmosphere />
      <OrnamentDefs />
      <Corners />
      <Petals />
      <SparkTrail />
      <nav aria-label="Gallery" className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 bg-gradient-to-b from-[#0a0708] to-transparent px-6 py-5 font-sans text-[13px] sm:px-16 sm:py-7">
        <a href="#projects" className="inline-flex items-center gap-2 rounded-full border border-[#c9a14a]/40 bg-[#0a0708]/60 px-4 py-2 text-[#e9e1d3] backdrop-blur transition-colors hover:border-[#c9a14a] hover:text-[#c9a14a]">
          <span aria-hidden="true">←</span> Portfolio
        </a>
        <span className="gothic hidden text-[24px] text-[#c9a14a] sm:block">Nocturne</span>
        <ol className="flex items-center gap-1">
          {[...WORKS.map((w) => [w.n, w.id, w.title]), ['VI', 'sigil', 'Sigil']].map(([n, id, t]) => (
            <li key={id}>
              <a href={`#${id}`} title={t} onClick={(e) => { e.preventDefault(); scrollToId(id) }}
                className="gothic grid h-8 min-w-8 place-items-center rounded-full px-1.5 text-[16px] text-[#e9e1d3]/70 transition-colors hover:bg-[#8e1b22] hover:text-[#e9e1d3]">
                {n}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Entrance />

      <div className="relative">
        <Ornament className="mt-10" />
        {WORKS.slice(0, 3).map((w, i) => (
          <div key={w.id}>{i > 0 && <Medallion />}<Work w={w} i={i} /></div>
        ))}
        <Marquee />
        <Tarot />
        <Marquee reverse />
        {WORKS.slice(3).map((w, i) => (
          <div key={w.id}>{i > 0 && <Medallion />}<Work w={w} i={i + 3} /></div>
        ))}
        <Medallion />
        <SigilWork />
      </div>

      <footer className="relative border-t border-[#c9a14a]/25 px-5 py-24 text-center sm:px-8">
        <Ornament />
        <h2 className="gothic gilt engraved mt-10 text-[64px] sm:text-[110px]">Colophon</h2>
        <p className="mx-auto mt-6 max-w-2xl text-[21px] leading-relaxed text-[#e9e1d3]/80">
          Every picture on this page is computed live: no images, no art libraries. Stained glass from symmetry, moths from steering forces,
          briars from noise, a storm from layered canvases, ink from curl noise and seals from the letters of a name.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2 font-sans text-[12px]">
          {['React 19', 'Canvas 2D', 'SVG', 'Perlin noise', 'Framer Motion', 'Tailwind CSS'].map((t) => (
            <li key={t} className="rounded-full border border-[#e9e1d3]/15 px-3 py-1 text-[#e9e1d3]/70">{t}</li>
          ))}
        </ul>
        <a href="#projects" className="mt-12 inline-flex items-center gap-2 rounded-full bg-[#c9a14a] px-7 py-3.5 font-sans text-[14px] text-[#0a0708] transition-colors hover:bg-[#f3d98b]">
          <span aria-hidden="true">←</span> Back to the portfolio
        </a>
        <p className="mt-16 font-sans text-[12px] text-[#e9e1d3]/40">© {new Date().getFullYear()} Nutsa Razmadze · Tbilisi</p>
      </footer>
    </div>
  )
}
