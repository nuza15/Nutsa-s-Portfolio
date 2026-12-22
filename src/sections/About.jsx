import { HOBBY_ICONS, Paw } from '../components/Icons'
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal, ScrollLitText, SplitWords, Spotlight } from '../components/Motion'
import Clock from '../components/Clock'
import { HOBBIES, asset } from '../data'

function SectionHead({ index, label, title }) {
  return (
    <div className="mb-14 grid gap-6 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
      <Reveal className="label" y={10}>
        <span className="text-rose">{index}</span> {label}
      </Reveal>
      <SplitWords as="h2" text={title} className="text-[clamp(44px,6.4vw,96px)] leading-[0.95]" />
    </div>
  )
}
export { SectionHead }

/** Snowy: hover to zoom, click for a burst of hearts and paws. */
function SnowyCard() {
  const [bursts, setBursts] = useState([])
  const id = useRef(0)
  const burst = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX ? e.clientX - r.left : r.width / 2
    const y = e.clientY ? e.clientY - r.top : r.height / 2
    const items = Array.from({ length: 12 }, (_, k) => ({
      id: id.current++,
      x,
      y,
      dx: Math.cos((k / 12) * Math.PI * 2 + Math.random()) * (60 + Math.random() * 70),
      dy: Math.sin((k / 12) * Math.PI * 2 + Math.random()) * (60 + Math.random() * 70) - 50,
      char: k % 3 === 0 ? 'paw' : '♥',
      rot: Math.random() * 60 - 30,
    }))
    setBursts((b) => [...b, ...items])
    setTimeout(() => setBursts((b) => b.filter((p) => !items.includes(p))), 1300)
  }

  return (
    <Spotlight className="flex w-full flex-col">
      <div className="grid h-full gap-0 sm:grid-cols-[1fr_1.05fr]">
        <motion.button
          type="button"
          onClick={burst}
          aria-label="Give Snowy some love"
          className="group/snowy relative min-h-[320px] overflow-hidden bg-night/60"
          whileTap={{ scale: 0.98 }}
        >
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,color-mix(in_srgb,_var(--color-rose-brand)_35%,_transparent),transparent_65%)]" />
          <motion.span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 size-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-rose/40 sm:size-[270px]"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <img
            src={asset('imgs/snowy.png')}
            alt="Snowy the Maltese"
            className="absolute left-1/2 top-1/2 size-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover shadow-[0_30px_60px_-20px_rgb(0_0_0/.7)] transition-transform duration-[900ms] ease-[cubic-bezier(.22,.75,.2,1)] group-hover/snowy:scale-110 group-hover/snowy:-rotate-3 sm:size-[240px]"
          />
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-night/70 px-3 py-1 text-xs text-ivory backdrop-blur-md">
            Hover, or click me :p
          </span>
          <AnimatePresence>
            {bursts.map((p) => (
              <motion.span
                key={p.id}
                aria-hidden="true"
                className="pointer-events-none absolute text-2xl text-rose"
                style={{ left: p.x, top: p.y }}
                initial={{ x: '-50%', y: '-50%', scale: 0, opacity: 1 }}
                animate={{ x: `calc(-50% + ${p.dx}px)`, y: `calc(-50% + ${p.dy}px)`, scale: 1.25, opacity: 0, rotate: p.rot }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              >
                {p.char === 'paw' ? <Paw className="size-6" /> : p.char}
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.button>
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-9">
          <div>
            <p className="label mb-4">My family member</p>
            <h3 className="text-5xl">Meet <em className="text-rose">Snowy</em></h3>
            <p className="mt-1 text-sm text-faint">My child (dog)</p>
            <p className="mt-5 text-muted">
              Outside of tech, I’m a proud dog mom to a Maltese named Snowy, and a lifelong animal lover who has cared for everything from rabbits to hedgehogs.
            </p>
          </div>
          <blockquote className="border-l border-rose pl-4 font-display text-2xl italic leading-snug">
            “Basically, I'm the type of person who'd yell at you for yelling at a dog.”
          </blockquote>
        </div>
      </div>
    </Spotlight>
  )
}

function HobbiesCard() {
  const bounds = useRef(null)
  return (
    <Spotlight className="h-full p-7 sm:p-9">
      <p className="label mb-4">Hobbies</p>
      <h3 className="text-4xl">Away from the <em className="text-rose">keyboard</em></h3>
      <p className="mt-3 text-muted">
        When I’m not coding or learning something new, you’ll probably find me playing volleyball, knitting, playing video games, or on a spontaneous shopping trip.
      </p>
      <ul ref={bounds} className="relative mt-6 flex min-h-[64px] flex-wrap gap-2.5">
        {HOBBIES.map((h, i) => (
          <motion.li
            key={h.label}
            drag
            dragConstraints={bounds}
            dragElastic={0.4}
            whileDrag={{ scale: 1.08, rotate: -4, zIndex: 10 }}
            whileHover={{ y: -3 }}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 320, damping: 18, delay: i * 0.07 }}
            className="flex cursor-grab select-none items-center gap-2 rounded-full border border-line bg-night px-4 py-2 text-[14px] active:cursor-grabbing"
            data-cursor
          >
            {(() => { const I = HOBBY_ICONS[h.icon]; return <I className="size-4 text-rose" /> })()}
            {h.label}
          </motion.li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-faint">Psst, you can drag them around.</p>
    </Spotlight>
  )
}

export default function About() {
  return (
    <section id="about" className="section py-28 sm:py-36">
      <SectionHead index="01" label="About" title="Where creativity *meets *code." />

      <div className="grid gap-10 md:grid-cols-[200px_1fr]">
        <div aria-hidden="true" />
        <ScrollLitText
          className="font-display text-[clamp(28px,3.6vw,52px)] leading-[1.12] tracking-[-.01em]"
          text="Hi, I’m Nutsa Razmadze — a passionate and curious aspiring Full-Stack Developer based in Tbilisi, Georgia. I’m currently on a journey to master the art of building meaningful digital experiences from both the front and back ends of the web."
        />
      </div>

      <div className="mt-20 grid auto-rows-auto gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-3 md:row-span-2 md:flex" y={40}>
          <SnowyCard />
        </Reveal>

        <Reveal className="md:col-span-3" y={40} delay={0.1}>
          <Spotlight className="h-full p-7 sm:p-9">
            <p className="label mb-4">Background</p>
            <h3 className="text-4xl">From maths <em className="text-rose">to the web</em></h3>
            <p className="mt-3 text-muted">
              From a young age, I’ve been captivated by problem-solving and logic, which naturally led to my love for mathematics. That same curiosity now drives me as I dive deeper into the world of web development, where creativity meets code.
            </p>
          </Spotlight>
        </Reveal>

        <Reveal className="md:col-span-3" y={40} delay={0.15}>
          <HobbiesCard />
        </Reveal>

        <Reveal className="md:col-span-6" y={40}>
          <Spotlight className="flex flex-wrap items-center justify-between gap-6 p-7 sm:px-9">
            <div className="flex items-center gap-4">
              <motion.span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full border border-line text-xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                ✦
              </motion.span>
              <div>
                <p className="text-lg">Based in Tbilisi, Georgia</p>
                <p className="text-sm text-faint">Aspiring Full-Stack Developer</p>
              </div>
            </div>
            <p className="font-display text-5xl text-rose">
              <Clock /> <span className="text-base text-faint">local time</span>
            </p>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  )
}
