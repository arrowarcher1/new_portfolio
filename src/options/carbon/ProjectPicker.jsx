import { projects } from './projects'

// Each symbol echoes its project’s interactive example.
function SymbolMark({ id }) {
  return (
    <svg className="cb-symbol" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      {id === 'frictionfree' && <path d="M23 2 5 23h13l-2 15 19-22H22Z" strokeLinejoin="round" strokeWidth="2" />}
      {id === 'converge' && Array.from({ length: 6 }, (_,i) => (
        <path key={i} d={`M2 ${5 + 6*i}C17 ${5 + 6*i} 23 ${35 - 6*i} 38 ${35 - 6*i}`} />
      ))}
      {id === 'vitu' && [0, 7, 14].map(y => (
        <path key={y} d="M20 3 37 13 20 23 3 13Z" transform={`translate(0 ${y})`} />
      ))}
    </svg>
  )
}

export default function ProjectPicker({ active, onChange }) {
  function navigate(event) {
    const count = projects.length
    const positions = {
      ArrowLeft: (active + count - 1) % count,
      ArrowRight: (active + 1) % count,
      Home: 0,
      End: count - 1,
    }
    if (!Object.hasOwn(positions, event.key)) return
    event.preventDefault()
    const next = positions[event.key]
    onChange(next)
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus()
  }

  return (
    <div className="cb-projects" role="tablist" aria-label="Featured projects" onKeyDown={navigate}>
      {projects.map((project, i) => (
        <div className="cb-tab" role="presentation" key={project.id}>
          <button id={project.id + '-tab'} role="tab" aria-describedby={project.id + '-summary'} aria-selected={i === active}
            aria-controls={project.id + '-panel'} tabIndex={i === active ? 0 : -1} onClick={() => onChange(i)}>
            {project.id === 'oracle' ? (
              <>
                <img className="cb-oracle-wordmark" src="/images/logos/oracle.svg" alt="" />
                <span className="cb-oracle-name">{project.title}</span>
              </>
            ) : (
              <><SymbolMark id={project.id} />{project.title}</>
            )}
          </button>
          <small id={project.id + '-summary'}>{project.summary}</small>
        </div>
      ))}
    </div>
  )
}
