import { makeNoise, rng } from '../useCanvas'

const INKS = [
  { name: 'Iron gall', ink: [28, 20, 22], accent: [142, 27, 34] },
  { name: 'Lamp black', ink: [16, 16, 20], accent: [40, 60, 120] },
  { name: 'Oak', ink: [52, 30, 18], accent: [120, 30, 60] },
]

/** V. Ink drifts across old parchment on invisible currents. Your cursor is the quill: drag to stir, click to drop ink. */
export function inkRequiem(ctx, state) {
  let seed = 9, r, noise, layer, L, ps = [], inkSet, age = 0

  const parchment = () => {
    const { w, h, dpr } = state
    layer = document.createElement('canvas'); layer.width = w * dpr; layer.height = h * dpr
    L = layer.getContext('2d'); L.setTransform(dpr, 0, 0, dpr, 0, 0)
    r = rng(seed * 2654435761); noise = makeNoise(seed); inkSet = INKS[seed % INKS.length]
    const g = L.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.1, w / 2, h / 2, Math.max(w, h) * 0.75)
    g.addColorStop(0, '#efe3c8'); g.addColorStop(0.7, '#dcc7a0'); g.addColorStop(1, '#9c7f55')
    L.fillStyle = g; L.fillRect(0, 0, w, h)
    for (let i = 0; i < 1400; i++) { // fibres and stains
      L.fillStyle = `rgba(${90 + r() * 40},${60 + r() * 30},${30},${r() * 0.06})`
      const s = r() * 3 + 0.5; L.fillRect(r() * w, r() * h, s * (r() < 0.5 ? 6 : 1), s)
    }
    for (let i = 0; i < 6; i++) {
      const x = r() * w, y = r() * h, rad = 30 + r() * 90
      const s = L.createRadialGradient(x, y, rad * 0.6, x, y, rad)
      s.addColorStop(0, 'rgba(150,110,60,0)'); s.addColorStop(0.9, 'rgba(150,110,60,.06)'); s.addColorStop(1, 'rgba(150,110,60,0)')
      L.fillStyle = s; L.fillRect(x - rad, y - rad, rad * 2, rad * 2)
    }
    // ruled margins, like a manuscript
    L.strokeStyle = 'rgba(142,27,34,.28)'; L.lineWidth = 1
    L.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88)
    L.strokeRect(w * 0.08 + 6, h * 0.06 + 6, w * 0.84 - 12, h * 0.88 - 12)
    ps = Array.from({ length: 420 }, () => spawn())
    drawInitial()
    age = 0
  }
  const spawn = (x, y) => ({
    x: x ?? r() * state.w, y: y ?? r() * state.h, life: 60 + r() * 220,
    gold: r() < 0.05, accent: r() < 0.2, w: 0.4 + r() * 0.9,
  })

  // an illuminated capital, like the first letter of a manuscript page
  const drawInitial = () => {
    const { w, h } = state, s = Math.min(w, h) * 0.2, x = w * 0.08 + 16, y = h * 0.06 + 16
    const paint = () => {
      L.save()
      L.fillStyle = '#1d2a5c'; L.fillRect(x, y, s, s)
      L.strokeStyle = '#c9a14a'; L.lineWidth = 3; L.strokeRect(x + 3, y + 3, s - 6, s - 6)
      L.fillStyle = 'rgba(201,161,74,.35)'
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; L.beginPath(); L.arc(x + s / 2 + Math.cos(a) * s * 0.36, y + s / 2 + Math.sin(a) * s * 0.36, 2, 0, 7); L.fill() }
      L.font = `${s * 0.8}px "Grenze Gotisch", serif`; L.textAlign = 'center'; L.textBaseline = 'middle'
      const g = L.createLinearGradient(x, y, x + s, y + s); g.addColorStop(0, '#fff1c4'); g.addColorStop(0.5, '#c9a14a'); g.addColorStop(1, '#8a6424')
      L.fillStyle = '#7d0d1c'; L.fillText('N', x + s / 2 + 2, y + s / 2 + 4)
      L.fillStyle = g; L.fillText('N', x + s / 2, y + s / 2 + 2)
      L.restore()
    }
    if (document.fonts?.load) document.fonts.load(`${Math.round(s * 0.8)}px "Grenze Gotisch"`).then(paint, paint)
    else paint()
  }

  return {
    resize() { parchment() },
    reseed() { seed++; parchment() },
    down(x, y) {
      // an ink blot that spreads its own little stream
      const b = 8 + Math.random() * 10
      L.fillStyle = `rgba(${inkSet.ink.join(',')},.85)`
      L.beginPath()
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.3) { const rr = b * (0.75 + Math.random() * 0.5); L.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) }
      L.fill()
      for (let i = 0; i < 8; i++) { const a = Math.random() * 6.28, d = b + Math.random() * 16; L.beginPath(); L.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, Math.random() * 2.4, 0, 7); L.fill() }
      for (let i = 0; i < 80; i++) ps.push(spawn(x + (Math.random() - 0.5) * b, y + (Math.random() - 0.5) * b))
    },
    frame(t, dt) {
      const { w, h, pointer } = state
      age += dt
      const z = t * 0.05, sc = 0.0028
      for (let n = 0; n < 2; n++) {
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i]
          // curl of the noise field gives swirling, non-crossing currents
          const e = 0.8
          const n1 = noise(p.x * sc, (p.y + e) * sc + z), n2 = noise(p.x * sc, (p.y - e) * sc + z)
          const n3 = noise((p.x + e) * sc, p.y * sc + z), n4 = noise((p.x - e) * sc, p.y * sc + z)
          let vx = ((n1 - n2) / (2 * e * sc)) * 0.9, vy = (-(n3 - n4) / (2 * e * sc)) * 0.9
          if (pointer.inside) { // the quill makes a whirlpool
            const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy, f = Math.exp(-d2 / 5000) * (pointer.down ? 5 : 2.2)
            vx += -dy * f * 0.05; vy += dx * f * 0.05
          }
          const nx = p.x + vx, ny = p.y + vy
          const c = p.gold ? [196, 154, 62] : p.accent ? inkSet.accent : inkSet.ink
          L.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${p.gold ? 0.6 : 0.14 + Math.min(0.14, p.life / 1500)})`
          L.lineWidth = p.gold ? 1.3 : p.w
          L.beginPath(); L.moveTo(p.x, p.y); L.lineTo(nx, ny); L.stroke()
          p.x = nx; p.y = ny; p.life -= 1
          if (p.life < 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) ps[i] = spawn()
        }
      }
      if (ps.length > 900) ps.splice(0, ps.length - 900)
      ctx.drawImage(layer, 0, 0, w, h)
      // vignette, and a slow breathing candle glow over the page
      const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.72)
      v.addColorStop(0, 'rgba(40,20,10,0)'); v.addColorStop(1, `rgba(30,14,8,${0.5 + Math.sin(t * 0.8) * 0.04})`)
      ctx.fillStyle = v; ctx.fillRect(0, 0, w, h)
      // after a while the page is full: fade it back toward parchment a little
      if (age > 45) { age = 0; L.fillStyle = 'rgba(232,218,190,.35)'; L.fillRect(0, 0, w, h); drawInitial() }
    },
  }
}
export const INK_NAMES = INKS.map((i) => i.name)
