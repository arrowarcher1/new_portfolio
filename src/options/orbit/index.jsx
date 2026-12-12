import { useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiArrowUp, FiChevronDown, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { ARCHIPELAGO_PROJECTS, EXPERIENCES, FEATURED_PROJECTS, LINKS, SKILL_CATEGORIES } from '../../data/content'
import { BIO, CONTACT_HEADLINE, CONTACT_LEDE, FACTS, HEADLINE, LEDE } from '../../data/profile'
import Knot from './Knot'
import './orbit.css'

const external = { target: '_blank', rel: 'noreferrer' }

function Header() {
  return (
    <header>
      <div className="orb-width">
        <a className="orb-mark" href="#top">Andrew Van Ostrand</a>
        <nav aria-label="Sections">
          {['Work', 'Experience', 'About', 'Contact'].map(label => (
            <a key={label} href={'#' + label.toLowerCase()}>{label}</a>
          ))}
        </nav>
        <a className="orb-resume" href={LINKS.resume} download>Resume <FiArrowDown /></a>
      </div>
    </header>
  )
}

function Emphasis({ children }) {
  const space = children.lastIndexOf(' ')
  return <>{children.slice(0, space)} <em>{children.slice(space + 1)}</em></>
}

function Stream() {
  return (
    <svg aria-hidden="true" className="orb-stream" viewBox="0 0 1200 200" fill="none">
      {Array.from({ length: 36 }, (_, i) => (
        <path key={i} d={`M0 ${126 + i * 1.9} C260 ${-65 + i * 4} 390 ${225 - i * 2} 600 ${118 + i} S965 ${-65 + i * 4} 1200 ${45 - i}`}
          stroke={i % 3 ? '#7884ff' : '#8ddaff'} opacity={i % 5 ? .36 : .85}
          strokeDasharray={i % 4 ? '1 6' : 'none'} strokeWidth={i % 4 ? 2 : .8} />
      ))}
    </svg>
  )
}

function Work() {
  return (
    <section className="orb-section" id="work">
      <h2>Selected work</h2>
      {FEATURED_PROJECTS.map(project => (
        <article key={project.id}>
          <a className="orb-image" href={project.link} {...external}>
            <img src={project.image} width={project.imageWidth} height={project.imageHeight} alt={project.imageAlt} loading="lazy" />
          </a>
          <div>
            <h3>{project.title}</h3>
            <p className="orb-tag">{project.tagline}</p>
            <p>{project.description}</p>
            <p className="orb-stack">{project.tech.join(' · ')}</p>
            <a className="orb-line" href={project.link} {...external}>{project.linkLabel} <FiArrowUpRight /></a>
          </div>
        </article>
      ))}
      <h3>More work</h3>
      {ARCHIPELAGO_PROJECTS.map(project => {
        const info = <><strong>{project.title}</strong><span>{project.tagline}</span></>
        return project.link
          ? <a key={project.id} className="orb-extra" href={project.link} {...external}>{info}<FiArrowUpRight /></a>
          : <div key={project.id} className="orb-extra">{info}</div>
      })}
    </section>
  )
}

function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section className="orb-section" id="experience">
      <h2>Experience</h2>
      {EXPERIENCES.map(({ company, period, role, bullets, tech, logo, summary }, i) => (
        <div className="orb-role" key={company}>
          <button type="button" aria-expanded={open === i} aria-controls={'orb-' + i}
            onClick={() => setOpen(open === i ? -1 : i)}>
            <img src={logo} alt={company} loading="lazy" />
            <span>{role}</span><small>{period}</small><FiChevronDown />
          </button>
          <div id={'orb-' + i} hidden={open !== i}>
            {summary && <p>{summary}</p>}
            <ul>{bullets.map(item => <li key={item}>{item}</li>)}</ul>
            <p className="orb-stack">{tech.join(' · ')}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

function About() {
  return (
    <section className="orb-section" id="about">
      <h2>About</h2>
      <div className="orb-bio">
        <div>{BIO.map(p => <p key={p}>{p}</p>)}</div>
        <dl>{FACTS.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <h3 id="skills">Skills</h3>
      <div className="orb-skills">
        {SKILL_CATEGORIES.map(({ label, items }) => (
          <div key={label}><h4>{label}</h4><p>{items.join(', ')}</p></div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className="orb-section">
      <Stream />
      <h2>Contact</h2>
      <p className="orb-title"><Emphasis>{CONTACT_HEADLINE}</Emphasis></p>
      <p>{CONTACT_LEDE}</p>
      <a className="orb-line" href={'mailto:' + LINKS.email}>{LINKS.email} <FiArrowUpRight /></a>
      <div className="orb-social">
        <span>© {new Date().getFullYear()} Andrew Van Ostrand</span>
        <a href={LINKS.github} aria-label="GitHub" {...external}><FiGithub /></a>
        <a href={LINKS.linkedin} aria-label="LinkedIn" {...external}><FiLinkedin /></a>
        <a href={'mailto:' + LINKS.email} aria-label="Email"><FiMail /></a>
        <a href={LINKS.resume} download>Resume <FiArrowDown /></a>
        <a href="#top" aria-label="Back to top"><FiArrowUp /></a>
      </div>
    </footer>
  )
}

export default function Orbit() {
  return (
    <div className="orbit" id="top">
      <Header />
      <div className="orb-width">
        <main>
          <section className="orb-hero">
            <div>
              <p className="orb-role-label">Software Engineer</p>
              <h1><Emphasis>{HEADLINE}</Emphasis></h1>
              <p>{LEDE}</p>
              <div className="orb-actions">
                <a href="#work">Selected work <FiArrowDown /></a>
                <a className="orb-line" href={'mailto:' + LINKS.email}>Email <FiArrowUpRight /></a>
              </div>
            </div>
            <Knot />
            <Stream />
          </section>
          <Work />
          <Experience />
          <About />
        </main>
        <Contact />
      </div>
    </div>
  )
}
