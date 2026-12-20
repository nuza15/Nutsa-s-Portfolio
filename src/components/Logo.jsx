import { motion } from 'framer-motion'
import { ease } from './Motion'

// Ellipse path (rx 21, ry 7.5) around the centre, used for the orbit and the planet's route.
const ORBIT = 'M3,24 a21,7.5 0 1,0 42,0 a21,7.5 0 1,0 -42,0'

/**
 * "NR" monogram with an orbit: an upright ivory N and an italic coral R,
 * circled by a tilted ring whose back half passes behind the letters and
 * whose front half crosses in front, with a little planet travelling round it.
 */
export default function Logo({ size = 44, className = '' }) {
  return (
    <motion.svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={`overflow-visible ${className}`}
      initial="hidden"
      animate="show"
      whileHover="hover"
      aria-hidden="true"
    >
      <motion.circle
        cx="24" cy="24" r="22.5"
        fill="var(--color-card)"
        stroke="color-mix(in srgb, var(--color-ivory) 14%, transparent)"
        variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 1 } }}
        transition={{ duration: 0.8, ease }}
        style={{ transformBox: 'view-box', transformOrigin: '24px 24px' }}
      />

      <motion.g
        variants={{ hidden: { rotate: -25 }, show: { rotate: -25 }, hover: { rotate: 155 } }}
        transition={{ duration: 1.2, ease }}
        style={{ transformBox: 'view-box', transformOrigin: '24px 24px' }}
      >
        {/* back half of the orbit, behind the letters */}
        <motion.path
          d="M3,24 a21,7.5 0 1,1 42,0"
          fill="none"
          stroke="color-mix(in srgb, var(--color-rose) 45%, transparent)"
          strokeWidth="0.8"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
          transition={{ duration: 1.2, ease, delay: 0.3 }}
        />
      </motion.g>

      <motion.g
        variants={{ hidden: { y: 6, opacity: 0 }, show: { y: 0, opacity: 1 } }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <text x="8.5" y="32" fontSize="24" fill="var(--color-ivory)">N</text>
        <text x="22.5" y="34.5" fontSize="23" fontStyle="italic" fill="var(--color-rose)">R</text>
      </motion.g>

      <motion.g
        variants={{ hidden: { rotate: -25 }, show: { rotate: -25 }, hover: { rotate: 155 } }}
        transition={{ duration: 1.2, ease }}
        style={{ transformBox: 'view-box', transformOrigin: '24px 24px' }}
      >
        {/* front half of the orbit, in front of the letters */}
        <motion.path
          d="M45,24 a21,7.5 0 1,1 -42,0"
          fill="none"
          stroke="var(--color-rose)"
          strokeWidth="1"
          variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1 } }}
          transition={{ duration: 1.2, ease, delay: 0.5 }}
        />
        <circle r="2.1" fill="var(--color-rose)" style={{ filter: 'drop-shadow(0 0 2px var(--color-rose))' }}>
          <animateMotion dur="7s" repeatCount="indefinite" path={ORBIT} />
        </circle>
      </motion.g>
    </motion.svg>
  )
}
