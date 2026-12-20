import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { AnimatedHeading, Magnetic, Reveal, ease } from '../components/Motion'
import { Arrow, Download } from '../components/Icons'
import Social from '../components/Social'
import { CV_URL, PROGRAMMING, LANGUAGES, asset } from '../data'

/** Types a word, pauses, deletes it, moves on. */
function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1800)
    else if (deleting && text === '')
      t = setTimeout(() => {
        setDeleting(false)
        setI((n) => n + 1)
      }, 300)
    else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 55 : 110,
      )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])

  return (
    <span className="italic text-rose" aria-live="polite">
      {text}
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-rose"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
      />
    </span>
  )
}

function Portrait() {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 16 })
  const sy = useSpring(my, { stiffness: 120, damping: 16 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const rotX = useTransform(sy, [-0.5, 0.5], [10, -10])
  const imgX = useTransform(sx, [-0.5, 0.5], [-10, 10])
  const imgY = useTransform(sy, [-0.5, 0.5], [-10, 10])
  const ringX = useTransform(sx, [-0.5, 0.5], [16, -16])
  const ringY = useTransform(sy, [-0.5, 0.5], [16, -16])

  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => { mx.set(0); my.set(0) }

  return (
    <motion.figure
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      className="relative order-first aspect-square w-[min(78%,360px)] justify-self-center md:order-none md:w-[min(100%,460px)]"
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease, delay: 0.2 }}
      data-cursor
    >
      {/* offset outline ring, as in the redesign, now drifting against the photo */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-[-10px_-10px_10px_10px] rounded-full border border-rose/55 sm:inset-[-18px_-18px_18px_18px]"
        style={{ x: ringX, y: ringY }}
      />
      {/* slowly spinning dashed orbit with a little rose moon */}
      <div aria-hidden="true" className="absolute -inset-7 animate-spin-slow rounded-full border border-dashed border-rose/30">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose shadow-[0_0_0_6px_rgba(166,93,104,.15)]" />
      </div>

      <motion.div className="relative size-full" style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}>
        <div className="size-full overflow-hidden rounded-full shadow-portrait">
          <motion.img
            src={asset('imgs/me.png')}
            alt="Portrait of Nutsa Razmadze"
            className="size-full scale-110 object-cover"
            style={{ x: imgX, y: imgY }}
          />
        </div>
      </motion.div>

      <motion.figcaption
        className="absolute bottom-3 left-0 flex animate-float items-center gap-2 rounded-full border border-line bg-paper px-[18px] py-2.5 text-[13px] text-muted shadow-soft sm:-left-2 sm:bottom-9"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease, delay: 1.1 }}
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-rose" />
        </span>
        Aspiring Full-Stack Developer
      </motion.figcaption>
    </motion.figure>
  )
}

function Marquee() {
  const items = [...PROGRAMMING, ...LANGUAGES].map((s) => s.name)
  const row = [...items, ...items]
  return (
    <Reveal className="relative mt-20 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.map((name, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-2xl italic text-muted">
            {name}
            <span aria-hidden="true" className="text-sm not-italic text-rose">✦</span>
          </span>
        ))}
      </div>
    </Reveal>
  )
}

export default function Home() {
  return (
    <>
      <section className="grid min-h-[calc(100svh-260px)] items-center gap-14 md:grid-cols-[1.1fr_.9fr] md:gap-[72px]">
        <div>
          <Reveal as="p" className="eyebrow" y={12}>Portfolio · Tbilisi, Georgia</Reveal>
          <AnimatedHeading
            className="mb-7 text-[clamp(48px,7vw,84px)]"
            parts={[['Hi, I’m'], ['Nutsa.', true]]}
          />
          <Reveal as="p" delay={0.45} className="max-w-[54ch] text-[19px] text-muted">
            I'm a passionate and detail-oriented individual with a strong interest in coding. My work reflects creativity, consistency, and a drive to keep learning. This portfolio showcases some of my best projects, each reflecting my skills, style, and growth.
          </Reveal>
          <Reveal as="p" delay={0.6} className="mt-7 font-serif text-[26px] sm:text-[30px]">
            I’m a <Typewriter words={['Student', 'Developer']} />
          </Reveal>

          <Reveal delay={0.75} className="mt-9 flex flex-wrap gap-3.5">
            <Magnetic>
              <a className="btn" href={CV_URL} download>
                <Download /> <span>Download CV</span>
              </a>
            </Magnetic>
            <Magnetic>
              <Link className="btn btn-ghost" to="/contact">
                <span>Get in touch</span> <Arrow />
              </Link>
            </Magnetic>
          </Reveal>
          <Social delay={0.9} />
        </div>

        <Portrait />
      </section>

      <Marquee />

    </>
  )
}
