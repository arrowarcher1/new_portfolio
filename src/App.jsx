import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'

const designs = {
  ridge: lazy(() => import('./options/ridge')),
  press: lazy(() => import('./options/press')),
  orbit: lazy(() => import('./options/orbit')),
  carbon: lazy(() => import('./options/carbon')),
}

function currentSection(frame) {
  const page = frame.contentDocument
  const height = frame.clientHeight
  if (!page?.getElementById('top')) return ''
  if (page.documentElement.scrollHeight - frame.contentWindow.scrollY <= height + 2) {
    return '#contact'
  }
  const id = ['experience', 'work', 'about', 'contact'].find(id => {
    const box = page.getElementById(id)?.getBoundingClientRect()
    return box && box.top <= height * .4 && box.bottom > height * .4
  })
  return id ? '#' + id : ''
}

function Compare() {
  const frame = useRef(null)
  const [current, setCurrent] = useState({ name: 'carbon', section: '' })
  return (
    <div className="comparison">
      <nav aria-label="Portfolio designs">
        {Object.keys(designs).map(name => (
          <button key={name} aria-pressed={name === current.name}
            onClick={() => name !== current.name && setCurrent({ name, section: currentSection(frame.current) })}>
            {name[0].toUpperCase() + name.slice(1)}
          </button>
        ))}
        <a href={'/' + current.name} onClick={event => {
          event.currentTarget.hash = currentSection(frame.current)
        }}>Full page ↗</a>
      </nav>
      <iframe title="Portfolio preview" ref={frame} src={'/' + current.name + current.section} />
    </div>
  )
}

function Page({ Portfolio }) {
  // On direct links the browser can process the fragment before the lazy page mounts.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    const target = document.getElementById(id)
    if (!target) return
    target.scrollIntoView({ behavior: 'instant' })
    document.fonts?.ready.then(() => {
      if (target.isConnected && window.location.hash === '#' + id) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
  }, [])
  return <Portfolio />
}

export default function App() {
  const path = window.location.pathname.split('/')[1]
  if (path === 'compare') return <Compare />
  const Portfolio = Object.hasOwn(designs, path) ? designs[path] : designs.carbon
  return <Suspense fallback={null}><Page Portfolio={Portfolio} /></Suspense>
}
