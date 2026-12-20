import { motion } from 'framer-motion'
import { CV_URL } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line py-7 text-sm text-muted">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap justify-between gap-4 px-5 sm:px-8">
        <span>Nutsa Razmadze · Tbilisi, Georgia</span>
        <div className="flex items-center gap-6">
          <a href={CV_URL} download className="no-underline transition-colors hover:text-rose">Download CV</a>
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-rose"
          >
            Back to top <span aria-hidden="true">↑</span>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
