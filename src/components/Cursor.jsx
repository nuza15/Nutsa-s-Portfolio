import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * A soft glowing cursor: a crisp rose dot, a ring that trails behind with a
 * halo, and a wide faint light that follows slowly and warms the page.
 * Over links and buttons the ring blooms; it shrinks when you click.
 * Only for mouse/trackpad, and off when reduced motion is requested.
 */
export default function Cursor() {
  const [enabled] = useState(
    () => window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const rx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 })
  const gx = useSpring(x, { stiffness: 50, damping: 20 })
  const gy = useSpring(y, { stiffness: 50, damping: 20 })

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHovering(!!e.target.closest?.('a, button, input, textarea, label, [data-cursor]'))
    }
    const leave = () => setVisible(false)
    const press = () => setDown(true)
    const release = () => setDown(false)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', release)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', release)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const center = { translateX: '-50%', translateY: '-50%' }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300]">
      {/* wide ambient light */}
      <motion.div
        className="absolute left-0 top-0 size-[520px] rounded-full"
        style={{ x: gx, y: gy, ...center, background: 'radial-gradient(circle, color-mix(in srgb, var(--color-rose) 9%, transparent), transparent 60%)' }}
        animate={{ opacity: visible ? 1 : 0 }}
      />
      {/* ring with halo */}
      <motion.div
        className={`absolute left-0 top-0 size-10 rounded-full border border-rose/70 transition-colors duration-300 ${hovering ? 'bg-rose/15' : 'bg-transparent'}`}
        style={{ x: rx, y: ry, ...center, boxShadow: '0 0 18px 2px color-mix(in srgb, var(--color-rose) 25%, transparent), inset 0 0 12px color-mix(in srgb, var(--color-rose) 15%, transparent)' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: down ? 0.7 : hovering ? 1.6 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      />
      {/* crisp dot */}
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-rose"
        style={{ x, y, ...center, boxShadow: '0 0 10px 2px color-mix(in srgb, var(--color-rose) 70%, transparent)' }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 1.6 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </div>
  )
}
