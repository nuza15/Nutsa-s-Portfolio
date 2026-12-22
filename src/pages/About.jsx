import { HOBBY_ICONS, Paw } from '../components/Icons'
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AnimatedHeading, Reveal, ease } from '../components/Motion'
import { HOBBIES, asset } from '../data'

/** Snowy: hover to zoom, click for a little burst of hearts and paws. */
function Snowy() {
  const [bursts, setBursts] = useState([])
  const id = useRef(0)

  const burst = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = e.clientX ? e.clientX - r.left : r.width / 2
    const y = e.clientY ? e.clientY - r.top : r.height / 2
    const items = Array.from({ length: 10 }, (_, k) => ({
      id: id.current++,
      x,
      y,
      dx: Math.cos((k / 10) * Math.PI * 2 + Math.random()) * (70 + Math.random() * 60),
      dy: Math.sin((k / 10) * Math.PI * 2 + Math.random()) * (70 + Math.random() * 60) - 40,
      char: k % 3 === 0 ? 'paw' : '♥',
      rot: Math.random() * 60 - 30,
    }))
    setBursts((b) => [...b, ...items])
    setTimeout(() => setBursts((b) => b.filter((p) => !items.includes(p))), 1300)
  }

  return (
    <Reveal as="figure" className="mx-auto max-w-[280px] text-center md:max-w-none" y={40}>
      <motion.button
        type="button"
        onClick={burst}
        aria-label="Give Snowy some love"
        className="group relative block w-full"
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          aria-hidden="true"
          className="absolute -inset-3 rounded-full border border-dashed border-rose/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <span className="block overflow-hidden rounded-full border-[10px] border-paper shadow-soft transition-shadow duration-500 group-hover:shadow-lift">
          <img
            src={asset('imgs/snowy.png')}
            alt="Snowy the Maltese"
            className="aspect-square w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.12] group-hover:-rotate-2"
          />
        </span>
        <AnimatePresence>
          {bursts.map((p) => (
            <motion.span
              key={p.id}
              aria-hidden="true"
              className="pointer-events-none absolute text-2xl text-rose"
              style={{ left: p.x, top: p.y }}
              initial={{ x: '-50%', y: '-50%', scale: 0, opacity: 1 }}
              animate={{ x: `calc(-50% + ${p.dx}px)`, y: `calc(-50% + ${p.dy}px)`, scale: 1.2, opacity: 0, rotate: p.rot }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            >
              {p.char === 'paw' ? <Paw className="size-6" /> : p.char}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.button>
      <figcaption className="mt-[18px] font-serif text-lg italic text-muted">
        You might want to hover over this one :p
        <span className="block text-sm not-italic tracking-wide text-rose/80">(and maybe click too)</span>
      </figcaption>
    </Reveal>
  )
}

function Chip({ label, icon, i }) {
  const I = HOBBY_ICONS[icon]
  return (
    <motion.li
      drag
      dragSnapToOrigin
      dragElastic={0.6}
      whileDrag={{ scale: 1.08, rotate: -4, zIndex: 10 }}
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 320, damping: 18, delay: i * 0.08 }}
      className="group relative flex cursor-grab select-none items-center gap-2 rounded-full border border-line bg-paper px-5 py-2.5 text-[15px] shadow-none transition-[border-color,box-shadow] duration-300 hover:border-rose/60 hover:shadow-soft active:cursor-grabbing"
      data-cursor
    >
      <span className="inline-block transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" aria-hidden="true">
        <I className="size-[18px] text-rose" />
      </span>
      {label}
    </motion.li>
  )
}

export default function About() {
  return (
    <>
      <header className="mb-16 max-w-[760px]">
        <Reveal as="p" className="eyebrow" y={12}>About me</Reveal>
        <AnimatedHeading className="text-[clamp(48px,7vw,84px)]" parts={[['Where creativity'], ['meets code.', true]]} />
      </header>

      <Reveal as="p" delay={0.3} className="max-w-[30em] font-serif text-[clamp(24px,2.6vw,30px)] leading-[1.45]">
        Hi, I’m Nutsa Razmadze — a passionate and curious aspiring Full-Stack Developer based in Tbilisi, Georgia. I’m currently on a journey to master the art of building meaningful digital experiences from both the front and back ends of the web.
      </Reveal>
      <Reveal as="p" delay={0.4} className="mt-6 max-w-[62ch] text-muted">
        From a young age, I’ve been captivated by problem-solving and logic, which naturally led to my love for mathematics. That same curiosity now drives me as I dive deeper into the world of web development, where creativity meets code.
      </Reveal>

      <section className="mt-[72px] grid items-center gap-10 md:mt-24 md:grid-cols-[340px_1fr] md:gap-16">
        <Snowy />
        <div>
          <Reveal as="p" className="eyebrow">My family member</Reveal>
          <Reveal as="h2" delay={0.05} className="mb-2 text-[clamp(32px,4vw,44px)]">
            Meet <em>Snowy</em>
          </Reveal>
          <Reveal as="p" delay={0.1} className="mb-5 text-sm uppercase tracking-[.14em] text-rose">My child (dog)</Reveal>
          <Reveal as="p" delay={0.15}>
            Outside of tech, I’m a proud dog mom to a Maltese named Snowy, and a lifelong animal lover who has cared for everything from rabbits to hedgehogs.
          </Reveal>
          <motion.blockquote
            className="relative mt-[26px] pl-5 font-serif text-[22px] italic leading-[1.4]"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-0.5 origin-top bg-rose"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.4 }}
            />
            Basically, I'm the type of person who'd yell at you for yelling at a dog.
          </motion.blockquote>
        </div>
      </section>

      <section className="mt-[72px] md:mt-24">
        <Reveal as="p" className="eyebrow">Hobbies</Reveal>
        <Reveal as="h2" delay={0.05} className="text-[clamp(32px,4vw,44px)]">
          Away from the <em>keyboard</em>
        </Reveal>
        <Reveal as="p" delay={0.1} className="mt-4 max-w-[62ch] text-muted">
          When I’m not coding or learning something new, you’ll probably find me playing volleyball, knitting, playing video games, or on a spontaneous shopping trip.
        </Reveal>
        <ul className="mt-7 flex flex-wrap gap-3">
          {HOBBIES.map((h, i) => <Chip key={h.label} {...h} i={i} />)}
        </ul>
        <Reveal as="p" delay={0.5} className="mt-4 text-sm italic text-muted/80">Psst, you can drag them around.</Reveal>
      </section>
    </>
  )
}
