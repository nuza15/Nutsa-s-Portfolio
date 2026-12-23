import { useEffect, useRef } from 'react'
import { makeNoise, reducedMotion } from './useCanvas'

// Coloured smoke that drifts behind the whole gallery, with gold dust and a lantern that follows the pointer.
const SMOKE = [
  [142, 27, 34], [70, 24, 92], [20, 60, 80], [120, 60, 20], [90, 10, 40], [40, 20, 70],
]

export default function Atmosphere() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d')
    const noise = makeNoise(4)
    const still = reducedMotion()
    const S = 0.33 // drawn at a third of the size, then scaled up: smoke loves blur
    let w = 0, h = 0, raf = 0, scrollY = window.scrollY
    const lamp = { x: -999, y: -999, tx: -999, ty: -999 }
    const blobs = Array.from({ length: 11 }, (_, i) => ({ i, c: SMOKE[i % SMOKE.length], r: 0.35 + (i % 4) * 0.12 }))
    const dust = Array.from({ length: 90 }, (_, i) => ({ x: Math.random(), y: Math.random(), s: 0.5 + Math.random() * 1.6, v: 0.004 + Math.random() * 0.012, p: i }))

    const size = () => { w = Math.ceil(innerWidth * S); h = Math.ceil(innerHeight * S); c.width = w; c.height = h }
    const draw = (now) => {
      const t = now / 1000
      x.globalCompositeOperation = 'source-over'
      x.fillStyle = '#08050a'; x.fillRect(0, 0, w, h)
      x.globalCompositeOperation = 'lighter'
      const par = scrollY * S * 0.08
      for (const b of blobs) {
        const bx = (0.5 + noise(b.i * 3.1, t * 0.03) * 0.9) * w
        const by = (0.5 + noise(b.i * 7.7 + 40, t * 0.025) * 0.9) * h - (par * (1 + b.i % 3)) % (h * 1.4) + h * 0.2
        const rr = Math.max(w, h) * b.r * (1 + 0.2 * Math.sin(t * 0.2 + b.i))
        const g = x.createRadialGradient(bx, by, 0, bx, by, rr)
        const [r, gg, bb] = b.c
        g.addColorStop(0, `rgba(${r},${gg},${bb},.24)`); g.addColorStop(0.5, `rgba(${r},${gg},${bb},.08)`); g.addColorStop(1, `rgba(${r},${gg},${bb},0)`)
        x.fillStyle = g; x.fillRect(bx - rr, by - rr, rr * 2, rr * 2)
      }
      // the lantern
      lamp.x += (lamp.tx - lamp.x) * 0.08; lamp.y += (lamp.ty - lamp.y) * 0.08
      if (lamp.x > -500) {
        const lr = 140 * S * 3
        const g = x.createRadialGradient(lamp.x, lamp.y, 0, lamp.x, lamp.y, lr)
        g.addColorStop(0, 'rgba(255,190,110,.22)'); g.addColorStop(1, 'rgba(255,190,110,0)')
        x.fillStyle = g; x.fillRect(lamp.x - lr, lamp.y - lr, lr * 2, lr * 2)
      }
      // gold dust rising
      for (const d of dust) {
        d.y -= d.v * 0.016; d.x += Math.sin(t * 0.5 + d.p) * 0.0004
        if (d.y < -0.02) { d.y = 1.02; d.x = Math.random() }
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + d.p))
        x.fillStyle = `rgba(243,217,139,${0.55 * tw})`
        x.fillRect(d.x * w, d.y * h, d.s * S * 2, d.s * S * 2)
      }
    }
    const loop = (now) => { draw(now); raf = requestAnimationFrame(loop) }
    const move = (e) => { lamp.tx = e.clientX * S; lamp.ty = e.clientY * S; if (lamp.x < -500) { lamp.x = lamp.tx; lamp.y = lamp.ty } }
    const onScroll = () => { scrollY = window.scrollY }
    size(); draw(performance.now())
    if (!still) raf = requestAnimationFrame(loop)
    addEventListener('resize', size); addEventListener('pointermove', move); addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('scroll', onScroll) }
  }, [])
  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full blur-[6px]" />
      {/* engraved diamond lattice, like leaded glass, very faint */}
      <div aria-hidden="true" className="lattice pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_40%,rgba(0,0,0,.75))]" />
    </>
  )
}
