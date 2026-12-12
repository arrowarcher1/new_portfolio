import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const navy = 0x152840, cream = 0xfff5da, amber = 0xffb323
const blue = 0x327ce9, orange = 0xff622c, teal = 0x00896b, red = 0xdc3041
const pi = Math.PI

function place(parent, item, x, y, z) {
  item.position.set(x, y, z)
  parent.add(item)
  return item
}
function group(parent, x, y, z) {
  return place(parent, new T.Group(), x, y, z)
}
function solid(parent, shape, color, x, y, z) {
  const mesh = new T.Mesh(shape, new T.MeshStandardMaterial({ color, roughness: .54 }))
  mesh.castShadow = mesh.receiveShadow = true
  return place(parent, mesh, x, y, z)
}
function box(parent, color, x, y, z, w, h, d, r = .06) {
  return solid(parent, new RoundedBoxGeometry(w, h, d, 2, r), color, x, y, z)
}
function ball(parent, color, x, y, z, radius) {
  return solid(parent, new T.SphereGeometry(radius, 24, 16), color, x, y, z)
}
function disk(parent, color, x, y, z, radius, height) {
  return solid(parent, new T.CylinderGeometry(radius, radius, height, 48), color, x, y, z)
}
function line(parent, color, points, radius = .06) {
  const curve = new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p)))
  return solid(parent, new T.TubeGeometry(curve, 32, radius, 10), color, 0, 0, 0)
}

function texture(width, height, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  draw(canvas.getContext('2d'))
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return map
}

function shadow(parent, x, y, z, size) {
  const map = texture(128, 128, ctx => {
    const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    fade.addColorStop(0, '#0f233f88')
    fade.addColorStop(.5, '#0f233f44')
    fade.addColorStop(1, '#0f233f00')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, 128, 128)
  })
  const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  const plane = new T.Mesh(new T.PlaneGeometry(size, size), mat)
  place(parent, plane, x, y, z).rotation.x = -pi / 2
}

// Billboard lettering stays readable as the scene tilts.
function sign(parent, x, y, z, width) {
  const sprite = place(parent, new T.Sprite(new T.SpriteMaterial()), x, y, z)
  sprite.scale.set(width, .65, 1)
  return (text, background = '#11263e') => {
    sprite.material.map?.dispose()
    sprite.material.map = texture(Math.round(width * 160), 104, ctx => {
      const w = ctx.canvas.width
      ctx.fillStyle = background
      ctx.beginPath()
      ctx.roundRect(0, 0, w, 104, 35)
      ctx.fill()
      ctx.fillStyle = 'white'
      ctx.font = 'bold 64px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(text, w / 2, 75, w - 20)
    })
    sprite.material.needsUpdate = true
  }
}

function robot(root, side, color) {
  const body = group(root, side * 2.67, -.32, 0)
  body.rotation.y = -side * .5
  shadow(body, 0, -1.71, 0, 4.8)
  for (const s of [-1, 1]) {
    box(body, navy, s * .52, -1.45, 0, .78, .42, 1.09, .15)
    box(body, color, s * .52, -1.34, .04, .8, .27, 1.1, .1)
    ball(body, navy, s * 1, -.66, 0, .31)
    box(body, color, s * 1.12, -.83, .14, .46, .79, .69, .21).rotation.x = -.25
  }
  box(body, cream, 0, -.77, 0, 1.8, 1.12, 1.17, .28)
  box(body, navy, 0, -.76, .585, 1.03, .41, .1, .05)
  for (let i = -1; i <= 1; i++) box(body, color, i * .25, -.76, .65, .13, .2, .05)
  const head = group(body, 0, .62, 0)
  box(head, color, 0, 0, 0, 2.5, 1.87, 1.75, .43)
  box(head, cream, 0, 0, .68, 2.28, 1.57, .55, .24)
  box(head, navy, 0, 0, .87, 2.06, 1.34, .33, .16)
  for (const s of [-1, 1]) {
    box(head, 0x8affef, s * .45, .08, 1.05, .22, .48, .08, .04)
    disk(head, navy, s * 1.26, 0, 0, .42, .18).rotation.z = pi / 2
    disk(head, cream, s * 1.37, 0, 0, .29, .1).rotation.z = pi / 2
  }
  disk(head, navy, side * .68, 1.11, 0, .055, .5)
  ball(head, amber, side * .68, 1.4, 0, .18)
  return head
}

function negotiation(root) {
  const left = robot(root, -1, blue), right = robot(root, 1, orange)
  const bid = sign(root, -1.43, 2.04, 0, 1.65)
  const ask = sign(root, 1.43, 2.04, 0, 1.65)
  const coin = group(root, 0, -.25, .2)
  disk(coin, 0xd6810b, 0, 0, 0, .83, .28).rotation.x = pi / 2
  disk(coin, amber, 0, 0, .15, .73, .05).rotation.x = pi / 2
  solid(coin, new T.TorusGeometry(.72, .055, 10, 48), 0xffdf70, 0, 0, .18).castShadow = false
  const dollar = texture(256, 256, ctx => {
    ctx.font = '900 245px sans-serif'
    ctx.fillStyle = '#85460c'
    ctx.fillText('$', 60, 211)
  })
  place(coin, new T.Mesh(new T.PlaneGeometry(1.15, 1.15),
    new T.MeshBasicMaterial({ map: dollar, transparent: true })), 0, 0, .19)
  shadow(root, 0, -2, 0, 2.5)
  return {
    change(step) {
      bid('$' + (80 + step * 10), step === 2 ? '#007459' : '#164b9b')
      ask('$' + (120 - step * 10), step === 2 ? '#007459' : '#ad3614')
    },
    pose(step, t) {
      const bounce = Math.sin(pi * t)
      coin.position.x = bounce * (step === 1 ? -.78 : .78)
      coin.position.y = -.25 + bounce * .8 + (step === 2 ? .38 : 0)
      coin.rotation.y = -.29 + 2 * pi * t
      left.rotation.z = .075 + bounce * .18
      right.rotation.z = -.075 - bounce * .18
    },
  }
}

function evidence(root) {
  root.scale.setScalar(.92)
  root.position.y = -.21
  const blocks = [-1, 0, 1].map((side, i) => {
    const block = group(root, side * 3.12, side ? -.6 : .48, side ? .45 : -.85)
    block.rotation.y = -.32
    shadow(block, 0, -1.36, 0, 4)
    box(block, navy, 0, -.99, 0, 2.24, .46, 2.1, .15)
    const shell = box(block, teal, 0, 0, 0, 2.14, 1.8, 2, .16)
    box(block, 0xb3ecdc, 0, .89, 0, 1.96, .14, 1.83)
    box(block, cream, 0, 0, 1.02, 1.56, 1.18, .13)
    for (let j = 0; j < 9; j++) {
      box(block, navy, (j - 4) * .135, -.25, 1.1, (i + j) % 3 ? .05 : .1, .36, .025)
    }
    box(block, navy, -.25, .27, 1.1, .73, .13, .03)
    const led = ball(block, teal, .49, .27, 1.1, .14)
    const padlock = group(block, 0, 1.24, 0)
    line(padlock, navy, [[-.31,.1,0],[-.31,.5,0],[0,.75,0],[.31,.5,0],[.31,.1,0]], .09)
    box(padlock, amber, 0, 0, 0, 1.02, .72, .44, .11)
    ball(padlock, navy, 0, .04, .22, .105)
    box(padlock, navy, 0, -.08, .225, .09, .17, .04)
    return { block, shell, led, padlock }
  })
  const links = [-1, 1].map(s =>
    line(root, navy, [[s * 3,-.65,.4],[s * 1.58,-.65,.4],[s * 1.48,.22,-.7],[0,.22,-.7]], .106))
  return {
    change(step) {
      const { shell, led } = blocks[1]
      shell.material.color.set(step ? red : teal)
      led.material.color.set(step ? red : teal)
      links[1].material.color.set(step ? red : navy)
    },
    pose(step, t) {
      const lift = Math.sin(t * pi)
      blocks[1].padlock.position.y = 1.24 + step * .35 + lift * .38
      blocks[1].padlock.rotation.z = -step * .42
      blocks[1].block.rotation.y = -.32 + lift * .42
      links[1].scale.x = step ? .57 : 1
    },
  }
}

function portrait(parent, x, y, z, i) {
  const person = group(parent, x, y, z)
  const skin = [0xffbf87, 0x995534, 0xdb864a, 0xffca8e][i]
  const hair = [navy, 0x443130, 0x642f26, navy][i]
  const jacket = [blue, orange, teal, navy][i]
  shadow(person, 0, -.8, 0, 3)
  disk(person, navy, 0, -.7, 0, 1, .16)
  box(person, jacket, 0, -.4, 0, 1.61, .68, 1.1, .26)
  box(person, cream, 0, -.28, .48, .42, .42, .08).rotation.z = pi / 4
  box(person, skin, 0, .42, 0, 1.26, 1.26, 1.15, .34)
  box(person, hair, 0, .94, -.08, 1.39, .55, 1.27, .24)
  for (const s of [-1, 1]) {
    ball(person, skin, s * .623, .39, .04, .144)
    ball(person, navy, s * .25, .47, .568, .068)
    if (i === 0 || i === 2) {
      solid(person, new T.TorusGeometry(.189, .028, 8, 28), navy, s * .25, .47, .61)
    }
  }
  if (i === 0 || i === 2) box(person, navy, 0, .47, .61, .12, .052, .05)
  if (i === 0) ball(person, hair, -.37, 1.22, -.22, .33)
  if (i === 1) {
    for (let j = -2; j <= 2; j++) ball(person, hair, j * .26, 1.04, .34, .25)
  }
  if (i === 2) box(person, hair, .57, .63, .12, .27, 1.14, .76, .12)
  if (i === 3) {
    box(person, navy, 0, 1.22, 0, 1.56, .15, 1.56).rotation.y = pi / 4
    line(person, amber, [[0,1.32,0],[.75,1.31,.25],[.81,.81,.33]], .04)
    ball(person, amber, .81, .78, .33, .11)
  }
  return person
}

function matching(root) {
  root.scale.setScalar(.86)
  const student = portrait(root, 0, -1.4, 2, 3)
  student.scale.setScalar(.88)
  const faculty = [-1, 0, 1].map((side, i) => {
    const x = side * 3.14
    const prof = portrait(root, x, .52, -1.6, i)
    prof.rotation.y = -side * .26
    const path = line(root, 0xff6900, [[0,-1.8,2],[x * .76,-1.72,1.7],[x,-1.12,.7],[x,.1,-1.65]], .096)
    const halo = solid(prof, new T.TorusGeometry(1.04,.085,10,48), amber, 0,-.62,0)
    halo.rotation.x = pi / 2
    return { prof, path, halo }
  })
  return {
    pick(ray) {
      return faculty.findIndex(({ prof }) => ray.intersectObject(prof, true).length > 0)
    },
    change(step) {
      faculty.forEach(({ path, halo }, i) => { path.visible = halo.visible = step === i })
    },
    pose(step, t) {
      student.rotation.y = (step - 1) * .47
      faculty.forEach(({ prof }, i) => {
        prof.position.y = .52 + (step === i ? .27 + Math.sin(t * pi) * .3 : 0)
        prof.scale.setScalar(step === i ? 1.1 : .9)
      })
    },
  }
}

const builders = { converge: negotiation, 'truth-trail': evidence, profpair: matching }

export function mount(canvas, id, initial, reduced) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-5, 5, 3, -3, .1, 60)
  camera.position.z = 18
  scene.add(new T.HemisphereLight(0xfffcf3, 0xd2dcfe, 1.88))
  const sun = place(scene, new T.DirectionalLight(0xfff2dc, 2.22), -4, 8, 5)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.normalBias = .025
  place(scene, new T.DirectionalLight(0xd2edff, 1.2), 2, 4, -4)

  const root = group(scene, 0, 0, 0)
  const tilt = id === 'profpair' ? .41 : .23
  const model = builders[id](root)
  let step = initial, frame, start = -Infinity, yaw = 0, pitch = 0
  model.change(step)
  root.rotation.x = tilt

  // Render only on resize, pointer motion, and during the short step transitions.
  function draw(now) {
    frame = 0
    const t = Math.min(1, (now - start) / 580)
    model.pose(step, t)
    root.rotation.y += (yaw - root.rotation.y) * .2
    root.rotation.x += (pitch + tilt - root.rotation.x) * .2
    renderer.render(scene, camera)
    if (t < 1 || Math.abs(root.rotation.y - yaw) + Math.abs(root.rotation.x - pitch - tilt) > .002) schedule()
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function move(event) {
    if (event.pointerType === 'touch') return
    const rect = canvas.getBoundingClientRect()
    yaw = ((event.clientX - rect.left) / rect.width - .5) * .55
    pitch = ((event.clientY - rect.top) / rect.height - .5) * .27
    schedule()
  }
  function reset() {
    yaw = pitch = 0
    schedule()
  }
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h, false)
    camera.right = Math.max(5, 2.94 * w / h)
    camera.left = -camera.right
    camera.top = camera.right * h / w
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    schedule()
  })
  resize.observe(canvas)
  if (!reduced) {
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', reset)
  }
  return {
    pick(x, y) {
      if (!model.pick) return -1
      const rect = canvas.getBoundingClientRect()
      const ray = new T.Raycaster()
      ray.setFromCamera({
        x: 2 * (x - rect.left) / rect.width - 1,
        y: 1 - 2 * (y - rect.top) / rect.height,
      }, camera)
      return model.pick(ray)
    },
    update(value) {
      step = value
      model.change(step)
      start = reduced ? -Infinity : performance.now()
      schedule()
    },
    dispose() {
      resize.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', reset)
      scene.traverse(item => {
        item.geometry?.dispose()
        item.material?.map?.dispose()
        item.material?.dispose()
      })
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
