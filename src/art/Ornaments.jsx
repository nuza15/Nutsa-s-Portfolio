import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { reducedMotion } from './useCanvas'

const GOLD = 'url(#orn-gold)'

/** Shared gradients for all ornaments on the page. */
export function OrnamentDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="orn-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a5418" /><stop offset=".3" stopColor="#f3d98b" /><stop offset=".55" stopColor="#b8892f" />
          <stop offset=".75" stopColor="#fff1c4" /><stop offset="1" stopColor="#7a5418" />
        </linearGradient>
        <radialGradient id="orn-bone" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#f6efe2" /><stop offset="1" stopColor="#a99c86" /></radialGradient>
        <g id="orn-rose">
          <circle r="7" fill="#7d0d1c" />
          <path d="M0-7C5-7 7-2 5 2 3 6-3 7-6 3-8 0-6-6 0-7Z" fill="#b3162c" />
          <path d="M-1-4C3-5 5-1 3 2 1 4-3 4-4 1-4-2-3-4-1-4Z" fill="#e0344a" />
          <path d="M0-2C2-2 2 1 0 1-1 1-2 0 0-2Z" fill="#7d0d1c" />
        </g>
        <g id="orn-leaf"><path d="M0 0C3-4 9-4 12 0 9 4 3 4 0 0Z" fill="#2f4a2a" /><path d="M1 0H11" stroke="#1a2a17" strokeWidth=".6" /></g>
      </defs>
    </svg>
  )
}

/** One filigree corner: scrolls, a fleur and a little rose. */
function Corner({ className, flip = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 160" className={`pointer-events-none fixed z-40 size-20 sm:size-36 ${className}`} style={{ transform: flip }}>
      <g fill="none" stroke={GOLD} strokeLinecap="round">
        <path d="M6 154V30C6 16 16 6 30 6H154" strokeWidth="2.2" />
        <path d="M14 154V36C14 24 24 14 36 14H154" strokeWidth=".8" opacity=".7" />
        <path d="M14 60C30 58 40 48 42 32 30 34 22 44 26 54 34 52 36 44 32 40" strokeWidth="1.6" />
        <path d="M60 14C58 30 48 40 32 42 34 30 44 22 54 26 52 34 44 36 40 32" strokeWidth="1.6" />
        <path d="M26 54C40 70 46 90 40 112 36 98 38 84 46 76" strokeWidth="1.1" />
        <path d="M54 26C70 40 90 46 112 40 98 36 84 38 76 46" strokeWidth="1.1" />
        <circle cx="22" cy="22" r="5" strokeWidth="1.2" />
      </g>
      <use href="#orn-rose" transform="translate(44 44) scale(1.1)" />
      <use href="#orn-leaf" transform="translate(48 50) rotate(40)" />
      <use href="#orn-leaf" transform="translate(50 46) rotate(-130) scale(-1 1)" />
      {[[40, 112], [112, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill={GOLD} />)}
    </svg>
  )
}

export function Corners() {
  return (
    <>
      <Corner className="left-1 top-1 sm:left-2 sm:top-2" />
      <Corner className="right-1 top-1 sm:right-2 sm:top-2" flip="scaleX(-1)" />
      <Corner className="bottom-1 left-1 sm:bottom-2 sm:left-2" flip="scaleY(-1)" />
      <Corner className="bottom-1 right-1 sm:bottom-2 sm:right-2" flip="scale(-1,-1)" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-2 z-40 rounded-[3px] border border-[#c9a14a]/25 sm:inset-4" />
    </>
  )
}

/** Rose petals drifting down across the whole page. */
export function Petals() {
  const petals = Array.from({ length: 16 }, (_, i) => ({
    left: (i * 37) % 100, dur: 13 + (i % 6) * 3, delay: -((i * 2.3) % 18), size: 8 + (i % 4) * 3, hue: ['#b3162c', '#8e1b2a', '#e0344a', '#5c0a1a'][i % 4], sway: i % 2 ? 'petal-a' : 'petal-b',
  }))
  return petals.map((p, i) => (
    <span key={i} aria-hidden="true" className={`petal ${p.sway} pointer-events-none fixed top-0 z-30`}
      style={{ left: `${p.left}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}>
      <span className="petal-spin block" style={{ width: p.size, height: p.size * 0.75, background: `radial-gradient(circle at 30% 30%, ${p.hue}, #2a0610)`, borderRadius: '60% 40% 60% 40% / 70% 50% 50% 30%' }} />
    </span>
  ))
}

/** Gold sparks that fall from the pointer as it moves. */
export function SparkTrail() {
  const ref = useRef(null)
  useEffect(() => {
    if (reducedMotion() || !matchMedia('(pointer: fine)').matches) return
    const c = ref.current, x = c.getContext('2d')
    let raf = 0, sparks = []
    const size = () => { c.width = innerWidth; c.height = innerHeight }
    const move = (e) => { for (let i = 0; i < 2; i++) sparks.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.4, vy: Math.random() * 0.6 - 0.8, l: 1, s: 1 + Math.random() * 2.2, star: Math.random() < 0.25 }) }
    const loop = () => {
      x.clearRect(0, 0, c.width, c.height)
      sparks = sparks.filter((p) => (p.l -= 0.018) > 0)
      for (const p of sparks) {
        p.vy += 0.035; p.x += p.vx; p.y += p.vy
        x.globalAlpha = p.l
        x.fillStyle = p.l > 0.6 ? '#fff1c4' : '#c9a14a'
        if (p.star) { x.save(); x.translate(p.x, p.y); x.rotate(p.l * 4); x.fillRect(-p.s * 1.6, -0.4, p.s * 3.2, 0.8); x.fillRect(-0.4, -p.s * 1.6, 0.8, p.s * 3.2); x.restore() }
        else x.fillRect(p.x, p.y, p.s, p.s)
      }
      x.globalAlpha = 1
      if (sparks.length > 260) sparks.splice(0, sparks.length - 260)
      raf = requestAnimationFrame(loop)
    }
    size(); loop()
    addEventListener('resize', size); addEventListener('pointermove', move)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[260]" />
}

/** Ivy hanging from the top of the entrance. */
export function Ivy({ className = '', flip }) {
  const strands = [[30, 200], [70, 320], [110, 150], [150, 260], [195, 120]]
  return (
    <svg aria-hidden="true" viewBox="0 0 220 340" className={`pointer-events-none absolute ${className}`} style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <path d="M0 6C60 14 140 4 220 10" stroke="#2a1c1a" strokeWidth="5" fill="none" />
      {strands.map(([x, len], i) => {
        const pts = Array.from({ length: Math.floor(len / 22) }, (_, k) => [x + Math.sin(k * 0.9 + i) * 8, 10 + k * 22])
        return (
          <g key={i} className="ivy-sway" style={{ transformOrigin: `${x}px 8px`, animationDelay: `${i * -0.8}s` }}>
            <path d={`M${x} 8 ${pts.map(([px, py]) => `L${px} ${py}`).join(' ')}`} stroke="#2a3a24" strokeWidth="1.4" fill="none" />
            {pts.map(([px, py], k) => (
              <use key={k} href="#orn-leaf" transform={`translate(${px} ${py}) rotate(${k % 2 ? 30 : 150}) scale(${1.1 - k * 0.04})`} />
            ))}
            {i % 2 === 0 && <use href="#orn-rose" transform={`translate(${pts.at(-1)[0]} ${pts.at(-1)[1] + 8}) scale(1.2)`} />}
          </g>
        )
      })}
    </svg>
  )
}

/** A spider web in a corner, with its spider on a thread. */
export function Web({ className = '', flip }) {
  const rings = [30, 55, 80, 108]
  const spokes = Array.from({ length: 8 }, (_, i) => (i / 7) * (Math.PI / 2))
  return (
    <svg aria-hidden="true" viewBox="0 0 140 220" className={`pointer-events-none absolute ${className}`} style={{ transform: flip ? 'scaleX(-1)' : undefined }}>
      <g stroke="#e9e1d3" strokeOpacity=".28" strokeWidth=".7" fill="none">
        {spokes.map((a, i) => <path key={i} d={`M0 0L${Math.cos(a) * 130} ${Math.sin(a) * 130}`} />)}
        {rings.map((r) => (
          <path key={r} d={spokes.map((a, i) => `${i ? 'Q' + (Math.cos(a - 0.11) * r * 0.86).toFixed(1) + ' ' + (Math.sin(a - 0.11) * r * 0.86).toFixed(1) + ' ' : 'M'}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`).join(' ')} />
        ))}
      </g>
      <g className="spider-drop">
        <path d="M70 40V150" stroke="#e9e1d3" strokeOpacity=".4" strokeWidth=".6" />
        <g transform="translate(70 156)" fill="#050305">
          <ellipse rx="5" ry="6" /><circle cy="-7" r="3.5" />
          {[-1, 1].map((s) => [0, 1, 2, 3].map((k) => <path key={`${s}${k}`} d={`M0 ${-2 + k * 2}q${s * 7} ${-6 + k * 3} ${s * 11} ${2 + k * 3}`} stroke="#050305" strokeWidth="1" fill="none" />))}
          <circle cx="-1.2" cy="-8" r=".7" fill="#b3242e" /><circle cx="1.2" cy="-8" r=".7" fill="#b3242e" />
        </g>
      </g>
    </svg>
  )
}

/** A wrought-iron lantern hanging on a chain, swinging slowly. */
export function Lantern({ className = '', len = 120, delay = 0 }) {
  return (
    <div aria-hidden="true" className={`lantern-swing pointer-events-none absolute top-0 ${className}`} style={{ animationDelay: `${delay}s` }}>
      <svg viewBox={`0 0 60 ${len + 90}`} style={{ width: 60, height: len + 90 }}>
        <path d={`M30 0V${len}`} stroke={GOLD} strokeWidth="1.6" strokeDasharray="5 3" />
        <g transform={`translate(30 ${len})`}>
          <circle r="5" fill="none" stroke={GOLD} strokeWidth="1.5" />
          <path d="M-14 12L0 2 14 12Z" fill="#1a1012" stroke={GOLD} />
          <rect x="-12" y="12" width="24" height="40" fill="rgba(255,170,80,.28)" stroke={GOLD} strokeWidth="1.4" />
          <path d="M-12 12V52M-4 12V52M4 12V52M12 12V52" stroke="#1a1012" strokeWidth="1.2" />
          <ellipse cx="0" cy="34" rx="5" ry="8" fill="#ffd27a" className="candle-flame" />
          <circle cx="0" cy="32" r="22" fill="rgba(255,180,90,.16)" />
          <path d="M-14 52H14L8 60H-8Z" fill="#1a1012" stroke={GOLD} />
          <path d="M0 60V70" stroke={GOLD} strokeWidth="1.4" />
          <path d="M0 70l-3 4h6z" fill={GOLD} />
        </g>
      </svg>
    </div>
  )
}

/** Divider medallion: a skull in a wreath of roses, wings of filigree. */
export function Medallion() {
  const roses = Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2)
  return (
    <motion.div aria-hidden="true" initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }}
      className="relative mx-auto flex items-center justify-center py-6">
      <svg viewBox="0 0 520 160" className="w-[min(92vw,620px)]">
        {/* filigree wings */}
        {[1, -1].map((s) => (
          <g key={s} transform={`translate(260 80) scale(${s} 1)`} fill="none" stroke={GOLD} strokeLinecap="round">
            <path d="M70 0H250" strokeWidth="1.4" />
            <path d="M70 -6C110 -40 150 -40 170 -14 150 -4 130 -16 140 -28" strokeWidth="1.4" />
            <path d="M70 6C110 40 150 40 170 14 150 4 130 16 140 28" strokeWidth="1.4" />
            <path d="M175 0C195 -22 225 -22 235 -6 225 2 212 -6 218 -14" strokeWidth="1" />
            <path d="M175 0C195 22 225 22 235 6 225 -2 212 6 218 14" strokeWidth="1" />
            <circle cx="250" cy="0" r="3" fill={GOLD} />
            <use href="#orn-rose" transform="translate(170 0) scale(.8)" />
          </g>
        ))}
        <g transform="translate(260 80)">
          <circle r="66" fill="#0d0709" stroke={GOLD} strokeWidth="2.4" />
          <circle r="60" fill="none" stroke={GOLD} strokeWidth=".6" strokeDasharray="2 3" />
          {roses.map((a, i) => (
            <g key={i}>
              <use href="#orn-leaf" transform={`translate(${Math.cos(a) * 50} ${Math.sin(a) * 50}) rotate(${(a * 180) / Math.PI + 90})`} />
              <use href="#orn-rose" transform={`translate(${Math.cos(a + 0.22) * 50} ${Math.sin(a + 0.22) * 50}) scale(${i % 2 ? 0.75 : 0.95})`} />
            </g>
          ))}
          {/* skull */}
          <g fill="url(#orn-bone)">
            <path d="M0 -34C20 -34 30 -20 30 -4 30 6 25 12 20 15V24H-20V15C-25 12 -30 6 -30 -4 -30 -20 -20 -34 0 -34Z" />
            <rect x="-16" y="22" width="32" height="10" rx="3" />
          </g>
          <g fill="#0d0709">
            <path d="M-17 -6C-9 -10 -4 -4 -6 2 -8 8 -18 8 -19 2-20 -2-19 -5-17 -6Z" />
            <path d="M17 -6C9 -10 4 -4 6 2 8 8 18 8 19 2 20 -2 19 -5 17 -6Z" />
            <path d="M0 6L-4 14H4Z" />
            {[-12, -6, 0, 6, 12].map((x) => <rect key={x} x={x - 1} y="22" width="2" height="9" />)}
          </g>
          <circle cx="-11" cy="-1" r="2" fill="#b3242e" className="eye-glow" /><circle cx="11" cy="-1" r="2" fill="#b3242e" className="eye-glow" />
          <path d="M-8 -30C-4 -26 4 -26 8 -30" stroke="#a99c86" strokeWidth=".8" fill="none" />
        </g>
      </svg>
    </motion.div>
  )
}

/** Gold corner brackets that turn a placard into a museum label. */
export function LabelFrame() {
  const c = 'M2 34V10C2 6 6 2 10 2H34M2 18C10 18 18 10 18 2'
  return (
    <>
      {['left-0 top-0', 'right-0 top-0 -scale-x-100', 'bottom-0 left-0 -scale-y-100', 'bottom-0 right-0 -scale-100'].map((p) => (
        <svg key={p} aria-hidden="true" viewBox="0 0 36 36" className={`pointer-events-none absolute size-9 ${p}`}><path d={c} fill="none" stroke={GOLD} strokeWidth="1.6" /><circle cx="10" cy="10" r="2" fill={GOLD} /></svg>
      ))}
    </>
  )
}
