import { rng } from '../useCanvas'

// Glass palettes: [background glass, ...cell glass]. Colours are the lit colour of the glass.
const GLASSES = [
  { name: 'Chartres', bg: '#14275e', cells: ['#c21f3a', '#2a5fd8', '#e3a92b', '#1d8f6a', '#7a3db8', '#d9532b'] },
  { name: 'Absinthe', bg: '#0f3b2a', cells: ['#7ad148', '#d8b93a', '#6a2a9c', '#1e9e8a', '#c43b6a', '#e8e0a0'] },
  { name: 'Blood moon', bg: '#2a0710', cells: ['#d11f2f', '#f2b134', '#7d0d1c', '#ff6a3d', '#3a1a6e', '#f4e2c0'] },
  { name: 'Nightshade', bg: '#1a0d3a', cells: ['#8a3fe0', '#e04fa0', '#2fb6d8', '#f2c14e', '#3d2bb0', '#b7f0ff'] },
]

function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255] }
const polar = (r, a) => [Math.cos(a) * r, Math.sin(a) * r]

/** Builds one sector's glass cells (in unit coordinates, sector centred on angle 0). */
function buildCells(N, r) {
  const th = (Math.PI * 2) / N
  const cells = []
  const pick = () => Math.floor(r() * 6)

  // ring 1: vesica petals
  {
    const p = new Path2D(), r0 = 0.15, r1 = 0.36, w = th * 0.42
    p.moveTo(...polar(r0, 0))
    p.bezierCurveTo(...polar(r0 + 0.07, -w), ...polar(r1 - 0.06, -w * 0.9), ...polar(r1, 0))
    p.bezierCurveTo(...polar(r1 - 0.06, w * 0.9), ...polar(r0 + 0.07, w), ...polar(r0, 0))
    cells.push({ path: p, c: pick(), at: polar((r0 + r1) / 2, 0) })
  }
  // small roundel between petals
  {
    const p = new Path2D(), [x, y] = polar(0.3, th / 2), rr = 0.034
    p.arc(x, y, rr, 0, Math.PI * 2)
    cells.push({ path: p, c: pick(), at: [x, y] })
  }
  // ring 2: lancet (pointed arch pointing outward), split in two lights
  for (const side of [-1, 1]) {
    const p = new Path2D(), r0 = 0.4, r1 = 0.6, a = side * th * 0.17, w = th * 0.12
    p.moveTo(...polar(r0, a - w)); p.lineTo(...polar(r1 - 0.04, a - w))
    p.quadraticCurveTo(...polar(r1, a - w * 0.6), ...polar(r1 + 0.03, a))
    p.quadraticCurveTo(...polar(r1, a + w * 0.6), ...polar(r1 - 0.04, a + w))
    p.lineTo(...polar(r0, a + w)); p.closePath()
    cells.push({ path: p, c: pick(), at: polar(0.5, a) })
  }
  // trefoil above the lancets
  {
    const [cx, cy] = polar(0.68, 0)
    for (let k = 0; k < 3; k++) {
      const p = new Path2D(), [ox, oy] = polar(0.026, (k * Math.PI * 2) / 3)
      p.arc(cx + ox, cy + oy, 0.024, 0, Math.PI * 2)
      cells.push({ path: p, c: pick(), at: [cx + ox, cy + oy] })
    }
  }
  // ring 3: big roundel with a quatrefoil in it, between sectors
  {
    const [cx, cy] = polar(0.76, th / 2), rr = Math.min(0.11, 0.76 * Math.sin(th / 2) * 0.82)
    const p = new Path2D(); p.arc(cx, cy, rr, 0, Math.PI * 2)
    cells.push({ path: p, c: pick(), at: [cx, cy] })
    for (let k = 0; k < 4; k++) {
      const q = new Path2D(), [ox, oy] = polar(rr * 0.42, (k * Math.PI) / 2 + Math.PI / 4)
      q.arc(cx + ox, cy + oy, rr * 0.36, 0, Math.PI * 2)
      cells.push({ path: q, c: pick(), at: [cx + ox, cy + oy] })
    }
  }
  // outer band: two cells per sector
  for (const k of [0, 1]) {
    const p = new Path2D(), a0 = -th / 2 + (k * th) / 2 + 0.01, a1 = a0 + th / 2 - 0.02
    p.arc(0, 0, 0.97, a0, a1); p.arc(0, 0, 0.89, a1, a0, true); p.closePath()
    cells.push({ path: p, c: pick(), at: polar(0.93, (a0 + a1) / 2) })
  }
  return cells
}

/** I. A rose window that is lit by your cursor, like the sun moving across it. */
export function roseWindow(ctx, state) {
  const glowC = document.createElement('canvas'), gx = glowC.getContext('2d')
  let seed = 3, r, N, glass, cells, centre, bloom = 1, spin = 0
  const sun = { x: 0, y: 0 }
  const setup = () => {
    r = rng(seed * 7919)
    N = [8, 10, 12, 16][Math.floor(r() * 4)]
    glass = GLASSES[seed % GLASSES.length]
    cells = buildCells(N, r).map((c) => ({ ...c, rgb: hexRgb(glass.cells[c.c]), flick: r() * 6 }))
    centre = Array.from({ length: 6 }, () => hexRgb(glass.cells[Math.floor(r() * 6)]))
    bloom = 0
  }
  setup()

  return {
    reseed() { seed++; setup() },
    down() { seed++; setup() },
    frame(t, dt) {
      const { w, h, pointer } = state
      const R = Math.min(w, h) * 0.46, cx = w / 2, cy = h / 2
      // the sun drifts on its own until you move it
      const tx = pointer.inside ? pointer.x : cx + Math.cos(t * 0.35) * R * 0.7
      const ty = pointer.inside ? pointer.y : cy + Math.sin(t * 0.5) * R * 0.55
      sun.x += (tx - sun.x) * Math.min(1, dt * 4)
      sun.y += (ty - sun.y) * Math.min(1, dt * 4)
      bloom = Math.min(1, bloom + dt * 0.9)
      spin += dt * 0.02
      const eb = 1 - Math.pow(1 - bloom, 3)

      ctx.fillStyle = '#07050a'
      ctx.fillRect(0, 0, w, h)

      // light falling into the nave behind the window
      const beam = ctx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, R * 1.8)
      beam.addColorStop(0, 'rgba(255,220,170,.10)')
      beam.addColorStop(1, 'rgba(255,220,170,0)')
      ctx.fillStyle = beam
      ctx.fillRect(0, 0, w, h)

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(spin)
      ctx.scale(R * (0.85 + 0.15 * eb), R * (0.85 + 0.15 * eb))
      const lw = 1 / R

      // stone ring and background glass
      ctx.beginPath(); ctx.arc(0, 0, 1.02, 0, Math.PI * 2)
      ctx.fillStyle = '#1b1416'; ctx.fill()
      const [br, bg, bb] = hexRgb(glass.bg)
      ctx.beginPath(); ctx.arc(0, 0, 0.88, 0, Math.PI * 2)
      ctx.fillStyle = `rgb(${br * 0.55},${bg * 0.55},${bb * 0.55})`; ctx.fill()

      // sun position in window space
      const ca = Math.cos(-spin), sa = Math.sin(-spin)
      const sx = ((sun.x - cx) * ca - (sun.y - cy) * sa) / R, sy = ((sun.x - cx) * sa + (sun.y - cy) * ca) / R

      const th = (Math.PI * 2) / N
      for (let k = 0; k < N; k++) {
        const a = k * th, c = Math.cos(a), s = Math.sin(a)
        ctx.save(); ctx.rotate(a)
        for (const cell of cells) {
          const wx = cell.at[0] * c - cell.at[1] * s, wy = cell.at[0] * s + cell.at[1] * c
          const d2 = (wx - sx) ** 2 + (wy - sy) ** 2
          const appear = Math.min(1, Math.max(0, eb * 1.6 - Math.hypot(wx, wy) * 0.6))
          const lit = (0.42 + 0.9 * Math.exp(-d2 / 0.22) + 0.05 * Math.sin(t * 2 + cell.flick + k)) * appear
          const [cr, cg, cb] = cell.rgb
          ctx.fillStyle = `rgb(${Math.min(255, cr * lit)},${Math.min(255, cg * lit)},${Math.min(255, cb * lit)})`
          ctx.fill(cell.path)
          ctx.lineWidth = lw * 3.2; ctx.strokeStyle = '#0b0809'; ctx.stroke(cell.path)
        }
        // radial mullion
        ctx.beginPath(); ctx.moveTo(0.13, 0); ctx.lineTo(0.88, 0)
        ctx.rotate(th / 2); ctx.moveTo(0.37, 0); ctx.lineTo(0.64, 0)
        ctx.lineWidth = lw * 5; ctx.strokeStyle = '#1b1416'; ctx.stroke()
        ctx.restore()
      }

      // centre flower
      for (let k = 0; k < 6; k++) {
        ctx.save(); ctx.rotate((k * Math.PI) / 3)
        ctx.beginPath(); ctx.ellipse(0.065, 0, 0.058, 0.03, 0, 0, Math.PI * 2)
        const d2 = sx * sx + sy * sy
        const lit = (0.4 + Math.exp(-d2 / 0.2)) * eb
        const [cr, cg, cb] = centre[k]
        ctx.fillStyle = `rgb(${Math.min(255, cr * lit)},${Math.min(255, cg * lit)},${Math.min(255, cb * lit)})`
        ctx.fill(); ctx.lineWidth = lw * 2.6; ctx.strokeStyle = '#0b0809'; ctx.stroke()
        ctx.restore()
      }
      ctx.beginPath(); ctx.arc(0, 0, 0.03, 0, Math.PI * 2); ctx.fillStyle = '#f2c66a'; ctx.fill()

      // stone rings
      for (const rr of [0.13, 0.375, 0.64, 0.88, 0.98]) {
        ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2)
        ctx.lineWidth = lw * (rr > 0.85 ? 7 : 4.5); ctx.strokeStyle = '#1b1416'; ctx.stroke()
      }
      ctx.restore()

      // glow where the sun hits the glass
      ctx.globalCompositeOperation = 'lighter'
      const g = ctx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, R * 0.6)
      g.addColorStop(0, 'rgba(255,236,200,.22)'); g.addColorStop(1, 'rgba(255,236,200,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'

      // bloom: a small copy of the glass, scaled back up, makes the light bleed like real glass
      glowC.width = Math.max(1, Math.round(w / 6)); glowC.height = Math.max(1, Math.round(h / 6))
      gx.drawImage(ctx.canvas, 0, 0, glowC.width, glowC.height)
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = 0.55
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(glowC, 0, 0, w, h)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'

      // dust in the light
      ctx.fillStyle = 'rgba(255,230,190,.5)'
      for (let i = 0; i < 40; i++) {
        const px = (Math.sin(i * 12.9898) * 43758.5453) % 1, py = (Math.sin(i * 78.233) * 12345.678) % 1
        const x = ((Math.abs(px) * w + t * (6 + (i % 5) * 2)) % w)
        const y = ((Math.abs(py) * h + Math.sin(t * 0.6 + i) * 14 + h) % h)
        const near = Math.exp(-(((x - sun.x) ** 2 + (y - sun.y) ** 2) / (R * R * 0.5)))
        ctx.globalAlpha = near * 0.8
        ctx.fillRect(x, y, 1.6, 1.6)
      }
      ctx.globalAlpha = 1
    },
  }
}
export const ROSE_GLASS_NAMES = GLASSES.map((g) => g.name)
