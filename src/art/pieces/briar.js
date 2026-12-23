import { makeNoise, rng } from '../useCanvas'

const REDS = [['#3d0710', '#7a0f1f', '#b3162c', '#e0344a'], ['#24060c', '#5c0a1a', '#8e1b2a', '#c43148'], ['#2a0a1e', '#5b1240', '#8c1d5a', '#c2357a']]

/** III. Thorned briars grow toward your hand and bloom into roses. Click to plant a new one. */
export function briar(ctx, state) {
  let seed = 5, r, noise, vines = [], roses = [], petals = [], layer, lctx, grown = 0
  const flies = Array.from({ length: 26 }, (_, i) => ({ x: Math.random(), y: 0.3 + Math.random() * 0.7, p: i * 1.7 }))

  const reset = () => {
    r = rng(seed * 6151); noise = makeNoise(seed)
    vines = []; roses = []; petals = []; grown = 0
    const { w, h } = state
    if (layer) { lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, layer.width, layer.height); lctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0) }
    for (let i = 0; i < 4; i++) plant(w * (0.12 + 0.76 * (i / 3)) + (r() - 0.5) * 40, h + 4, -Math.PI / 2 + (r() - 0.5) * 0.5, 4.2)
  }
  const plant = (x, y, a, width = 3.4) => vines.push({ x, y, a, width, len: 0, max: 260 + r() * 420, thorn: 0, side: 1, leaf: 30 + r() * 40 })

  return {
    resize(w, h) {
      layer = document.createElement('canvas')
      layer.width = w * state.dpr; layer.height = h * state.dpr
      lctx = layer.getContext('2d'); lctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0)
      reset()
    },
    reseed() { seed++; reset() },
    down(x, y) {
      for (let i = 0; i < 3; i++) plant(x, y, (i / 3) * Math.PI * 2 + r(), 3)
    },
    frame(t, dt) {
      const { w, h, pointer } = state
      const steps = Math.ceil(dt * 120)
      const L = lctx
      for (let n = 0; n < steps; n++) {
        for (let i = vines.length - 1; i >= 0; i--) {
          const v = vines[i]
          const step = 1.3
          let turn = noise(v.x * 0.006, v.y * 0.006 + seed) * 0.09
          if (pointer.inside) { // reach for the hand
            const want = Math.atan2(pointer.y - v.y, pointer.x - v.x)
            let d = want - v.a; d = Math.atan2(Math.sin(d), Math.cos(d))
            turn += d * 0.02
          } else turn += Math.sin(v.len * 0.03) * 0.012
          v.a += turn
          const nx = v.x + Math.cos(v.a) * step, ny = v.y + Math.sin(v.a) * step
          const life = 1 - v.len / v.max
          const lw = Math.max(0.6, v.width * (0.35 + 0.65 * life))
          L.strokeStyle = '#2a1c1a'; L.lineWidth = lw + 1.4; L.lineCap = 'round'
          L.beginPath(); L.moveTo(v.x, v.y); L.lineTo(nx, ny); L.stroke()
          L.strokeStyle = '#5a4238'; L.lineWidth = lw * 0.55
          L.beginPath(); L.moveTo(v.x, v.y); L.lineTo(nx, ny); L.stroke()
          v.x = nx; v.y = ny; v.len += step; v.thorn += step; v.leaf -= step

          if (v.thorn > 11 + lw * 2) { // thorn, alternating sides
            v.thorn = 0; v.side *= -1
            const pa = v.a + v.side * (Math.PI / 2 - 0.5), tl = 3 + lw * 1.4
            const bx = Math.cos(v.a) * lw, by = Math.sin(v.a) * lw
            L.fillStyle = '#4a3530'
            L.beginPath(); L.moveTo(v.x - bx, v.y - by); L.lineTo(v.x + Math.cos(pa) * tl, v.y + Math.sin(pa) * tl); L.lineTo(v.x + bx, v.y + by); L.fill()
          }
          if (v.leaf < 0) { v.leaf = 40 + r() * 60; leaf(L, v.x, v.y, v.a + v.side * 0.9, 6 + lw * 2) }
          if (r() < 0.006 && v.width > 1.4 && vines.length < 70) vines.push({ x: v.x, y: v.y, a: v.a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.5), width: v.width * 0.6, len: 0, max: 120 + r() * 220, thorn: 0, side: 1, leaf: 20 })

          if (v.len > v.max || v.x < -40 || v.x > w + 40 || v.y < -40 || v.y > h + 60) {
            vines.splice(i, 1); grown++
            if (v.x > 0 && v.x < w && v.y > 0 && v.y < h) roses.push({ x: v.x, y: v.y, size: 9 + v.width * 4.5 + r() * 6, p: 0, rot: r() * 6.28, pal: REDS[Math.floor(r() * REDS.length)], petals: 9 + Math.floor(r() * 5) })
          }
        }
      }

      // the scene: moonlit black, the baked briars, the blooming roses, falling petals
      const g = ctx.createRadialGradient(w * 0.72, h * 0.16, 0, w * 0.72, h * 0.16, Math.max(w, h))
      g.addColorStop(0, '#2a2433'); g.addColorStop(0.35, '#120d14'); g.addColorStop(1, '#060406')
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
      const mr = Math.min(w, h) * 0.07 // a crescent moon
      ctx.save(); ctx.beginPath(); ctx.arc(w * 0.72, h * 0.16, mr, 0, Math.PI * 2); ctx.clip()
      ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.arc(w * 0.72 + mr * 0.38, h * 0.16 - mr * 0.08, mr * 0.9, 0, Math.PI * 2, true)
      ctx.fillStyle = 'rgba(236,226,206,.9)'; ctx.fill(); ctx.restore()
      ctx.drawImage(layer, 0, 0, w, h)

      ctx.shadowColor = 'rgba(220,40,60,.55)'
      for (let i = roses.length - 1; i >= 0; i--) {
        const ro = roses[i]
        ro.p = Math.min(1, ro.p + dt * 0.5)
        ctx.shadowBlur = 18 * ro.p
        drawRose(ctx, ro, t)
        ctx.shadowBlur = 0
        if (ro.p >= 1 && Math.random() < 0.004) petals.push({ x: ro.x, y: ro.y, vx: (Math.random() - 0.5) * 20, vy: 10, rot: Math.random() * 6, c: ro.pal[2], life: 1 })
        if (ro.p >= 1 && !ro.baked) { ro.baked = true; drawRose(L, ro, 0) }
      }
      if (roses.length > 60) roses = roses.filter((ro) => !ro.baked)
      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i]
        p.vy = Math.min(40, p.vy + 10 * dt); p.x += (p.vx + Math.sin(t * 2 + i) * 18) * dt; p.y += p.vy * dt; p.rot += dt * 1.5
        if (p.y > h + 10) { petals.splice(i, 1); continue }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, Math.abs(Math.sin(p.rot * 1.3)) * 0.7 + 0.3)
        ctx.beginPath(); ctx.ellipse(0, 0, 5, 3.5, 0, 0, Math.PI * 2); ctx.fillStyle = p.c; ctx.fill(); ctx.restore()
      }

      // low fog and fireflies
      const fog = ctx.createLinearGradient(0, h * 0.7, 0, h)
      fog.addColorStop(0, 'rgba(120,100,140,0)'); fog.addColorStop(1, `rgba(120,100,140,${0.22 + Math.sin(t * 0.4) * 0.04})`)
      ctx.fillStyle = fog; ctx.fillRect(0, h * 0.7, w, h * 0.3)
      ctx.globalCompositeOperation = 'lighter'
      for (const f of flies) {
        const fx = (f.x + noise(f.p, t * 0.08) * 0.25) * w, fy = (f.y + noise(f.p + 9, t * 0.08) * 0.2) * h
        const on = Math.max(0, Math.sin(t * 1.6 + f.p * 3))
        const g = ctx.createRadialGradient(fx, fy, 0, fx, fy, 10)
        g.addColorStop(0, `rgba(230,255,150,${0.8 * on})`); g.addColorStop(1, 'rgba(230,255,150,0)')
        ctx.fillStyle = g; ctx.fillRect(fx - 10, fy - 10, 20, 20)
      }
      ctx.globalCompositeOperation = 'source-over'

      // keep it alive: new briars after the last ones finish
      if (!vines.length && grown < 200) plant(r() * w, h + 4, -Math.PI / 2 + (r() - 0.5) * 0.6, 3.6)
    },
  }
}

function leaf(L, x, y, a, s) {
  L.save(); L.translate(x, y); L.rotate(a)
  L.beginPath(); L.moveTo(0, 0); L.quadraticCurveTo(s * 0.6, -s * 0.55, s * 1.6, 0); L.quadraticCurveTo(s * 0.6, s * 0.55, 0, 0)
  L.fillStyle = '#34482c'; L.fill()
  L.strokeStyle = '#0d110b'; L.lineWidth = 0.6
  L.beginPath(); L.moveTo(0, 0); L.lineTo(s * 1.4, 0); L.stroke()
  L.restore()
}

function drawRose(c, ro, t) {
  const e = 1 - Math.pow(1 - ro.p, 3)
  const s = ro.size * (0.3 + 0.7 * e)
  c.save(); c.translate(ro.x, ro.y); c.rotate(ro.rot + Math.sin(t * 0.6 + ro.x) * 0.03)
  // sepals
  c.fillStyle = '#1d2418'
  for (let k = 0; k < 5; k++) {
    c.save(); c.rotate((k / 5) * Math.PI * 2); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.4, s * 0.25, s * 1.15, 0); c.quadraticCurveTo(s * 0.4, -s * 0.25, 0, 0); c.fill(); c.restore()
  }
  // petals spiral in, outer ones open as it blooms
  for (let i = ro.petals; i >= 0; i--) {
    const f = i / ro.petals
    const ang = i * 2.39996
    const open = f * e
    const pr = s * (0.25 + 0.8 * f)
    c.save(); c.rotate(ang)
    c.translate(open * s * 0.18, 0)
    c.beginPath()
    c.moveTo(-pr * 0.5, 0)
    c.bezierCurveTo(-pr * 0.6, -pr * 0.9, pr * 0.6, -pr * 0.9, pr * 0.5, 0)
    c.quadraticCurveTo(0, pr * 0.3, -pr * 0.5, 0)
    c.fillStyle = ro.pal[Math.min(3, Math.floor(f * 3.99))]
    c.fill()
    c.strokeStyle = 'rgba(10,2,4,.55)'; c.lineWidth = 0.8; c.stroke()
    c.restore()
  }
  c.restore()
}
