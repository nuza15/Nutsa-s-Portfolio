import { PROGRAMMING, LANGUAGES } from '../data'

function Row({ items, rev, star }) {
  return (
    <div className={`flex w-max gap-8 ${rev ? 'animate-marquee-rev' : 'animate-marquee'}`}>
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center gap-8 whitespace-nowrap">
          {t}
          <span aria-hidden="true" className={`text-[0.5em] ${star}`}>✦</span>
        </span>
      ))}
    </div>
  )
}

/** Two bands of names sliding in opposite directions. */
export default function Marquee() {
  const a = PROGRAMMING.map((s) => s.name)
  const b = LANGUAGES.map((s) => s.name).concat(['Volleyball', 'Knitting', 'Snowy'])
  return (
    <div aria-hidden="true" className="relative z-10 -my-6 overflow-hidden py-6">
      <div className="-rotate-[1.5deg] bg-rose py-4 font-display text-4xl italic text-night sm:text-5xl">
        <Row items={a} star="text-night/50" />
      </div>
      <div className="-mt-1.5 rotate-[1deg] border-y border-line bg-night py-3 font-display text-3xl text-muted sm:text-4xl">
        <Row items={b} rev star="text-rose/60" />
      </div>
    </div>
  )
}
