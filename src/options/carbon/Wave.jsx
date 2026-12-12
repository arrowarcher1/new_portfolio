import { useEffect, useRef } from 'react'

const { sin, cos, PI } = Math

// Light moves continuously across the surface, independent of the path samples.
function render(ctx, w, h, time, pointer, scroll) {
  ctx.clearRect(0, 0, w, h)
  const small = w <= 760
  const lines = small ? 64 : 112
  const columns = Math.ceil(w / 6)
  const bend = Array.from({ length: columns + 1 }, (_, i) =>
    Math.exp(-24 * (i / columns - pointer.x) ** 2) * (pointer.y - .5))
  const center = w * ((small ? .5 : .68) + .32 * sin(time * .85))
  const radius = w * (small ? .44 : .26)
  const light = ctx.createLinearGradient(center - radius, 0, center + radius, 0)
  light.addColorStop(0, 'rgba(215,224,245,.52)')
  light.addColorStop(.5, '#fff')
  light.addColorStop(1, 'rgba(215,224,245,.52)')
  ctx.strokeStyle = light
  const sway = .48 * sin(time) + scroll * 2.4
  ctx.lineWidth = small ? .65 : .8
  for (let j = 0; j <= lines; j++) {
    const u = j / lines
    ctx.globalAlpha = .12 + .55 * sin(PI * u)
    const drift = .48 * (u - .5) + .055 * sin(u * 6 + time)
    ctx.beginPath()
    for (let i = 0; i <= columns; i++) {
      const s = i / columns
      const phase = s * (small ? 6 : 10) - u * 3.9
      const crest = .17 * sin(phase + sway) + .08 * cos(phase * 1.38 + u * 6 + time * .64)
        + drift
      const y = small ? .88 - .12 * s + crest * .41 : 1.16 - .76 * s + crest * (.53 + .52 * s)
      const py = h * (y + bend[i] * (small ? .08 : .23) * (.5 + u))
      ctx.lineTo(w * s, py)
    }
    ctx.stroke()
  }
}

export default function Wave({ moving }) {
  const canvas = useRef(null)
  const clock = useRef(0)
  const position = useRef(0)
  const pointer = useRef({ x: .65, y: .5 })
  useEffect(() => {
    const el = canvas.current
    if (!window.ResizeObserver) return
    const ctx = el.getContext('2d')
    if (!ctx) return
    let w = el.clientWidth, h = el.clientHeight, frame, previous = null
    const point = pointer.current
    let tx = point.x, ty = .5, scroll = 0, opacity = 1
    const page = el.parentElement
    const links = page.querySelector('.cb-links')
    const hero = page.querySelector('.cb-hero')
    function draw() {
      render(ctx, w, h, clock.current, point, position.current)
    }
    function fade() {
      const range = Math.max(1, page.offsetHeight - window.innerHeight)
      scroll = Math.max(0, Math.min(1, window.scrollY / range))
      if (w <= 760) {
        const clear = Math.max(h * .58, links.getBoundingClientRect().bottom)
        const edge = hero.getBoundingClientRect().bottom
        el.style.setProperty('--clear', clear + 'px')
        el.style.setProperty('--edge', (scroll < .5 ? Math.max(edge, clear + 1) : h) + 'px')
      }
      page.style.setProperty('--progress', scroll)
      const distance = Math.min(scroll, 1 - scroll) * range
      opacity = 1 - .94 * Math.min(1, distance / (window.innerHeight * .76))
      // Fade through black at the midpoint so the change of direction is invisible.
      el.style.opacity = opacity * Math.min(1, Math.abs(scroll - .5) * 12)
      // The closing wave rises from the opposite edge, even with motion paused.
      el.style.transform = scroll > .5 ? (w <= 760 ? 'scaleX(-1)' : 'scaleY(-1)') : 'none'
    }
    function loop(now) {
      const elapsed = previous === null ? 0 : now - previous
      // Follow the display refresh rate in the hero. Save work when faded.
      if (previous === null || opacity > .13 || elapsed >= 32) {
        const dt = Math.min(64, elapsed)
        previous = now
        clock.current += dt * .00048
        const ease = 1 - Math.exp(-dt / 165)
        position.current += (scroll - position.current) * ease
        point.x += (tx - point.x) * ease
        point.y += (ty - point.y) * ease
        draw()
      }
      frame = requestAnimationFrame(loop)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio)
      w = el.clientWidth
      h = el.clientHeight
      el.width = w * ratio
      el.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      fade()
      draw()
    })
    resize.observe(el)
    const layout = new ResizeObserver(fade)
    layout.observe(page)
    layout.observe(links)
    function follow(event) {
      tx = event.clientX / w
      ty = event.clientY / h
    }
    function settle() { ty = .5 }
    window.addEventListener('scroll', fade, { passive: true })
    if (moving) {
      frame = requestAnimationFrame(loop)
      window.addEventListener('pointermove', follow)
      document.addEventListener('pointerleave', settle)
      window.addEventListener('pointerup', settle)
    }
    return () => {
      layout.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', fade)
      window.removeEventListener('pointermove', follow)
      document.removeEventListener('pointerleave', settle)
      window.removeEventListener('pointerup', settle)
    }
  }, [moving])

  return <canvas className="cb-field" ref={canvas} aria-hidden="true" />
}
