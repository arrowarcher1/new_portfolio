import { useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiArrowUp, FiChevronDown, FiDownload, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { ARCHIPELAGO_PROJECTS, EXPERIENCES, FEATURED_PROJECTS, LINKS, SKILL_CATEGORIES } from '../../data/content'
import { BIO, CONTACT_HEADLINE, CONTACT_LEDE, FACTS, HEADLINE, LEDE } from '../../data/profile'
import '@fontsource-variable/dm-sans'
import '@fontsource/ibm-plex-mono/latin-500.css'
import ProjectGallery from './ProjectGallery'
import ProjectDemo from './ProjectDemo'
import vitu from './logos/vitu.svg'
import oracle from './logos/oracle.svg'
import lehigh from './logos/lehigh.svg'
import vomar from './logos/vomar.svg'
import './ridge.css'

const wordmarks = { Vitu: vitu, Oracle: oracle, 'Lehigh University': lehigh, 'Vomar Products': vomar }

const email = 'mailto:' + LINKS.email
const external = { target: '_blank', rel: 'noreferrer' }

function Mark() {
  return <svg viewBox="0 0 36 20" width="43" aria-hidden="true" shapeRendering="crispEdges">
    <path fill="currentColor" d="M0 20v-2h2v-2h2v-2h2v-2h2v-2h2V8h2V6h2V4h2V2h2V0h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v4Z"/>
    <path fill="white" d="M8 16v-2h2v-2h2v-2h2V8h2V6h2V4h2v2h2v2h2v2h2v2h-4v-2h-2v4h-2v-2h-2v-2h-2v4h-2v2Z"/>
    <path fill="#ff661a" d="M2 2h6v6H2Z"/>
  </svg>
}

function Summit() {
  return (
    <div id="top" className="summit" onPointerMove={event => {
      if (event.pointerType === 'mouse') {
        event.currentTarget.style.setProperty('--drift', (0.5 - event.clientX / window.innerWidth) * 18 + 'px')
      }
    }}>
      <img className="landscape" src="/images/ridge.webp" alt="" fetchpriority="high" />
      <header className="trail">
        <a href="#top"><Mark />Andrew Van Ostrand</a>
        <nav aria-label="Sections">
          {['Work','Experience','About','Contact'].map(label =>
            <a key={label} href={'#' + label.toLowerCase()}>{label}</a>)}
        </nav>
        <a href={LINKS.resume} download>Resume <FiDownload /></a>
      </header>
      <div className="trail intro">
        <h1>{HEADLINE}</h1>
        <p>{LEDE}</p>
        <div className="actions">
          <a className="sun" href="#work">Selected work <FiArrowDown /></a>
          <a href={email}><FiMail /> Email</a>
        </div>
      </div>
    </div>
  )
}

function Tags({ items }) {
  return <ul className="tags">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function Work() {
  return (
    <section id="work">
      <h2>Selected work</h2>
      {FEATURED_PROJECTS.map(project => (
        <article key={project.id}>
          <ProjectDemo project={project} />
          <div className="project-info">
            <h3><a href={project.link} {...external}>{project.title}</a></h3>
            <strong>{project.tagline}</strong>
            <p>{project.description}</p>
            <Tags items={project.tech} />
            <div className="project-links">
              <a href={project.link} {...external}>{project.linkLabel} <FiArrowUpRight /></a>
              <ProjectGallery project={project} />
            </div>
          </div>
          <svg className="trail-line" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 0C4 104 170 22 273 49S590 4 596 100" />
            <circle cx="273" cy="49" r="7" />
          </svg>
        </article>
      ))}
      <h3>More projects</h3>
      {ARCHIPELAGO_PROJECTS.map(project => {
        const content = <><strong>{project.title}</strong><span>{project.tagline}</span></>
        return project.link
          ? <a className="more" key={project.id} href={project.link} {...external}>{content}<FiArrowUpRight /></a>
          : <div className="more" key={project.id}>{content}</div>
      })}
    </section>
  )
}

function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience">
      <h2>Experience</h2>
      {EXPERIENCES.map((job, index) => (
        <div key={job.company} className="job">
          <button aria-expanded={open === index} aria-controls={'role-' + index}
            onClick={() => setOpen(open === index ? -1 : index)}>
            <img src={wordmarks[job.company] || job.logo} alt={job.company} />
            <strong>{job.role}</strong><span className="period">{job.period}</span><FiChevronDown />
          </button>
          <div id={'role-' + index} hidden={open !== index}>
            <strong>{job.company} · {job.location}</strong>
            {job.summary && <p>{job.summary}</p>}
            <ul>{job.bullets.map(line => <li key={line}>{line}</li>)}</ul>
            <Tags items={job.tech} />
          </div>
        </div>
      ))}
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <div>
        <h2>About</h2>
        <h3>Software Engineer</h3>
        {BIO.map(line => <p key={line}>{line}</p>)}
        <dl>{FACTS.map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <div id="skills">
        <h2>Skills</h2>
        {SKILL_CATEGORIES.map(group => <div key={group.label}><strong>{group.label}</strong><Tags items={group.items} /></div>)}
      </div>
    </section>
  )
}

// One silhouette per ridge keeps the footer light even with hundreds of trees.
const forest = ['#72998a', '#285f57', '#083e3a'].map((color, row) => {
  const trees = Array.from({ length: 122 }, (_, i) => {
    const y = Math.round(36 + 19 * row + 19 * Math.sin(i / 12 + row) + 12 * Math.cos(i * 23))
    const x = i * 10
    return `M${x} ${y}l-5 13h2l-5 10h4l-6 10h4V112h12V${y + 33}h4l-6-10h4l-5-10h2Z`
  })
  return <path key={color} fill={color} d={trees.join('')} />
})

export default function Ridge() {
  return (
    <div className="ridge">
      <Summit />
      <main className="trail"><Work /><Experience /><About /></main>
      <footer id="contact">
        <svg viewBox="0 0 1200 112" preserveAspectRatio="none" aria-hidden="true">{forest}</svg>
        <div className="trail">
          <h2>{CONTACT_HEADLINE}</h2>
          <p>{CONTACT_LEDE}</p>
          <div className="actions">
            <a className="sun" href={email}><FiMail />{LINKS.email}</a>
            <a href={LINKS.github} {...external} aria-label="GitHub"><FaGithub /></a>
            <a href={LINKS.linkedin} {...external} aria-label="LinkedIn"><FaLinkedin /></a>
            <a href={LINKS.resume} download>Resume <FiDownload /></a>
          </div>
          <div className="end">© {new Date().getFullYear()} Andrew Van Ostrand<a href="#top">Back to top <FiArrowUp /></a></div>
        </div>
      </footer>
    </div>
  )
}
