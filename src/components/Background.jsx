import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { asset } from '../data'

/**
 * The original background photo under the ivory veil, now alive:
 * a slow "breathing" zoom, a gentle parallax that follows the pointer,
 * and soft rose light blobs drifting behind the content.
 */
export default function Background() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 40, damping: 20 })
  const sy = useSpring(my, { stiffness: 40, damping: 20 })
  const photoX = useTransform(sx, (v) => v * -18)
  const photoY = useTransform(sy, (v) => v * -12)
  const blobX = useTransform(sx, (v) => v * 40)
  const blobY = useTransform(sy, (v) => v * 30)

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div className="absolute -inset-10" style={{ x: photoX, y: photoY }}>
        <motion.div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url("${asset('imgs/background.jpeg')}")` }}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: [1.15, 1.05, 1.1], opacity: 1 }}
          transition={{ scale: { duration: 30, ease: 'easeInOut', repeat: Infinity, repeatType: 'mirror' }, opacity: { duration: 1.6 } }}
        />
      </motion.div>
      <div className="veil absolute inset-0" />

      <motion.div style={{ x: blobX, y: blobY }} className="absolute inset-0">
        <motion.div
          className="absolute -left-32 top-1/4 size-[420px] rounded-full bg-rose/15 blur-3xl"
          animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-24 bottom-0 size-[360px] rounded-full bg-rose-soft/60 blur-3xl"
          animate={{ x: [0, -50, 20, 0], y: [0, 30, -40, 0], scale: [1, 0.9, 1.15, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </div>
  )
}
