const base = import.meta.env.BASE_URL

export const asset = (p) => `${base}${p}`

export const CV_URL = asset('cv/CV - Nutsa Razmadze.pdf')

// Messages are delivered by FormSubmit (formsubmit.co).
// The first submission sends a one-time confirmation email to this address.
// After confirming, you can swap it for the private alias FormSubmit emails you.
export const FORM_EMAIL = 'nucarazmadze55@gmail.com'

// Sections of the one-page site, in order. `id` is the section's anchor.
export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/nuza15' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nuca-razmadze-ab955536a/' },
  { name: 'Instagram', href: 'https://www.instagram.com/_nuca_oof/' },
  { name: 'Facebook', href: 'https://www.facebook.com/nuca.oof/' },
]

export const PROGRAMMING = [
  { name: 'HTML', level: 'Advanced', value: 100 },
  { name: 'CSS', level: 'Advanced', value: 100 },
  { name: 'React', level: 'Advanced', value: 100 },
  { name: 'JavaScript', level: 'Advanced', value: 100 },
  { name: 'C++', level: 'Intermediate', value: 80 },
  { name: 'Java', level: 'Intermediate', value: 80 },
  { name: 'Scratch', level: 'Intermediate', value: 80 },
  { name: 'MySQL Workbench', level: 'Intermediate', value: 80 },
  { name: 'Python', level: 'Fundamentals', value: 50 },
  { name: 'Kotlin', level: 'Fundamentals', value: 50 },
  { name: 'C#', level: 'Fundamentals', value: 50 },
]

export const LANGUAGES = [
  { name: 'Georgian', level: 'C2 · Native', value: 100 },
  { name: 'English', level: 'C1', value: 80 },
  { name: 'Russian', level: 'C1', value: 80 },
  { name: 'French', level: 'B1', value: 45 },
]

export const EXPERIENCE = [
  {
    year: '2024',
    title: 'Cesko, Election Day',
    meta: 'Technical assistance',
    points: [
      'Finished three to four months of rigorous training, receiving a flawless score of ten out of ten on every test.',
      'On election day, I concurrently offered technical assistance in two different districts, at the same time.',
      'Made sure that all of the machinery and equipment ran well, with no issues being reported during the event.',
      'Displayed outstanding professionalism and timeliness throughout the day.',
      'Used extensive technical system knowledge to ensure seamless and effective electoral procedures.',
    ],
  },
]

// Projects shown in section 04. `preview` picks the animated thumbnail in sections/Projects.jsx.
// href starting with # stays on this site (the art page lives at #/art).
export const PROJECTS = [
  {
    title: 'Nocturne',
    kind: 'Generative art · Gothic',
    href: '#/art',
    preview: 'nocturne',
    cta: 'Enter the gallery',
    listLabel: 'Six living pictures',
    blurb:
      'A gothic gallery where every picture is drawn by code as you watch. Light a rose window with your cursor, carry a candle through a cloud of moths, call lightning over a cathedral and seal your name in gold.',
    apps: ['Rose Window, stained glass you light', 'The Moth Choir, moths and a candle', 'Sleeping Briar, thorns that bloom', 'Storm Glass, wipe the fogged window', 'Marginalia, ink on parchment', 'Sigil, a seal from your name'],
    dots: ['#c21f3a', '#e3a92b', '#8e1b22', '#6f8fa8', '#c9a14a', '#f3d98b'],
    stack: ['React', 'Canvas 2D', 'SVG', 'Framer Motion'],
  },
  {
    title: 'NUTSA OS 2000',
    preview: 'y2k',
    cta: 'Open the site',
    kind: 'Interactive portfolio',
    href: 'https://nuza15.github.io/My-Projects/',
    blurb:
      'A maximalist, Y2K desktop you can play with: a boot screen, draggable windows, a chiptune player and holographic trading cards. Inside are eleven apps, each built for a different field in its own style.',
    listLabel: 'Eleven apps inside',
    apps: ['Clay & Leaf, plant shop', 'Ledgerly, finance dashboard', 'Wander, trip planner', 'PULSE, workout timer', 'Tidy, kanban board', 'Groove, music player', 'Saffron, recipe site', 'Flipside, memory game', 'Nimbus, weather app', 'Anbani, Georgian alphabet', 'Kino, cinema booking'],
    stack: ['React', 'Tailwind CSS', 'Vite', 'Web Audio'],
  },
]

export const HOBBIES = [
  { label: 'Volleyball', icon: 'volleyball' },
  { label: 'Knitting', icon: 'yarn' },
  { label: 'Video games', icon: 'gamepad' },
  { label: 'Spontaneous shopping trips', icon: 'bag' },
]

// Colour palettes (defined in src/index.css). The first one is the default.
// Set SHOW_PALETTE_PICKER to false to hide the palette button on the live site.
export const SHOW_PALETTE_PICKER = true
export const PALETTES = [
  { id: 'forest', name: 'Forest Rose', note: 'Dark pine and coral rose', swatch: ['#0d120f', '#eeb0a6', '#b4665c', '#eff1e9'] },
  { id: 'rose-noir', name: 'Rosé Noir', note: 'Warm black and dusty rose', swatch: ['#110d0f', '#e3a7b0', '#a65d68', '#f2ebe3'] },
  { id: 'plum', name: 'Plum Velvet', note: 'Deep plum and orchid', swatch: ['#140c17', '#dcaee6', '#8f509c', '#f4ecf5'] },
  { id: 'champagne', name: 'Midnight Champagne', note: 'Ink blue and soft gold', swatch: ['#0b0f17', '#e8c99d', '#a98450', '#f2ede3'] },
  { id: 'daylight', name: 'Ivory Daylight', note: 'Light ivory with your rose', swatch: ['#f5efe8', '#a65d68', '#ecc8ce', '#241c1f'] },
]
