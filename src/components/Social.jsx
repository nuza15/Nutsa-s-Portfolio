import { motion } from 'framer-motion'
import { SOCIALS } from '../data'
import { SocialIcon } from './Icons'
import { Magnetic } from './Motion'

export default function Social({ className = 'mt-8' }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {SOCIALS.map((s) => (
        <li key={s.name}>
          <Magnetic strength={0.4}>
            <motion.a
              href={s.href}
              target="_blank"
              rel="noopener"
              aria-label={s.name}
              title={s.name}
              whileTap={{ scale: 0.9 }}
              className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors duration-300 hover:border-rose hover:bg-rose hover:text-night [&_svg]:size-[17px]"
            >
              <SocialIcon name={s.name} />
            </motion.a>
          </Magnetic>
        </li>
      ))}
    </ul>
  )
}
