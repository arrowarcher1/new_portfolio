import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi'

export default function ProjectGallery({ project }) {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)
  const shots = project.id === 'converge' ? [
    { src: '/images/converge-seed.webp', label: 'Negotiation setup' },
    { src: project.image, label: 'Live negotiation' },
    { src: '/images/converge-walkaway.webp', label: 'Walk-away outcome' },
  ] : [{ src: project.image, label: project.title + ' logo' }]
  const move = delta => setIndex(i => (i + delta + shots.length) % shots.length)

  return (
    <>
      <button type="button" className="expand" aria-haspopup="dialog"
        aria-label={'Preview ' + project.title} onClick={() => {
          setIndex(shots.length > 1 ? 1 : 0)
          dialog.current.showModal()
        }}>
        <FiMaximize2 /> {shots.length > 1 ? 'Screenshots' : 'Project art'}
      </button>
      <dialog ref={dialog} className="project-gallery" aria-label={project.title + ' preview'}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}>
        <div>
          <div className="gallery-bar">
            <strong>{project.title} {shots.length > 1 ? 'screenshots' : 'artwork'}</strong>
            <button aria-label="Close preview" onClick={() => dialog.current.close()}><FiX /></button>
          </div>
          <img loading="lazy" src={shots[index].src} alt={shots[index].label} />
          {shots.length > 1 && (
            <div className="gallery-bar">
              <button aria-label="Previous screenshot" onClick={() => move(-1)}><FiArrowLeft /></button>
              <span aria-live="polite">{shots[index].label}</span>
              <button aria-label="Next screenshot" onClick={() => move(1)}><FiArrowRight /></button>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}
