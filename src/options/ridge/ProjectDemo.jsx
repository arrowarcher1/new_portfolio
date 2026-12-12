import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiRotateCcw } from 'react-icons/fi'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const examples = {
  converge: {
    label: 'Negotiation',
    states: ['Bid $80 · Ask $120', 'Bid $90 · Ask $110', 'Deal at $100'],
    actions: ['Counteroffer', 'Meet halfway', 'Start over'],
  },
  'truth-trail': {
    label: 'Evidence chain',
    states: ['All hashes match', 'Block 2 · Hash mismatch'],
    actions: ['Alter record', 'Restore record'],
  },
  profpair: {
    label: 'Faculty match',
    states: ['AI → Prof. Chen', 'Systems → Prof. Lee', 'Web → Prof. Patel'],
    subjects: ['AI', 'Systems', 'Web'],
  },
}

export default function ProjectDemo({ project }) {
  const { id } = project
  const { label, states, actions, subjects } = examples[id]
  const [step, setStep] = useState(0)
  const [fallback, setFallback] = useState(false)
  const canvas = useRef(null)
  const scene = useRef(null)
  const reduced = useReducedMotion()
  const current = useRef(step)
  useEffect(() => {
    current.current = step
    scene.current?.update(step)
  }, [step])

  useEffect(() => {
    const element = canvas.current
    if (!window.IntersectionObserver || !window.ResizeObserver) {
      setFallback(true)
      return
    }
    let disposed = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import('./miniatures').then(({ mount }) => {
        if (disposed) return
        scene.current = mount(element, id, current.current, reduced)
        setFallback(!scene.current)
      }).catch(() => { if (!disposed) setFallback(true) })
    }, { rootMargin: '240px' })
    observer.observe(element)
    return () => {
      disposed = true
      observer.disconnect()
      scene.current?.dispose()
      scene.current = null
    }
  }, [id, reduced])

  const next = () => setStep(value => (value + 1) % states.length)
  function interact(event) {
    const pick = event.detail && subjects ? scene.current?.pick(event.clientX, event.clientY) : -1
    if (pick >= 0) setStep(pick)
    else next()
  }
  const reset = step === states.length - 1
  return (
    <div className={'project-cover ' + id} role="group" aria-label={label + ' example'}>
      <button type="button" className="model" onClick={interact}
        aria-label={label + ' example, ' + (actions?.[step] || 'next subject')}>
        <canvas ref={canvas} aria-hidden="true" />
        {fallback && <img src={project.image} alt="" />}
      </button>
      <div className="demo-controls">
        <output aria-label={label + ' example'}>{states[step]}</output>
        {subjects ? (
          <div>{subjects.map((subject, i) => (
            <button key={subject} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>{subject}</button>
          ))}</div>
        ) : (
          <button type="button" onClick={next}>{actions[step]} {reset ? <FiRotateCcw /> : <FiArrowRight />}</button>
        )}
      </div>
    </div>
  )
}
