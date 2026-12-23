import Lenis from 'lenis'

// Buttery smooth scrolling (Lenis). Skipped for visitors who ask for reduced motion.
let lenis = null

export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ duration: 1.15, smoothWheel: true })
  let id
  const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
  id = requestAnimationFrame(raf)
  return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null }
}

export function scrollToId(id) {
  const el = id === 'top' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) lenis.scrollTo(el, { offset: id === 'top' ? 0 : -20, duration: 1.4 })
  else if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export function lockScroll(locked) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Jumps without animation, used when switching between the portfolio and the art page. */
export function jumpTo(id) {
  const el = !id || id === 'top' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) lenis.scrollTo(el, { offset: el === 0 ? 0 : -20, immediate: true, force: true })
  else if (el === 0) window.scrollTo(0, 0)
  else el.scrollIntoView()
}
