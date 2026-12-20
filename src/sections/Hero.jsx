import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Magnetic, SplitChars, ease } from '../components/Motion'
import { Arrow, Download } from '../components/Icons'
import Social from '../components/Social'
import Clock from '../components/Clock'
import { scrollToId } from '../components/Smooth'
import { CV_URL, asset } from '../data'

/** Types a word, pauses, deletes it, moves on. */
function Typewriter({ words }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1900)
    else if (deleting && text === '')
      t = setTimeout(() => { setDeleting(false); setI((n) => n + 1) }, 300)
    else
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 50 : 105,
      )
    return () => clearTimeout(t)
  }, [text, deleting, i, words])
  return (
    <span className="font-display italic text-rose">
      {text}
      <motion.span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[0.85em] w-px translate-y-[0.1em] bg-rose"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.55, repeat: Infinity, repeatType: 'reverse' }}
      />
    </span>
  )
}

/** Circular rotating text badge. Clicking it scrolls to About. */
function Badge() {
  return (
    <button
      type="button"
      onClick={() => scrollToId('about')}
      aria-label="Scroll to About"
      className="group relative grid size-[112px] place-items-center rounded-full border border-line bg-night/80 backdrop-blur-md sm:size-[122px]"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ivory text-[7.6px] uppercase tracking-[.22em]">
          <textPath href="#circle">Nutsa Razmadze · Portfolio ·</textPath>
        </text>
      </svg>
      <span className="grid size-11 place-items-center rounded-full bg-rose text-night transition-transform duration-500 group-hover:scale-110 group-hover:rotate-90">
        <Arrow className="size-4 rotate-90" />
      </span>
    </button>
  )
}

function Portrait({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 90])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15])

  // gentle 3D tilt toward the pointer
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <motion.div
      ref={ref}
      style={{ y, perspective: 1200 }}
      onPointerMove={move}
      onPointerLeave={() => { mx.set(0); my.set(0) }}
      className="relative mx-auto aspect-square w-[min(72vw,320px)] lg:mr-6 lg:w-[420px]"
      data-cursor
    >
      {/* orbit 1: dashed ring with the rose planet */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-[9%] rounded-full border border-dashed border-rose/35"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 360 } : {}}
        transition={{ opacity: { duration: 1, delay: 0.8 }, scale: { duration: 1.2, ease, delay: 0.8 }, rotate: { duration: 22, repeat: Infinity, ease: 'linear' } }}
      >
        <span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--color-ivory),var(--color-rose)_45%,var(--color-rose-brand))] shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-rose)_15%,transparent),0_0_24px_4px_color-mix(in_srgb,var(--color-rose)_45%,transparent)]" />
      </motion.div>

      {/* orbit 2: tilted ellipse with a small moon going the other way */}
      <div aria-hidden="true" className="absolute -inset-[16%] [transform:rotateX(68deg)_rotateZ(-18deg)] [transform-style:preserve-3d]">
        <motion.div
          className="size-full rounded-full border border-ivory/10"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1, rotate: -360 } : {}}
          transition={{ opacity: { duration: 1, delay: 1.1 }, rotate: { duration: 14, repeat: Infinity, ease: 'linear' } }}
        >
          <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory shadow-[0_0_14px_3px_color-mix(in_srgb,var(--color-ivory)_50%,transparent)]" />
        </motion.div>
      </div>

      {/* the photo */}
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative size-full overflow-hidden rounded-full border border-line bg-card shadow-[0_40px_80px_-30px_rgb(0_0_0/.6)]"
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        animate={ready ? { clipPath: 'circle(50% at 50% 50%)' } : {}}
        transition={{ duration: 1.4, ease, delay: 0.3 }}
      >
        <motion.img
          src={asset('imgs/me.jpg')}
          alt="Portrait of Nutsa Razmadze"
          className="size-full object-cover"
          style={{ scale: imgScale }}
        />
        <div aria-hidden="true" className="absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--color-ivory)_12%,transparent),inset_0_-60px_80px_-40px_color-mix(in_srgb,var(--color-night)_55%,transparent)]" />
      </motion.div>

      {/* location chip */}
      <motion.div
        className="absolute -bottom-2 right-0 flex items-center gap-2.5 rounded-full border border-line bg-card/85 px-4 py-2 text-[13px] shadow-xl backdrop-blur-md sm:right-2"
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: [0, -6, 0] } : {}}
        transition={{ opacity: { delay: 1.4, duration: 0.8 }, y: { delay: 1.4, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-rose" />
        </span>
        Tbilisi, Georgia
        <Clock className="text-faint" />
      </motion.div>

      <motion.div
        className="absolute -left-6 top-[6%] hidden sm:block lg:-left-10"
        initial={{ scale: 0, rotate: -90 }}
        animate={ready ? { scale: 1, rotate: 0 } : {}}
        transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 1.2 }}
      >
        <Badge />
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ ready }) {
  const show = (d) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1, ease, delay: d },
  })

  return (
    <section id="top" className="relative flex min-h-svh flex-col overflow-x-clip pt-28 sm:pt-32">
      <div className="section grid flex-1 items-center gap-16 pb-16 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
        <div className="order-2 lg:order-1">
          <motion.p className="label label-dot mb-7" {...show(0.2)}>Aspiring Full-Stack Developer</motion.p>

          <h1 className="text-[clamp(64px,10.5vw,156px)] leading-[0.92]">
            <SplitChars text="Nutsa" show={ready} delay={0.15} />
            <br />
            <SplitChars text="Razmadze" show={ready} delay={0.35} className="italic text-rose" />
          </h1>

          <motion.p className="mt-8 max-w-[48ch] text-[17px] text-muted sm:text-lg" {...show(0.7)}>
            I'm a passionate and detail-oriented individual with a strong interest in coding. My work reflects creativity, consistency, and a drive to keep learning.
          </motion.p>

          <motion.p className="mt-5 text-2xl sm:text-[28px]" {...show(0.8)}>
            <span className="font-display">I’m a </span>
            <Typewriter words={['Student', 'Developer']} />
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...show(0.9)}>
            <Magnetic>
              <button type="button" onClick={() => scrollToId('contact')} className="btn btn-primary">
                <span>Get in touch</span> <Arrow />
              </button>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href={CV_URL} download>
                <span>Download CV</span> <Download />
              </a>
            </Magnetic>
          </motion.div>
          <motion.div {...show(1)}>
            <Social />
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
          <Portrait ready={ready} />
        </div>
      </div>

      <motion.div
        className="section flex items-center justify-between border-t border-line py-5 text-[13px] text-faint"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <span>Portfolio · 2026</span>
        <button type="button" onClick={() => scrollToId('about')} className="flex items-center gap-2 transition-colors hover:text-ivory">
          Scroll
          <span className="relative block h-5 w-px overflow-hidden bg-line">
            <motion.span
              className="absolute inset-x-0 top-0 h-2 bg-rose"
              animate={{ y: [-8, 20] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </button>
      </motion.div>
    </section>
  )
}
