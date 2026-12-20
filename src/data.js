const base = import.meta.env.BASE_URL

export const asset = (p) => `${base}${p}`

export const CV_URL = asset('cv/CV - Nutsa Razmadze.pdf')

// Messages are delivered by FormSubmit (formsubmit.co), same as the static site.
// The first submission sends a one-time confirmation email to this address.
// After confirming, you can swap it for the private alias FormSubmit emails you.
export const FORM_EMAIL = 'nucarazmadze55@gmail.com'

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/contact', label: 'Contact' },
]

export const SOCIALS = [
  { name: 'GitHub', href: 'https://github.com/EPIKoof' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/nuca-razmadze-ab955536a/' },
  { name: 'Instagram', href: 'https://www.instagram.com/_nuca_oof/' },
  { name: 'Facebook', href: 'https://www.facebook.com/nuca.oof/' },
]

export const PROGRAMMING = [
  { name: 'HTML', level: 'Advanced', value: 100 },
  { name: 'CSS', level: 'Advanced', value: 100 },
  { name: 'React', level: 'Advanced', value: 100 },
  { name: 'C++', level: 'Intermediate', value: 80 },
  { name: 'Java', level: 'Intermediate', value: 80 },
  { name: 'Scratch', level: 'Intermediate', value: 80 },
  { name: 'MySQL Workbench', level: 'Intermediate', value: 80 },
  { name: 'Python', level: 'Fundamentals', value: 50 },
  { name: 'Kotlin', level: 'Fundamentals', value: 50 },
  { name: 'C#', level: 'Fundamentals', value: 50 },
  { name: 'JavaScript', level: 'Basics', value: 30 },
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

export const HOBBIES = [
  { label: 'Volleyball', emoji: '🏐' },
  { label: 'Knitting', emoji: '🧶' },
  { label: 'Video games', emoji: '🎮' },
  { label: 'Spontaneous shopping trips', emoji: '🛍️' },
]
