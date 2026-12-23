import { rng } from '../useCanvas'

/** IV. A cathedral in a storm, seen through a fogged window. Wipe the glass; click for lightning. */
export function stormGlass(ctx, state) {
  let seed = 2, r, scene, blur, fog, fctx, lead, drops = [], bolt = null, flash = 0, nextBolt = 3, rain = []

  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w * state.dpr; c.height = h * state.dpr; const x = c.getContext('2d'); x.setTransform(state.dpr, 0, 0, state.dpr, 0, 0); return [c, x] }

  const paint = () => {
    const { w, h } = state
    r = rng(seed * 31337)
    let sx
    ;[scene, sx] = mk(w, h)
    const sky = sx.createLinearGradient(0, 0, 0, h)
    sky.addColorStop(0, '#0b0d1c'); sky.addColorStop(0.6, '#1d1f36'); sky.addColorStop(1, '#2a2338')
    sx.fillStyle = sky; sx.fillRect(0, 0, w, h)
    // clouds
    for (let i = 0; i < 26; i++) {
      const cx = r() * w, cy = r() * h * 0.45, cr = 40 + r() * 120
      const g = sx.createRadialGradient(cx, cy, 0, cx, cy, cr)
      g.addColorStop(0, 'rgba(70,72,110,.35)'); g.addColorStop(1, 'rgba(70,72,110,0)')
      sx.fillStyle = g; sx.fillRect(cx - cr, cy - cr, cr * 2, cr * 2)
    }
    // far hills
    sx.fillStyle = '#121223'
    sx.beginPath(); sx.moveTo(0, h)
    for (let x = 0; x <= w; x += 20) sx.lineTo(x, h * 0.72 - Math.sin(x * 0.006 + seed) * 30 - Math.sin(x * 0.017) * 12)
    sx.lineTo(w, h); sx.fill()
    cathedral(sx, w, h, r)
    // wet street
    const st = sx.createLinearGradient(0, h * 0.88, 0, h)
    st.addColorStop(0, '#0a0910'); st.addColorStop(1, '#17121c')
    sx.fillStyle = st; sx.fillRect(0, h * 0.88, w, h * 0.12)
    for (let i = 0; i < 12; i++) { sx.fillStyle = `rgba(255,190,110,${0.05 + r() * 0.08})`; sx.fillRect(r() * w, h * 0.9 + r() * h * 0.08, 20 + r() * 60, 1.5) }

    let bx
    ;[blur, bx] = mk(w, h)
    bx.filter = 'blur(10px)'
    bx.drawImage(scene, 0, 0, w, h)
    bx.filter = 'none'
    bx.fillStyle = 'rgba(150,160,185,.2)'; bx.fillRect(0, 0, w, h)

    let lx
    ;[lead, lx] = mk(w, h)
    const step = Math.max(34, w / 9)
    lx.strokeStyle = 'rgba(12,10,16,.85)'; lx.lineWidth = 2.2
    for (let k = -h; k < w + h; k += step) {
      lx.beginPath(); lx.moveTo(k, 0); lx.lineTo(k + h * 0.75, h); lx.stroke()
      lx.beginPath(); lx.moveTo(k, 0); lx.lineTo(k - h * 0.75, h); lx.stroke()
    }
    lx.strokeStyle = 'rgba(200,170,110,.12)'; lx.lineWidth = 0.8
    for (let k = -h; k < w + h; k += step) { lx.beginPath(); lx.moveTo(k + 1.5, 0); lx.lineTo(k + 1.5 + h * 0.75, h); lx.stroke() }
    // stone mullion and transom of a gothic window
    lx.fillStyle = '#0d0a10'; lx.fillRect(w / 2 - 5, 0, 10, h); lx.fillRect(0, h * 0.62, w, 9)
    lx.fillStyle = 'rgba(201,161,74,.25)'; lx.fillRect(w / 2 - 5, 0, 1, h); lx.fillRect(0, h * 0.62, w, 1)
    ;[fog, fctx] = mk(w, h)
    fctx.drawImage(blur, 0, 0, w, h)
    drops = Array.from({ length: Math.round((w * h) / 2600) }, () => ({ x: r() * w, y: r() * h, s: 0.8 + r() * 1.7, v: 0 }))
    rain = Array.from({ length: 140 }, () => ({ x: r() * w, y: r() * h, l: 8 + r() * 18, v: 500 + r() * 400 }))
  }

  const strike = (x) => {
    const { w, h } = state
    const pts = [[x ?? w * (0.2 + Math.random() * 0.6), 0]]
    let [px, py] = pts[0]
    const branches = []
    while (py < h * 0.62) {
      px += (Math.random() - 0.5) * 46; py += 10 + Math.random() * 24; pts.push([px, py])
      if (Math.random() < 0.18) branches.push(fork(px, py, 6))
    }
    bolt = { pts, branches, life: 1 }
    flash = 1
  }
  const fork = (x, y, n) => { const p = [[x, y]]; for (let i = 0; i < n; i++) { x += (Math.random() - 0.4) * 40; y += 10 + Math.random() * 20; p.push([x, y]) } return p }

  const wipe = (x, y, rad) => {
    fctx.save(); fctx.globalCompositeOperation = 'destination-out'
    const g = fctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)')
    fctx.fillStyle = g; fctx.beginPath(); fctx.arc(x, y, rad, 0, Math.PI * 2); fctx.fill()
    fctx.restore()
  }

  return {
    resize() { paint() },
    reseed() { seed++; paint() },
    move(x, y) { wipe(x, y, 34) },
    down(x) { strike(x) },
    frame(t, dt) {
      const { w, h } = state
      // the glass slowly fogs up again
      fctx.globalAlpha = Math.min(1, dt * 0.18)
      fctx.drawImage(blur, 0, 0, w, h)
      fctx.globalAlpha = 1

      nextBolt -= dt
      if (nextBolt < 0) { strike(); nextBolt = 5 + Math.random() * 7 }
      flash = Math.max(0, flash - dt * 2.4)

      ctx.drawImage(scene, 0, 0, w, h)
      // rain behind the glass
      ctx.strokeStyle = 'rgba(170,180,210,.25)'; ctx.lineWidth = 1
      ctx.beginPath()
      for (const d of rain) {
        d.y += d.v * dt; d.x -= d.v * dt * 0.12
        if (d.y > h) { d.y = -20; d.x = Math.random() * w * 1.2 }
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + d.l * 0.12, d.y - d.l)
      }
      ctx.stroke()
      if (bolt) {
        bolt.life -= dt * 3
        if (bolt.life <= 0) bolt = null
        else {
          ctx.save(); ctx.globalCompositeOperation = 'lighter'
          for (const [lw, a] of [[9, 0.12], [3, 0.5], [1.2, 1]]) {
            ctx.strokeStyle = `rgba(210,220,255,${a * bolt.life})`; ctx.lineWidth = lw
            for (const line of [bolt.pts, ...bolt.branches]) { ctx.beginPath(); line.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke() }
          }
          ctx.restore()
        }
      }
      if (flash > 0) { ctx.fillStyle = `rgba(200,210,255,${flash * 0.35})`; ctx.fillRect(0, 0, w, h) }

      // drops on the glass: still ones bead, heavy ones run and clear a trail
      for (const d of drops) {
        if (d.s > 2.6) {
          d.v = Math.min(160, d.v + 60 * dt)
          d.y += d.v * dt; d.x += Math.sin(d.y * 0.05) * 0.3
          wipe(d.x, d.y, d.s * 1.2)
          if (d.y > h + 6) { d.y = -6; d.x = Math.random() * w; d.s = 1 + Math.random() * 2; d.v = 0 }
        } else if (Math.random() < dt * 0.012) d.s += 0.6
      }
      ctx.drawImage(fog, 0, 0, w, h)
      for (const d of drops) {
        ctx.beginPath(); ctx.arc(d.x, d.y, d.s, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(10,12,24,.35)'; ctx.fill()
        ctx.beginPath(); ctx.arc(d.x - d.s * 0.3, d.y - d.s * 0.35, d.s * 0.35, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(230,235,255,${0.55 + flash * 0.4})`; ctx.fill()
      }
      ctx.drawImage(lead, 0, 0, w, h)
      if (flash > 0) { ctx.fillStyle = `rgba(220,225,255,${flash * 0.18})`; ctx.fillRect(0, 0, w, h) }
    },
  }
}

/** A procedural gothic cathedral silhouette with warm windows. */
function cathedral(c, w, h, r) {
  const base = h * 0.88, cx = w * (0.42 + r() * 0.16), W = Math.min(w * 0.8, 520)
  const left = cx - W / 2
  c.fillStyle = '#07060c'
  // nave and aisles
  c.fillRect(left + W * 0.12, base - h * 0.28, W * 0.76, h * 0.28)
  c.beginPath(); c.moveTo(left + W * 0.12, base - h * 0.28); c.lineTo(cx, base - h * 0.4); c.lineTo(left + W * 0.88, base - h * 0.28); c.fill()
  // two west towers with spires
  for (const tx of [left + W * 0.08, left + W * 0.78]) {
    const tw = W * 0.14, th = h * (0.42 + r() * 0.05)
    c.fillStyle = '#07060c'
    c.fillRect(tx, base - th, tw, th)
    c.beginPath(); c.moveTo(tx - 3, base - th); c.lineTo(tx + tw / 2, base - th - h * 0.22); c.lineTo(tx + tw + 3, base - th); c.fill()
    for (const px of [tx, tx + tw]) { c.beginPath(); c.moveTo(px - 3, base - th); c.lineTo(px, base - th - h * 0.06); c.lineTo(px + 3, base - th); c.fill() }
    // tall lancet windows
    for (let k = 0; k < 3; k++) arch(c, tx + tw * 0.3, base - th + h * 0.05 + k * h * 0.11, tw * 0.4, h * 0.07, `rgba(255,${170 + r() * 50},90,${0.25 + r() * 0.5})`)
  }
  // central spire / flèche
  c.fillStyle = '#07060c'
  c.beginPath(); c.moveTo(cx - 8, base - h * 0.4); c.lineTo(cx, base - h * 0.62); c.lineTo(cx + 8, base - h * 0.4); c.fill()
  c.fillRect(cx - 0.8, base - h * 0.67, 1.6, h * 0.06)
  c.fillRect(cx - 5, base - h * 0.655, 10, 1.6)
  // rose window
  const rr = W * 0.07
  c.beginPath(); c.arc(cx, base - h * 0.27, rr, 0, Math.PI * 2); c.fillStyle = 'rgba(255,170,90,.75)'; c.fill()
  c.strokeStyle = '#07060c'; c.lineWidth = 1.5
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; c.beginPath(); c.moveTo(cx, base - h * 0.27); c.lineTo(cx + Math.cos(a) * rr, base - h * 0.27 + Math.sin(a) * rr); c.stroke() }
  c.beginPath(); c.arc(cx, base - h * 0.27, rr * 0.45, 0, Math.PI * 2); c.stroke()
  // portal
  c.fillStyle = '#07060c'
  arch(c, cx - W * 0.06, base - h * 0.13, W * 0.12, h * 0.13, 'rgba(255,150,70,.5)')
  // flying buttresses
  c.strokeStyle = '#07060c'; c.lineWidth = 4
  for (let k = 0; k < 4; k++) {
    for (const s of [-1, 1]) {
      const bx = cx + s * W * (0.24 + k * 0.05)
      c.beginPath(); c.moveTo(bx, base - h * 0.24); c.quadraticCurveTo(bx + s * 18, base - h * 0.22, bx + s * 26, base - h * 0.12); c.stroke()
      c.fillStyle = '#07060c'; c.fillRect(bx + s * 26 - 3, base - h * 0.16, 6, h * 0.16)
    }
  }
  // aisle windows
  for (let k = 0; k < 6; k++) arch(c, left + W * (0.25 + k * 0.09), base - h * 0.2, W * 0.03, h * 0.08, `rgba(255,${160 + r() * 60},80,${0.2 + r() * 0.5})`)
}

function arch(c, x, y, w, h, fill) {
  c.beginPath()
  c.moveTo(x, y + h); c.lineTo(x, y + w * 0.6)
  c.quadraticCurveTo(x, y, x + w / 2, y - w * 0.15)
  c.quadraticCurveTo(x + w, y, x + w, y + w * 0.6)
  c.lineTo(x + w, y + h); c.closePath()
  c.fillStyle = fill; c.fill()
}
