import { makeNoise, rng } from '../useCanvas'

const WING_TINTS = [[214, 200, 176], [188, 170, 150], [226, 214, 196], [170, 150, 140], [200, 186, 210]]

/** II. Moths circle a candle that follows your hand. Click to blow on the flame. */
export function mothChoir(ctx, state) {
  let seed = 11, moths = [], sparks = [], noise, trail, tctx
  const flame = { x: 0, y: 0, gust: 0, placed: false }

  const setup = () => {
    const r = rng(seed * 104729)
    noise = makeNoise(seed)
    const { w, h } = state
    moths = Array.from({ length: 46 }, () => ({
      x: r() * (w || 600), y: r() * (h || 700), vx: 0, vy: 0,
      size: 7 + r() * 9, phase: r() * 10, flap: 14 + r() * 10,
      orbit: (r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.8), tint: WING_TINTS[Math.floor(r() * WING_TINTS.length)],
      dist: 40 + r() * 140, eye: r() < 0.45,
    }))
  }

  return {
    resize(w, h) {
      trail = document.createElement('canvas'); trail.width = w * state.dpr; trail.height = h * state.dpr
      tctx = trail.getContext('2d'); tctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0)
      if (!moths.length) setup(); if (!flame.placed) { flame.x = w / 2; flame.y = h * 0.6; flame.placed = true } },
    reseed() { seed++; setup() },
    down(x, y) {
      flame.gust = 1
      for (const m of moths) { // scatter
        const dx = m.x - x, dy = m.y - y, d = Math.hypot(dx, dy) + 1
        m.vx += (dx / d) * 380; m.vy += (dy / d) * 380
      }
    },
    frame(t, dt) {
      const { w, h, pointer } = state
      const tx = pointer.inside ? pointer.x : w / 2 + Math.sin(t * 0.4) * w * 0.18
      const ty = pointer.inside ? pointer.y : h * 0.58 + Math.cos(t * 0.3) * h * 0.08
      flame.x += (tx - flame.x) * Math.min(1, dt * 5)
      flame.y += (ty - flame.y) * Math.min(1, dt * 5)
      flame.gust = Math.max(0, flame.gust - dt * 1.4)
      const flick = 0.85 + 0.15 * noise(t * 3, 0.5) + 0.1 * Math.sin(t * 17)
      const power = flick * (1 - flame.gust * 0.7)

      // darkness, and the warm light of the candle
      ctx.fillStyle = '#060406'
      ctx.fillRect(0, 0, w, h)
      const L = Math.max(w, h) * 0.75 * power
      const light = ctx.createRadialGradient(flame.x, flame.y, 0, flame.x, flame.y, L)
      light.addColorStop(0, 'rgba(255,170,80,.42)')
      light.addColorStop(0.25, 'rgba(160,70,30,.18)')
      light.addColorStop(1, 'rgba(20,8,10,0)')
      ctx.fillStyle = light
      ctx.fillRect(0, 0, w, h)

      // a row of stone arches, picked out by the candle
      const aw = w / 3
      for (let k = 0; k < 3; k++) {
        const x0 = k * aw + aw * 0.12, x1 = (k + 1) * aw - aw * 0.12, top = h * 0.3, mid = (x0 + x1) / 2
        const dl = Math.hypot(mid - flame.x, h * 0.55 - flame.y)
        const a = Math.min(0.5, 0.05 + 70 / (dl + 60)) * power
        ctx.strokeStyle = `rgba(214,170,110,${a})`; ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(x0, h); ctx.lineTo(x0, top + aw * 0.4)
        ctx.quadraticCurveTo(x0, top, mid, top - aw * 0.18); ctx.quadraticCurveTo(x1, top, x1, top + aw * 0.4); ctx.lineTo(x1, h); ctx.stroke()
        ctx.strokeStyle = `rgba(214,170,110,${a * 0.4})`; ctx.lineWidth = 1
        ctx.beginPath(); ctx.arc(mid, top + aw * 0.18, aw * 0.12, 0, Math.PI * 2); ctx.stroke()
      }

      // moths leave ghostly trails on their own layer
      tctx.globalCompositeOperation = 'destination-out'
      tctx.fillStyle = 'rgba(0,0,0,.28)'; tctx.fillRect(0, 0, w, h)
      tctx.globalCompositeOperation = 'source-over'

      // moths
      for (const m of moths) {
        const dx = flame.x - m.x, dy = flame.y - m.y, d = Math.hypot(dx, dy) + 0.001
        const nx = dx / d, ny = dy / d
        const want = m.dist * (0.8 + 0.3 * Math.sin(t * 0.7 + m.phase))
        const pull = (d - want) * 2.2
        const wander = noise(m.x * 0.004 + t * 0.3, m.y * 0.004 + m.phase) * 260
        m.vx += (nx * pull - ny * m.orbit * 160 + Math.cos(wander) * 90) * dt
        m.vy += (ny * pull + nx * m.orbit * 160 + Math.sin(wander) * 90) * dt
        m.vx *= 0.96; m.vy *= 0.96
        const sp = Math.hypot(m.vx, m.vy), max = 340
        if (sp > max) { m.vx *= max / sp; m.vy *= max / sp }
        m.x += m.vx * dt; m.y += m.vy * dt

        // too close: a little burst of sparks
        if (d < 14 && Math.random() < 0.3) {
          for (let i = 0; i < 3; i++) sparks.push({ x: m.x, y: m.y, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 120, life: 1 })
          m.vx -= nx * 300; m.vy -= ny * 300
        }

        const lit = Math.min(1, 0.18 + 2.2 * Math.exp(-(d * d) / (L * L * 0.12)))
        const ang = Math.atan2(m.vy, m.vx) + Math.PI / 2
        const beat = Math.abs(Math.sin(t * m.flap + m.phase))
        drawMoth(tctx, m, ang, 0.25 + beat * 0.75, lit)
      }
      ctx.drawImage(trail, 0, 0, w, h)

      // sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.vy += 160 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 1.6
        if (s.life <= 0) { sparks.splice(i, 1); continue }
        ctx.fillStyle = `rgba(255,${160 + s.life * 80},80,${s.life})`
        ctx.fillRect(s.x, s.y, 2, 2)
      }

      drawFlame(ctx, flame.x, flame.y, t, power, flame.gust)
    },
  }
}

function drawMoth(ctx, m, ang, open, lit) {
  const [r, g, b] = m.tint
  const s = m.size
  ctx.save()
  ctx.translate(m.x, m.y)
  ctx.rotate(ang)
  const col = (k) => `rgb(${r * lit * k},${g * lit * k},${b * lit * k})`
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side * open, 1)
    // fore wing
    ctx.beginPath()
    ctx.moveTo(0, -s * 0.2)
    ctx.bezierCurveTo(s * 0.9, -s * 1.1, s * 1.5, -s * 0.2, s * 1.2, s * 0.35)
    ctx.quadraticCurveTo(s * 0.6, s * 0.4, 0, s * 0.15)
    ctx.fillStyle = col(1); ctx.fill()
    // hind wing
    ctx.beginPath()
    ctx.moveTo(0, s * 0.1)
    ctx.bezierCurveTo(s * 0.9, s * 0.2, s * 0.9, s * 0.95, s * 0.25, s * 0.85)
    ctx.closePath()
    ctx.fillStyle = col(0.8); ctx.fill()
    // wing marks
    ctx.strokeStyle = col(0.55); ctx.lineWidth = 0.8
    ctx.beginPath(); ctx.moveTo(s * 0.2, -s * 0.1); ctx.quadraticCurveTo(s * 0.8, -s * 0.5, s * 1.15, s * 0.1); ctx.stroke()
    if (m.eye) {
      ctx.beginPath(); ctx.arc(s * 0.75, -s * 0.05, s * 0.17, 0, Math.PI * 2); ctx.fillStyle = col(0.35); ctx.fill()
      ctx.beginPath(); ctx.arc(s * 0.75, -s * 0.05, s * 0.07, 0, Math.PI * 2); ctx.fillStyle = col(1.15); ctx.fill()
    }
    ctx.restore()
  }
  // body
  ctx.beginPath(); ctx.ellipse(0, s * 0.15, s * 0.13, s * 0.55, 0, 0, Math.PI * 2)
  ctx.fillStyle = col(0.6); ctx.fill()
  // feathered antennae
  ctx.strokeStyle = col(0.7); ctx.lineWidth = 0.7
  ctx.beginPath(); ctx.moveTo(0, -s * 0.35); ctx.quadraticCurveTo(-s * 0.3, -s * 0.8, -s * 0.5, -s * 0.85)
  ctx.moveTo(0, -s * 0.35); ctx.quadraticCurveTo(s * 0.3, -s * 0.8, s * 0.5, -s * 0.85); ctx.stroke()
  ctx.restore()
}

function drawFlame(ctx, x, y, t, power, gust) {
  const lean = Math.sin(t * 5) * 3 + gust * 18
  const hgt = 34 * power
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const halo = ctx.createRadialGradient(x, y - 10, 0, x, y - 10, 70)
  halo.addColorStop(0, `rgba(255,190,90,${0.55 * power})`)
  halo.addColorStop(1, 'rgba(255,120,40,0)')
  ctx.fillStyle = halo
  ctx.beginPath(); ctx.arc(x, y - 10, 70, 0, Math.PI * 2); ctx.fill()
  for (const [k, c] of [[1, 'rgba(255,120,40,.85)'], [0.7, 'rgba(255,200,90,.9)'], [0.4, 'rgba(255,250,220,.95)']]) {
    ctx.beginPath()
    ctx.moveTo(x - 8 * k, y)
    ctx.bezierCurveTo(x - 9 * k, y - hgt * 0.4 * k, x + lean * k - 2, y - hgt * 0.8 * k, x + lean * k, y - hgt * k)
    ctx.bezierCurveTo(x + lean * k + 2, y - hgt * 0.8 * k, x + 9 * k, y - hgt * 0.4 * k, x + 8 * k, y)
    ctx.quadraticCurveTo(x, y + 6 * k, x - 8 * k, y)
    ctx.fillStyle = c; ctx.fill()
  }
  ctx.restore()
  // wick
  ctx.strokeStyle = '#1a0c06'; ctx.lineWidth = 1.6
  ctx.beginPath(); ctx.moveTo(x, y + 3); ctx.lineTo(x + lean * 0.1, y - 6); ctx.stroke()
}
