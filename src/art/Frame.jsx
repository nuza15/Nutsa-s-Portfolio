import { motion } from 'framer-motion'

// Point on a cubic bezier, for placing crockets along the arch.
const bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t
  return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k])
}
const LEFT = [[10, 75], [10, 47], [32, 30], [60, 25]]
const RIGHT = [[110, 75], [110, 47], [88, 30], [60, 25]]

// small curled leaves (crockets) climbing both sides of the arch
const CROCKETS = [LEFT, RIGHT].flatMap((c, side) =>
  [0.18, 0.38, 0.58, 0.78].map((t) => {
    const [x, y] = bez(...c, t)
    const [x2, y2] = bez(...c, t + 0.01)
    const ang = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + (side ? 90 : -90)
    return { x, y, ang, flip: side }
  }),
)

/** Gilded, carved gothic frame: pointed arch, crockets, a finial, side pinnacles and a plinth with the numeral. */
export default function ArchFrame({ children, label, frameRef, numeral }) {
  return (
    <div ref={frameRef} className="arch-frame relative aspect-[120/172] w-full">
      {/* back glow */}
      <div aria-hidden="true" className="frame-orn absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(201,161,74,.28),transparent_70%)] blur-2xl" />
      <div className="arch-inner arch absolute left-[8.333%] top-[14.53%] h-[75.58%] w-[83.333%] overflow-hidden bg-black shadow-[inset_0_0_60px_rgba(0,0,0,.9)]">
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_10px_rgba(0,0,0,.65)]" />
      </div>
      <svg aria-hidden="true" viewBox="0 0 120 172" className="frame-orn pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="gild" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7a5418" />
            <stop offset=".3" stopColor="#f3d98b" />
            <stop offset=".5" stopColor="#b8892f" />
            <stop offset=".7" stopColor="#fff1c4" />
            <stop offset="1" stopColor="#7a5418" />
          </linearGradient>
        </defs>
        {/* side pinnacles */}
        {[3, 117].map((px) => (
          <g key={px} fill="url(#gild)">
            <rect x={px - 1.6} y="62" width="3.2" height="96" opacity=".9" />
            <path d={`M${px - 2.6} 62 L${px} 44 L${px + 2.6} 62Z`} />
            <circle cx={px} cy="42.5" r="1.3" />
            {[80, 100, 120, 140].map((y) => <rect key={y} x={px - 2.4} y={y} width="4.8" height="1.2" />)}
          </g>
        ))}
        {/* outer and inner gilded arches */}
        <path d="M6.5 158V74C6.5 44 30 26 60 20.5C90 26 113.5 44 113.5 74V158" fill="none" stroke="url(#gild)" strokeWidth="2.4" />
        <path d="M10 158V75C10 47 32 30 60 25C88 30 110 47 110 75V158" fill="none" stroke="url(#gild)" strokeWidth="1" opacity=".9" />
        <path d="M12.4 158V76C12.4 49.5 33.5 33 60 28.3C86.5 33 107.6 49.5 107.6 76V158" fill="none" stroke="#c9a14a" strokeOpacity=".35" strokeWidth=".5" strokeDasharray="1 1.4" />
        {/* crockets */}
        {CROCKETS.map((c, i) => (
          <path key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.ang}) scale(${c.flip ? -1 : 1} 1)`}
            d="M0 0 C1 -4 4 -6 6 -4 C7.5 -2.5 5.5 -0.5 4 -1.6 C3 -2.4 4 -3.5 5 -3" fill="none" stroke="url(#gild)" strokeWidth="1.1" strokeLinecap="round" />
        ))}
        {/* finial: a fleur at the apex */}
        <g fill="url(#gild)" transform="translate(60 19)">
          <path d="M0 -17 C3 -12 3 -7 0 -3 C-3 -7 -3 -12 0 -17Z" />
          <path d="M0 -4 C-4 -6 -8 -10 -7 -13 C-5 -10 -3 -8 0 -6Z" />
          <path d="M0 -4 C4 -6 8 -10 7 -13 C5 -10 3 -8 0 -6Z" />
          <rect x="-4.5" y="-3.4" width="9" height="1.6" />
          <rect x="-1" y="-2" width="2" height="4" />
        </g>
        {/* plinth */}
        <rect x="0" y="157.5" width="120" height="2.2" fill="url(#gild)" />
        <rect x="4" y="160.5" width="112" height="10" fill="#120b0d" stroke="url(#gild)" strokeWidth=".6" />
        <text x="60" y="168.3" textAnchor="middle" fontFamily="'Grenze Gotisch', serif" fontSize="8" fill="url(#gild)">{numeral}</text>
        <path d="M14 165.5h30M76 165.5h30" stroke="#c9a14a" strokeOpacity=".5" strokeWidth=".4" />
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  )
}

/** A ring of words turning slowly, pinned beside a frame. */
export function TextRing({ text, className = '' }) {
  const id = `ring-${text.length}-${text.charCodeAt(0)}`
  return (
    <motion.svg aria-hidden="true" viewBox="0 0 200 200" className={`pointer-events-none ${className}`}
      animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
      <defs><path id={id} d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" /></defs>
      <text fontFamily="'Cormorant Garamond', serif" fontStyle="italic" fontSize="15.5" letterSpacing="2" fill="#e9e1d3" fillOpacity=".75">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
      <circle cx="100" cy="100" r="6" fill="#8e1b22" />
      <path d="M100 82 L104 100 L100 118 L96 100Z" fill="#c9a14a" />
    </motion.svg>
  )
}

/** Bats that cross the entrance now and then. */
export function Bats() {
  const bats = [
    { top: '18%', d: 0, dur: 14, s: 1 },
    { top: '30%', d: 3, dur: 17, s: 0.6 },
    { top: '12%', d: 7, dur: 12, s: 0.8 },
    { top: '40%', d: 10, dur: 19, s: 0.5 },
  ]
  return bats.map((b, i) => (
    <div key={i} aria-hidden="true" className="bat-fly pointer-events-none absolute left-0" style={{ top: b.top, animationDuration: `${b.dur}s`, animationDelay: `${b.d}s` }}>
      <svg viewBox="0 0 60 26" style={{ width: 54 * b.s }} className="bat-wings fill-[#030203] drop-shadow-[0_0_8px_rgba(142,27,34,.6)]">
        <path d="M30 10c-2-3-2-6 0-8 2 2 2 5 0 8zM30 9c-6-6-14-8-22-5 4 1 6 4 6 7-4-2-9-1-13 2 6 0 10 3 12 7 4-4 11-7 17-6zm0 0c6-6 14-8 22-5-4 1-6 4-6 7 4-2 9-1 13 2-6 0-10 3-12 7-4-4-11-7-17-6z" />
      </svg>
    </div>
  ))
}
