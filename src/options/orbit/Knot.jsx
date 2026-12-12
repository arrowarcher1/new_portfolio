import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const TAU = Math.PI * 2
const { sin, cos } = Math
const steps = 64

// Two revolutions around the origin, three around the tube of the torus.
// Split at depth zero so the three nearest arcs pass over the far ones.
function arc(start, pitch, yaw) {
  const points = []
  for (let i = -1; i <= steps + 1; i++) {
    const t = (start + i / steps) * Math.PI / 3
    const a = 2 * t - 1.23
    const r = 183 + 91 * cos(3 * t)
    const x = r * cos(a), y = r * sin(a), z = 114 * sin(3 * t)
    points.push({ x: x * cos(yaw) + z * sin(yaw), y: y * cos(pitch) + z * sin(pitch), t })
  }
  return points.slice(1, -1).map(({ x, y, t }, i) => {
    const angle = Math.atan2(points[i + 2].y - points[i].y, points[i + 2].x - points[i].x)
    return { x, y, nx: -sin(angle), ny: cos(angle), t }
  })
}

function glow(ctx, x, y, radius) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, radius)
  light.addColorStop(0, '#fff')
  light.addColorStop(.14, '#cbebff')
  light.addColorStop(.3, '#648cff88')
  light.addColorStop(1, '#456bff00')
  ctx.fillStyle = light
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}

function drawKnot(ctx, pitch, yaw) {
  ctx.clearRect(-360, -360, 720, 720)
  // Use consistent seeds so the same stars and fibers persist between frames.
  let seed = 7
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  for (let i = 0; i < 240; i++) {
    const a = random() * TAU, r = Math.sqrt(random()) * 350
    glow(ctx, r * cos(a), r * sin(a), random() ** 5 * 4 + 1)
  }
  for (const tilt of [-.54, 1.08, .37]) {
    ctx.save()
    ctx.rotate(tilt + yaw * .22)
    ctx.beginPath()
    ctx.ellipse(0, 0, 351, 175, 0, 0, TAU)
    ctx.strokeStyle = '#809aff6b'
    ctx.lineWidth = .8
    ctx.stroke()
    for (let i = 0; i < 13; i++) {
      const a = random() * TAU + pitch * .7
      glow(ctx, 351 * cos(a), 175 * sin(a), random() * 8 + 2)
    }
    ctx.restore()
  }

  const ink = ctx.createLinearGradient(-210, -120, 210, 160)
  ink.addColorStop(0, '#33bbff')
  ink.addColorStop(.48, '#6f70ff')
  ink.addColorStop(1, '#a176ff')
  const curves = [1, 3, 5, 0, 2, 4].map(start => arc(start, pitch, yaw))
  ctx.beginPath()
  for (const curve of curves) {
    ctx.moveTo(curve[0].x, curve[0].y)
    for (const { x, y } of curve) ctx.lineTo(x, y)
  }
  ctx.lineWidth = 104
  ctx.strokeStyle = '#090f2c'
  ctx.shadowBlur = 32
  ctx.shadowColor = '#5476ffcc'
  ctx.stroke()
  ctx.shadowBlur = 0
  for (const curve of curves) {
    ctx.beginPath()
    // Occlude the rear fibers only near the crossing, leaving the joints continuous.
    for (const { x, y } of curve.slice(3, -3)) ctx.lineTo(x, y)
    ctx.lineWidth = 104
    ctx.strokeStyle = '#090f2c'
    ctx.stroke()
    ctx.globalCompositeOperation = 'lighter'
    ctx.strokeStyle = ink
    ctx.fillStyle = '#bbdeff'
    for (let j = 0; j < 70; j++) {
      const phase = j * 2.4 + yaw * 1.2
      const radius = 54 - (j % 7) ** 2 * .3 + (j % 13 === 0 ? 9 : 0)
      if (j % 7 === 0) {
        ctx.lineWidth = 1 + (j % 3) * .2
        ctx.globalAlpha = .34 + (j % 5) * .128
        ctx.beginPath()
      }
      let first = true
      for (const { x, y, nx, ny, t } of curve) {
        const distance = radius * sin(phase + 3 * t)
        const u = x + distance * nx, v = y + distance * ny
        if (first) ctx.moveTo(u, v)
        else ctx.lineTo(u, v)
        first = false
        if (random() < .13) {
          const size = random() ** 3 * 2.1 + .6
          ctx.fillRect(u, v, size, size)
        }
      }
      if (j % 7 === 6) ctx.stroke()
    }
    ctx.globalAlpha = 1
    for (let i = 0; i < 46; i++) {
      const index = Math.floor(random() * steps)
      const { x, y, nx, ny, t } = curve[index]
      const distance = 53 * sin(i + 3 * t)
      glow(ctx, x + distance * nx, y + distance * ny, random() ** 3 * 11 + 2)
    }
    ctx.globalCompositeOperation = 'source-over'
  }
}

export default function Knot() {
  const canvas = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const element = canvas.current
    const ctx = element.getContext('2d')
    if (!ctx) return
    const scale = element.width / 720
    ctx.setTransform(scale, 0, 0, scale, element.width / 2, element.height / 2)
    drawKnot(ctx, 0, 0)
    if (reduced) return

    // Idle motion is composited in CSS. Only re-project the fibers when
    // the view actually changes, and stop listening outside the hero.
    let x = 0, y = 0, pitch = 0, yaw = 0, frame
    function tick() {
      pitch += (y - pitch) * .2
      yaw += (x - yaw) * .2
      drawKnot(ctx, pitch, yaw)
      frame = Math.abs(y - pitch) + Math.abs(x - yaw) > .004
        ? requestAnimationFrame(tick) : null
    }
    function pointer(event) {
      if (event.pointerType === 'touch') return
      x = (event.clientX / window.innerWidth - .5) * .48
      y = (event.clientY / window.innerHeight - .5) * .38
      if (!frame) frame = requestAnimationFrame(tick)
    }
    function stop() {
      window.removeEventListener('pointermove', pointer)
      cancelAnimationFrame(frame)
      frame = null
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener('pointermove', pointer)
      else stop()
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      stop()
    }
  }, [reduced])

  return <canvas ref={canvas} width="900" height="900" aria-hidden="true" />
}
