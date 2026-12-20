import { useMemo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Site-wide background: slow drifting aurora light, a fine dot field,
 * and a sprinkle of twinkling stars that parallax gently as you scroll.
 */
export default function Backdrop() {
  const { scrollYProgress } = useScroll()
  const starsY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const auroraY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const stars = useMemo(() => {
    // fixed seed so the sky is the same on every visit
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    return Array.from({ length: 70 }, () => ({
      x: rnd() * 100,
      y: rnd() * 130,
      s: rnd() < 0.15 ? 2 : 1,
      d: 2 + rnd() * 4,
      delay: rnd() * 5,
    }))
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-night transition-colors duration-700">
      <motion.div className="absolute inset-0" style={{ y: auroraY }}>
        <motion.div
          className="absolute -right-[15%] -top-[25%] size-[70vmax] rounded-full opacity-40 blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--color-rose-brand), transparent 65%)' }}
          animate={{ x: [0, -120, 60, 0], y: [0, 90, -40, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-[30%] -left-[20%] size-[65vmax] rounded-full opacity-70 blur-[120px]"
          style={{ background: 'radial-gradient(circle, var(--color-wine), transparent 65%)' }}
          animate={{ x: [0, 140, -30, 0], y: [0, -80, 40, 0] }}
          transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-[35%] top-[40%] size-[40vmax] rounded-full opacity-[.12] blur-[100px]"
          style={{ background: 'radial-gradient(circle, var(--color-rose), transparent 65%)' }}
          animate={{ x: [0, 80, -100, 0], y: [0, -60, 50, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* fine dot field, fading toward the edges */}
      <div
        className="absolute inset-0 opacity-[.35] [mask-image:radial-gradient(ellipse_at_50%_30%,#000_10%,transparent_75%)]"
        style={{
          backgroundImage: 'radial-gradient(color-mix(in srgb, var(--color-ivory) 22%, transparent) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      <motion.div className="absolute inset-0" style={{ y: starsY }}>
        {stars.map((st, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-ivory"
            style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{ duration: st.d, repeat: Infinity, delay: st.delay, ease: 'easeInOut' }}
          />
        ))}
      </motion.div>

      {/* soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,color-mix(in_srgb,var(--color-night)_80%,transparent)_100%)]" />
    </div>
  )
}
