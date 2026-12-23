import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react'

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const C = 200

function hash(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
const pt = (r, i, n = 26) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [C + Math.cos(a) * r, C + Math.sin(a) * r] }
const f = (n) => n.toFixed(1)

/** The old method: drop the vowels and repeated letters, keep what is left. */
export function sigilLetters(name) {
  const up = name.toUpperCase().replace(/[^A-Z]/g, '')
  const uniq = [...new Set(up)]
  const cons = uniq.filter((c) => !'AEIOU'.includes(c))
  return cons.length >= 3 ? cons : uniq
}

export const mottoFor = (name) => `SIGILLVM · ${(name || 'Nutsa').toUpperCase().replace(/U/g, 'V').replace(/[^A-Z ]/g, '').trim().slice(0, 18)} · MMXXVI`

/** VI. Type a name and it becomes a seal: each letter is a point on the wheel, joined in order. */
const Sigil = forwardRef(function Sigil({ name }, ref) {
  const svg = useRef(null)
  const letters = useMemo(() => sigilLetters(name || 'Nutsa'), [name])
  const h = hash(name.toLowerCase() || 'nutsa')
  const starN = 5 + (h % 5), starStep = starN === 6 ? 1 : 2
  const rays = 12 + (h % 4) * 6

  // the seal's line: from letter to letter, bowing toward the centre
  const pts = letters.map((c) => pt(118, ABC.indexOf(c)))
  let d = ''
  pts.forEach(([x, y], i) => {
    if (!i) { d = `M${f(x)} ${f(y)}`; return }
    const [px, py] = pts[i - 1]
    const mx = (x + px) / 2, my = (y + py) / 2
    const k = 0.35 + ((h >> i) % 5) * 0.08
    d += ` Q${f(mx + (C - mx) * k)} ${f(my + (C - my) * k)} ${f(x)} ${f(y)}`
  })
  const [sx, sy] = pts[0] ?? [C, C]
  const [ex, ey] = pts.at(-1) ?? [C, C]
  const [qx, qy] = pts.at(-2) ?? [C, C - 1]
  const ang = Math.atan2(ey - qy, ex - qx) + Math.PI / 2

  const star = Array.from({ length: starN }, (_, i) => pt(70, (i * starStep) % starN, starN))

  useImperativeHandle(ref, () => ({
    save() {
      const src = new XMLSerializer().serializeToString(svg.current)
      const img = new Image()
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = 1200
        const x = c.getContext('2d'); x.fillStyle = '#0a0708'; x.fillRect(0, 0, 1200, 1200); x.drawImage(img, 0, 0, 1200, 1200)
        const a = document.createElement('a'); a.download = `sigil-${(name || 'nutsa').toLowerCase().replace(/\W+/g, '-')}.png`; a.href = c.toDataURL('image/png'); a.click()
      }
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src)
    },
  }), [name])

  return (
    <svg ref={svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label={`A sigil made from the name ${name}`}>
      <defs>
        <radialGradient id="sg-bg" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#2a1418" />
          <stop offset="1" stopColor="#0a0708" />
        </radialGradient>
        <linearGradient id="sg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d98b" />
          <stop offset=".5" stopColor="#c9a14a" />
          <stop offset="1" stopColor="#8a6424" />
        </linearGradient>
        <filter id="sg-glow"><feGaussianBlur stdDeviation="2.4" /><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <rect width="400" height="400" fill="url(#sg-bg)" />

      <g className="sigil-spin" style={{ transformOrigin: '200px 200px' }}>
        <circle cx={C} cy={C} r="188" fill="none" stroke="#c9a14a" strokeOpacity=".55" />
        <circle cx={C} cy={C} r="182" fill="none" stroke="#c9a14a" strokeOpacity=".3" strokeDasharray="1 5" />
        {Array.from({ length: 26 }, (_, i) => {
          const [x, y] = pt(166, i)
          const on = letters.includes(ABC[i])
          return (
            <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="'Grenze Gotisch', 'UnifrakturMaguntia', serif" fontSize={on ? 17 : 13}
              fill={on ? 'url(#sg-gold)' : '#e9e1d3'} fillOpacity={on ? 1 : 0.28} transform={`rotate(${(i / 26) * 360} ${x} ${y})`}>
              {ABC[i]}
            </text>
          )
        })}
        <circle cx={C} cy={C} r="150" fill="none" stroke="#c9a14a" strokeOpacity=".5" />
        {Array.from({ length: rays }, (_, i) => {
          const [x1, y1] = pt(150, i, rays), [x2, y2] = pt(i % 2 ? 142 : 136, i, rays)
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9a14a" strokeOpacity=".6" />
        })}
      </g>

      {/* inner star and moons */}
      <polygon points={star.map((p) => p.map(f).join(',')).join(' ')} fill="none" stroke="#8e1b22" strokeOpacity=".7" />
      <circle cx={C} cy={C} r="70" fill="none" stroke="#8e1b22" strokeOpacity=".45" />
      {[0, 1, 2, 3].map((k) => {
        const [x, y] = pt(132, k, 4)
        return (
          <g key={k} transform={`translate(${f(x)} ${f(y)})`}>
            <circle r="7" fill="#e9e1d3" fillOpacity=".85" />
            <circle r="7" cx={k % 2 ? 3 : -3} fill="#14090b" />
          </g>
        )
      })}

      {/* the seal itself */}
      <g key={letters.join('')} filter="url(#sg-glow)">
        <path d={d} fill="none" stroke="url(#sg-gold)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" className="sigil-draw" />
        <circle cx={sx} cy={sy} r="6" fill="none" stroke="url(#sg-gold)" strokeWidth="2.6" className="sigil-pop" />
        <line x1={ex - Math.cos(ang) * 9} y1={ey - Math.sin(ang) * 9} x2={ex + Math.cos(ang) * 9} y2={ey + Math.sin(ang) * 9} stroke="url(#sg-gold)" strokeWidth="3.2" strokeLinecap="round" className="sigil-pop" style={{ animationDelay: '1.6s' }} />
        {pts.slice(1, -1).map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill="#f3d98b" className="sigil-pop" style={{ animationDelay: `${0.3 + i * 0.15}s` }} />)}
      </g>

    </svg>
  )
})

export default Sigil
