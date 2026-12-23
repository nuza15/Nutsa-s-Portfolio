import { motion } from 'framer-motion'
import { ease } from '../components/Motion'
import { scrollToId } from '../components/Smooth'

const G = 'url(#orn-gold)'

// Emblems drawn in a 100 x 100 box, centred on 50,50.
const EMBLEMS = {
  window: (
    <g>
      <circle cx="50" cy="50" r="30" fill="#14275e" stroke={G} strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M50 50L50 24" stroke={G} strokeWidth="1" transform={`rotate(${i * 30} 50 50)`} />)}
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="50" cy="38" rx="4" ry="10" fill={['#c21f3a', '#e3a92b', '#1d8f6a'][i % 3]} transform={`rotate(${i * 60} 50 50)`} />)}
      <circle cx="50" cy="50" r="5" fill="#f3d98b" />
    </g>
  ),
  moth: (
    <g>
      <circle cx="50" cy="50" r="26" fill="rgba(255,190,110,.18)" />
      <path d="M50 42C38 22 16 26 20 42 23 54 38 54 50 50ZM50 42C62 22 84 26 80 42 77 54 62 54 50 50Z" fill="#d6c8b0" stroke={G} strokeWidth="1.2" />
      <path d="M50 52C40 56 30 70 38 76 44 80 48 66 50 58ZM50 52C60 56 70 70 62 76 56 80 52 66 50 58Z" fill="#b8a78e" stroke={G} strokeWidth="1.2" />
      <circle cx="33" cy="40" r="5" fill="#3a1a1a" /><circle cx="67" cy="40" r="5" fill="#3a1a1a" />
      <circle cx="33" cy="40" r="2" fill="#f3d98b" /><circle cx="67" cy="40" r="2" fill="#f3d98b" />
      <ellipse cx="50" cy="52" rx="3" ry="13" fill="#5a4636" />
      <path d="M49 40Q42 28 38 26M51 40Q58 28 62 26" stroke="#5a4636" fill="none" />
    </g>
  ),
  rose: (
    <g>
      <path d="M50 88C48 70 52 62 50 50" stroke="#2f4a2a" strokeWidth="2.5" fill="none" />
      <path d="M50 64l5 -2 -3 4z" fill="#4a3530" /><path d="M50 74l-5 -2 3 4z" fill="#4a3530" />
      <use href="#orn-leaf" transform="translate(50 68) rotate(-30) scale(1.4)" />
      <use href="#orn-rose" transform="translate(50 42) scale(3)" />
    </g>
  ),
  storm: (
    <g>
      <path d="M22 82V58L30 44 38 58V82ZM62 82V58L70 44 78 58V82ZM38 82V64L50 52 62 64V82Z" fill="#0d0a10" stroke={G} strokeWidth="1.2" />
      <circle cx="50" cy="68" r="5" fill="#e3a92b" />
      <path d="M58 12L44 38H54L42 62 66 30H55L64 12Z" fill="#f3f0ff" stroke={G} strokeWidth="1" />
      {[18, 30, 72, 84].map((x) => <path key={x} d={`M${x} 20l-3 8`} stroke="#9fb0d8" strokeWidth="1" />)}
    </g>
  ),
  quill: (
    <g>
      <path d="M30 86C40 60 58 34 82 14 76 40 58 62 34 84Z" fill="#e9e1d3" stroke={G} strokeWidth="1.2" />
      <path d="M32 84L74 24" stroke="#a99c86" strokeWidth=".8" />
      <path d="M22 70h22v16H22z" fill="#1a1012" stroke={G} strokeWidth="1.2" />
      <ellipse cx="33" cy="70" rx="11" ry="3" fill="#0d0709" stroke={G} />
      <circle cx="62" cy="80" r="3" fill="#1a1012" /><circle cx="70" cy="84" r="1.6" fill="#1a1012" />
    </g>
  ),
  seal: (
    <g>
      <circle cx="50" cy="50" r="32" fill="#7d0d1c" stroke={G} strokeWidth="2" />
      <circle cx="50" cy="50" r="25" fill="none" stroke="#f3d98b" strokeOpacity=".5" strokeDasharray="2 2" />
      <path d="M50 26L57 44 76 44 61 55 67 74 50 62 33 74 39 55 24 44 43 44Z" fill="none" stroke={G} strokeWidth="1.6" />
      <circle cx="50" cy="50" r="4" fill={G} />
    </g>
  ),
}

const CARDS = [
  { n: 'I', name: 'The Window', e: 'window', to: 'rose-window' },
  { n: 'II', name: 'The Moth', e: 'moth', to: 'moth-choir' },
  { n: 'III', name: 'The Rose', e: 'rose', to: 'briar' },
  { n: 'IV', name: 'The Tempest', e: 'storm', to: 'storm-glass' },
  { n: 'V', name: 'The Quill', e: 'quill', to: 'marginalia' },
  { n: 'VI', name: 'The Seal', e: 'seal', to: 'sigil' },
]

function Face({ c }) {
  return (
    <svg viewBox="0 0 120 200" className="absolute inset-0 h-full w-full [backface-visibility:hidden]">
      <rect width="120" height="200" rx="8" fill="#120a0d" />
      <rect x="5" y="5" width="110" height="190" rx="5" fill="none" stroke={G} strokeWidth="2" />
      <rect x="10" y="10" width="100" height="180" rx="3" fill="none" stroke={G} strokeWidth=".6" />
      {/* arched window for the emblem */}
      <path d="M18 150V70C18 46 36 32 60 26 84 32 102 46 102 70V150Z" fill="#1c0d14" stroke={G} strokeWidth="1" />
      <path d="M18 150V70C18 46 36 32 60 26 84 32 102 46 102 70V150Z" fill="url(#tarot-rays)" opacity=".5" />
      <g transform="translate(10 42)">{EMBLEMS[c.e]}</g>
      {[[16, 16], [104, 16], [16, 184], [104, 184]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y - 4}l4 4-4 4-4-4z`} fill={G} />)}
      <text x="60" y="22" textAnchor="middle" fontFamily="'Grenze Gotisch', serif" fontSize="13" fill={G}>{c.n}</text>
      <rect x="14" y="158" width="92" height="22" fill="#0a0608" stroke={G} strokeWidth=".8" />
      <text x="60" y="173.5" textAnchor="middle" fontFamily="'Grenze Gotisch', serif" fontSize="12.5" fill="#e9e1d3">{c.name}</text>
    </svg>
  )
}

function Back() {
  return (
    <svg viewBox="0 0 120 200" className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
      <rect width="120" height="200" rx="8" fill="#5c0a1a" />
      <rect width="120" height="200" rx="8" fill="url(#tarot-diamonds)" />
      <rect x="5" y="5" width="110" height="190" rx="5" fill="none" stroke={G} strokeWidth="2" />
      <g transform="translate(60 100)">
        <circle r="30" fill="#120a0d" stroke={G} strokeWidth="1.6" />
        {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 -32L3 -44 0 -50 -3 -44Z" fill={G} transform={`rotate(${i * 22.5})`} />)}
        <path d="M-10 -12A16 16 0 1 0 8 -16 12 12 0 1 1 -10 -12Z" fill={G} />
      </g>
      <text x="60" y="186" textAnchor="middle" fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontSize="9" fill="#f3d98b">tap to visit</text>
    </svg>
  )
}

/** A spread of six tarot cards, one for each work. Hover to turn, click to go there. */
export default function Tarot() {
  return (
    <section aria-label="The deck" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <radialGradient id="tarot-rays" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#c9a14a" stopOpacity=".55" /><stop offset="1" stopColor="#c9a14a" stopOpacity="0" /></radialGradient>
          <pattern id="tarot-diamonds" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="12" height="12" fill="none" stroke="#c9a14a" strokeOpacity=".35" strokeWidth=".6" />
            <circle cx="6" cy="6" r="1" fill="#c9a14a" fillOpacity=".5" />
          </pattern>
        </defs>
      </svg>
      <div className="text-center">
        <p className="text-[17px] italic text-[#c9a14a]">An interlude</p>
        <h2 className="gothic gilt engraved mt-3 text-[64px] sm:text-[104px]">The Deck</h2>
        <p className="mx-auto mt-4 max-w-lg text-[20px] italic text-[#e9e1d3]/80">Six cards, one for every picture in the gallery. Draw one.</p>
      </div>
      <div className="-mx-5 mt-10 flex max-w-[1240px] snap-x snap-mandatory gap-5 overflow-x-auto px-[10vw] pb-20 pt-8 [scrollbar-width:none] sm:-mx-8 lg:mx-auto lg:justify-center lg:overflow-visible lg:px-0">
        {CARDS.map((c, i) => (
          <motion.button
            key={c.n}
            type="button"
            onClick={() => scrollToId(c.to)}
            aria-label={`${c.n}. ${c.name}. Go to the piece`}
            initial={{ opacity: 0, y: 80, rotate: 0 }}
            whileInView={{ opacity: 1, y: (Math.abs(i - 2.5) ** 2) * 6, rotate: (i - 2.5) * 5 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.2, ease, delay: i * 0.08 }}
            whileHover={{ y: -24, rotate: 0, scale: 1.06, zIndex: 5 }}
            className="tarot group relative aspect-[120/200] w-[42vw] max-w-[190px] shrink-0 snap-center [perspective:900px] sm:w-[30vw] lg:w-[15%]"
            data-cursor
          >
            <span className="tarot-inner absolute inset-0 block rounded-[10px] shadow-[0_20px_50px_-10px_rgba(0,0,0,.9),0_0_30px_-10px_rgba(201,161,74,.5)] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)]">
              <Face c={c} />
              <Back />
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
