import { motion } from 'framer-motion'
import { SOCIALS } from '../data'
import { SocialIcon } from './Icons'
import { Magnetic } from './Motion'

export default function Social({ delay = 0 }) {
  return (
    <ul className="mt-8 flex gap-3">
      {SOCIALS.map((s, i) => (
        <motion.li
          key={s.name}
          initial={{ opacity: 0, scale: 0.4, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 18, delay: delay + i * 0.08 }}
        >
          <Magnetic strength={0.45}>
            <motion.a
              href={s.href}
              target="_blank"
              rel="noopener"
              aria-label={s.name}
              title={s.name}
              whileHover={{ y: -4, rotate: -8 }}
              whileTap={{ scale: 0.9 }}
              className="grid size-11 place-items-center rounded-full border border-line bg-paper text-muted transition-colors duration-300 hover:border-rose hover:bg-rose hover:text-white [&_svg]:size-[18px]"
            >
              <SocialIcon name={s.name} />
            </motion.a>
          </Magnetic>
        </motion.li>
      ))}
    </ul>
  )
}
