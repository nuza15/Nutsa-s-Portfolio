import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

export const ease = [0.22, 0.75, 0.2, 1]

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/** Each letter slides up from behind a mask. `show` lets a parent hold it back. */
export function SplitChars({ text, className, delay = 0, stagger = 0.035, show = true }) {
  return (
    <span className={`inline-block overflow-hidden pb-[0.08em] ${className ?? ''}`} aria-label={text}>
      {[...text].map((c, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block will-change-transform"
          initial={{ y: '105%' }}
          animate={show ? { y: 0 } : { y: '105%' }}
          transition={{ duration: 1.1, ease, delay: delay + i * stagger }}
        >
          {c === ' ' ? '\u00a0' : c}
        </motion.span>
      ))}
    </span>
  )
}

/** Words rise one by one when the heading scrolls into view. */
export function SplitWords({ text, className, delay = 0, stagger = 0.06, as = 'span' }) {
  const M = motion[as]
  const words = text.split(' ')
  return (
    <M
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 1, ease, delay: delay + i * stagger }}
          >
            {w.startsWith('*') ? <em className="text-rose">{w.slice(1)}</em> : w}
          </motion.span>
          {i < words.length - 1 && '\u00a0'}
        </span>
      ))}
    </M>
  )
}

function LitWord({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{' '}
    </motion.span>
  )
}

/** Paragraph whose words light up one by one as you scroll past it. */
export function ScrollLitText({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <LitWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  )
}

/** Pulls its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 })
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={move} onPointerLeave={reset} className={className ?? 'inline-block'}>
      {children}
    </motion.div>
  )
}

/** Card with a soft rose light that follows the pointer, and a glowing border. */
export function Spotlight({ children, className = '', as = 'div', ...rest }) {
  const M = motion[as]
  const x = useMotionValue(-400)
  const y = useMotionValue(-400)
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-rose) 10%, transparent), transparent 65%)`
  const border = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-rose) 55%, transparent), transparent 70%)`
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }
  return (
    <M
      onPointerMove={move}
      onPointerLeave={() => { x.set(-400); y.set(-400) }}
      className={`group relative isolate overflow-hidden rounded-[28px] border border-line bg-card ${className}`}
      {...rest}
    >
      {/* glowing edge */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] p-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
        style={{ background: border }}
      />
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: bg }} />
      {children}
    </M>
  )
}
