import { useEffect, useRef } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Runs a canvas sketch. The sketch is a function (ctx, api) that returns
 * { frame(t, dt), resize(w, h), down(x, y), move(x, y), up(), reseed() } (all optional).
 * The canvas is sized to its box (max 2x pixel ratio), and the loop only
 * runs while the canvas is on screen. With reduced motion it draws a single
 * still frame and redraws only on interaction.
 */
export function useCanvas(sketch, deps = []) {
  const ref = useRef(null)
  const api = useRef({})

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = reducedMotion()
    const state = { w: 0, h: 0, dpr: 1, pointer: { x: -9999, y: -9999, inside: false, down: false } }
    const s = sketch(ctx, state) || {}
    let raf = 0, last = 0, visible = false, t0 = performance.now()

    const size = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height))
      if (w === state.w && h === state.h && dpr === state.dpr) return
      Object.assign(state, { w, h, dpr })
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      s.resize?.(w, h)
      if (still || !visible) draw(performance.now())
    }
    const draw = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000)
      last = now
      s.frame?.((now - t0) / 1000, dt)
    }
    const loop = (now) => { draw(now); raf = requestAnimationFrame(loop) }
    const start = () => { if (!raf && !still) { last = 0; raf = requestAnimationFrame(loop) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }

    const local = (e) => {
      const r = canvas.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const p = state.pointer
    const onMove = (e) => { const [x, y] = local(e); Object.assign(p, { x, y, inside: true }); s.move?.(x, y, e); if (still) draw(performance.now()) }
    const onDown = (e) => { const [x, y] = local(e); Object.assign(p, { x, y, inside: true, down: true }); s.down?.(x, y, e); if (still) for (let i = 0; i < 90; i++) draw(performance.now() + i * 16) }
    const onUp = () => { p.down = false; s.up?.() }
    const onLeave = () => { p.inside = false; p.down = false; s.leave?.() }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointerleave', onLeave)

    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop() }, { rootMargin: '100px' })
    io.observe(canvas)
    size()
    if (still) for (let i = 0; i < 120; i++) draw(performance.now() + i * 16) // settle into a nice still frame

    api.current = {
      reseed: () => { s.reseed?.(); if (still || !raf) for (let i = 0; i < 60; i++) draw(performance.now() + i * 16) },
      save: (name) => {
        const a = document.createElement('a')
        a.download = `${name}.png`
        a.href = canvas.toDataURL('image/png')
        a.click()
      },
    }

    return () => {
      stop(); ro.disconnect(); io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointerleave', onLeave)
      s.destroy?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return [ref, api]
}

// ---------- small helpers shared by the sketches ----------

export function rng(seed = 1) {
  let s = seed >>> 0 || 1
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 1e9) / 1e9 }
}

export const lerp = (a, b, t) => a + (b - a) * t
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

// 2D gradient noise (Perlin style), returns roughly -1..1
export function makeNoise(seed = 7) {
  const r = rng(seed)
  const perm = new Uint8Array(512)
  const p = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]] }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]
  const grad = (h, x, y) => { const a = (h & 7) * Math.PI / 4; return Math.cos(a) * x + Math.sin(a) * y }
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)
  return (x, y) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255
    x -= Math.floor(x); y -= Math.floor(y)
    const u = fade(x), v = fade(y)
    const a = perm[X] + Y, b = perm[X + 1] + Y
    return lerp(lerp(grad(perm[a], x, y), grad(perm[b], x - 1, y), u), lerp(grad(perm[a + 1], x, y - 1), grad(perm[b + 1], x - 1, y - 1), u), v) * 1.4
  }
}
