import { useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiChevronRight, FiDownload } from 'react-icons/fi'
import { ARCHIPELAGO_PROJECTS, EXPERIENCES, FEATURED_PROJECTS, LINKS, SKILL_CATEGORIES } from '../../data/content'
import { BIO, CONTACT_HEADLINE, CONTACT_LEDE, FACTS, HEADLINE, LEDE } from '../../data/profile'
import './press.css'

// A fan of printed sheets projected onto an isometric plane.
const sheets = Array.from({ length: 35 }, (_, i) => {
  const t = i / 34
  return (
    <g key={i} transform={`translate(${111 * (t - 0.5)} ${125 - 250 * t}) scale(1 .435)`}>
      <rect x="-173" y="-173" width="346" height="346"
        style={{ '--turn': `${12 + 104 * t}deg`, '--twist': `${25 * t}deg` }} />
    </g>
  )
})

function Masthead() {
  return (
    <header className="press-header">
      <a className="press-name" href="#top">Andrew Van Ostrand</a>
      <span>Software Engineer</span>
      <nav aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href={LINKS.resume} download>Resume <FiDownload /></a>
    </header>
  )
}

function Cover() {
  return (
    <section className="press-cover">
      <h1>{HEADLINE.slice(0, -1)}<span>{HEADLINE.slice(-1)}</span></h1>
      <p>{LEDE}</p>
      <svg className="press-print" viewBox="-300 -236 600 472" aria-hidden="true">
        {sheets}
      </svg>
      <div>
        <a href="#work">Selected work <FiArrowDown /></a>
        <a href={`mailto:${LINKS.email}`}>Email <FiArrowUpRight /></a>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      {FEATURED_PROJECTS.map(project => (
        <article className="press-project" key={project.id}>
          <a href={project.link} target="_blank" rel="noreferrer">
            <img src={project.image} width={project.imageWidth} height={project.imageHeight} alt={project.imageAlt} loading="lazy" />
          </a>
          <div>
            <h3>{project.title}</h3>
            <p className="press-tagline">{project.tagline}</p>
            <p>{project.description}</p>
            <p className="press-tech">{project.tech.join(' · ')}</p>
            <a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <FiArrowUpRight /></a>
          </div>
        </article>
      ))}
      <div className="press-index">
        <h3>More projects</h3>
        <div>
          {ARCHIPELAGO_PROJECTS.map(project => {
            const label = <><strong>{project.title}</strong><span>{project.tagline}</span></>
            return project.link ? (
              <a key={project.id} className="press-row" href={project.link} target="_blank" rel="noreferrer">
                {label}<FiArrowUpRight />
              </a>
            ) : <div className="press-row" key={project.id}>{label}</div>
          })}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section className="press-index" id="experience">
      <h2>Experience</h2>
      <div>
        {EXPERIENCES.map((job, i) => (
          <div className="press-job" key={job.company}>
            <button type="button" aria-expanded={open === i} aria-controls={`press-role-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}>
              <FiChevronRight />
              <strong>{job.company}</strong>
              <span>{job.role}</span>
              <span>{job.period}</span>
            </button>
            <div id={`press-role-${i}`} hidden={open !== i}>
              <img alt={job.company} src={job.logo} />
              {job.summary && <p>{job.summary}</p>}
              <ul>{job.bullets.map(item => <li key={item}>{item}</li>)}</ul>
              <p className="press-tech">{job.tech.join(' · ')}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="press-profile" id="about">
      <div>
        <h2>About</h2>
        {BIO.map(text => <p key={text}>{text}</p>)}
        <dl>
          {FACTS.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
      <div id="skills">
        <h2>Skills</h2>
        <dl>
          {SKILL_CATEGORIES.map(({label, items}) => (
            <div key={label}><dt>{label}</dt><dd>{items.join(', ')}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact">
      <div className="press-width">
        <h2>{CONTACT_HEADLINE}</h2>
        <p>{CONTACT_LEDE}</p>
        <a href={`mailto:${LINKS.email}`}>{LINKS.email} <FiArrowUpRight /></a>
        <div className="press-links">
          <small>© {new Date().getFullYear()} Andrew Van Ostrand</small>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
          <a href={`mailto:${LINKS.email}`}>Email <FiArrowUpRight /></a>
          <a href={LINKS.resume} download>Resume <FiDownload /></a>
        </div>
      </div>
    </footer>
  )
}

export default function Press() {
  return (
    <div className="press" id="top">
      <div className="press-width">
        <Masthead />
        <main>
          <Cover />
          <Work />
          <Experience />
          <About />
        </main>
      </div>
      <Contact />
    </div>
  )
}
