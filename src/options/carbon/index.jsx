import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiPause, FiPlay, FiPlus, FiGithub, FiLinkedin, FiMail, FiCopy, FiCheck } from 'react-icons/fi'
import { EXPERIENCES, LINKS } from '../../data/content'
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference'
import { useActiveSection } from '../../hooks/useActiveSection'
import Wave from './Wave'
import Skills from './Skills'
import { highlights } from './highlights'
import Demo from './Demos'
import ProjectPicker from './ProjectPicker'
import { projects, moreProjects } from './projects'
import { IntegrationFlow } from './FrictionFree'
import './carbon.css'
import './frictionfree.css'
import './workflows.css'

const external = { target: '_blank', rel: 'noreferrer' }
const email = 'mailto:' + LINKS.email
const sections = ['Top', 'Work', 'Experience', 'About', 'Contact'].map(label => ({ label, id: label.toLowerCase() }))

function Header({ moving, toggle }) {
  const active = useActiveSection(sections)
  const nav = useRef(null)
  useLayoutEffect(() => {
    const el = nav.current
    const link = el.querySelector('[aria-current]')
    if (!link || !window.ResizeObserver) return
    function align() {
      el.style.setProperty('--left', link.offsetLeft + 'px')
      el.style.setProperty('--width', link.offsetWidth + 'px')
    }
    align()
    const observer = new ResizeObserver(align)
    observer.observe(el)
    observer.observe(link)
    return () => observer.disconnect()
  }, [active])
  return (
    <header>
      <div className="cb-inner">
        <a href="#top" className="cb-name">
          <svg aria-hidden="true" width="36" height="22" viewBox="0 0 36 22">
            <path d="M2 21 13 1 M12 21 23 1 M22 21 33 1" stroke="currentColor" strokeWidth="3" />
          </svg>
          Andrew Van Ostrand
        </a>
        <nav ref={nav} aria-label="Sections">
          {sections.slice(1).map(({id,label}) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        </nav>
        <div className="cb-actions">
          <a href={LINKS.resume} {...external}>Résumé <FiArrowUpRight /></a>
          <button className="cb-motion" aria-label={moving ? 'Pause animation' : 'Play animation'} onClick={toggle}>
            {moving ? <FiPause /> : <FiPlay />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Work({ active, setActive }) {
  return (
    <section id="work" tabIndex={-1}>
      <h2 className="cb-project-heading">Projects</h2>
      <div className="cb-work">
        <ProjectPicker active={active} onChange={setActive} />
        {projects.map((project,i) => (
          <div className="cb-panel" key={project.id} id={project.id + '-panel'} role="tabpanel" aria-labelledby={project.id + '-tab'} hidden={i !== active}>
            <div className="cb-intro">
              {project.role && <div className="cb-affiliation">{project.role}</div>}
              <h3>{project.headline || project.tagline}</h3>
              <p className="cb-prompt">{project.prompt}</p>
            </div>
            <Demo project={project} active={active === i} />
            <div className="cb-details">
              {project.headline && <p className="cb-affiliation">{project.tagline}</p>}
              <p>{project.description}</p>
              {project.implementation && <p>{project.implementation}</p>}
              <p className="cb-stack">{project.tech.join(' · ')}</p>
              <div className="cb-project-links">
                {project.role
                  ? <a href={'#' + project.id + '-role'}>View experience <FiArrowDown /></a>
                  : <a href={project.link} {...external}>{project.linkLabel} <FiArrowUpRight /></a>}
                {project.status && <span>{project.status}</span>}
                {project.id === 'converge' && <a href={project.image} {...external}>Screenshot <FiArrowUpRight /></a>}
              </div>
              {project.id === 'frictionfree' && <IntegrationFlow />}
            </div>
          </div>
        ))}
      </div>
      <div className="cb-more">
        <h3>More projects</h3>
        <div>
          {moreProjects.map(project => {
            const content = <><strong>{project.title}</strong><span>{project.tagline}</span></>
            if (project.description) return (
              <details key={project.id}>
                <summary>{content}<FiPlus aria-hidden="true" /></summary>
                <p>{project.description}</p>
                <a href={project.link} {...external}>{project.linkLabel} <FiArrowUpRight /></a>
              </details>
            )
            return project.link
              ? <a key={project.id} href={project.link} {...external}>{content}<FiArrowUpRight /></a>
              : <div key={project.id}>{content}</div>
          })}
        </div>
      </div>
    </section>
  )
}

function Experience({ open, setOpen }) {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <div>
        {EXPERIENCES.map((job,i) => {
          const highlight = highlights[job.company]
          const project = projects.find(item => item.title === job.company)
          return (
            <div key={job.company} id={job.id} className="cb-role">
              <div className="cb-role-heading">
                <img src={job.logo} alt="" />
                <h3>
                  <button aria-label={job.company + ', ' + job.role} aria-describedby={job.id + '-result ' + job.id + '-period'}
                    aria-expanded={open === i} aria-controls={'cb-role-' + i} onClick={() => setOpen(i === open ? -1 : i)}>
                    {job.role}
                    <FiPlus aria-hidden="true" />
                  </button>
                </h3>
                <small id={job.id + '-result'}>{highlight.result}</small>
                <span id={job.id + '-period'}>{job.period}</span>
              </div>
              <div className="cb-role-detail" id={'cb-role-' + i} hidden={open !== i}>
                <strong>{job.company} · {job.location}</strong>
                <p>{highlight.detail}</p>
                {highlight.extra && <p>{highlight.extra}</p>}
                <p className="cb-stack">{job.tech.join(' · ')}</p>
                {project && <a href={'#' + project.id}>Try the {job.company} demo <FiArrowUp /></a>}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <div className="cb-bio">
        <div className="cb-story">
          <p>I like finding the part of a system that makes someone wait.</p>
          <p>At Lehigh, that meant tracing how a compiler moves data across a network. At Vomar, it meant figuring out why people on the shop floor had to hunt through shared files to check a job.</p>
          <p>These days I’m exploring a different kind of delay with <a href="#frictionfree">FrictionFree</a>. How quickly can an engineer find a fix their team already shipped?</p>
        </div>
        <div className="cb-profile">
          <img src="/images/andrew.jpg" alt="Andrew Van Ostrand" width="360" height="360" loading="lazy" />
          <div><strong>Lehigh University</strong>
            <p>B.S. in Computer Science and Business</p>
            <p>Dec 2026 · 3.74 GPA</p>
          </div>
        </div>
      </div>
      <Skills />
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setMessage('Copied')
    } catch {
      setMessage('Select the address to copy it')
    }
  }
  return (
    <footer id="contact" className="cb-split">
      <h2>Contact</h2>
      <div>
        <h3>Let’s talk systems.</h3>
        <p>I graduate in December 2026. If you’re hiring a new-grad engineer to work on backend infrastructure or developer tools, I’d love to hear from you.</p>
        <div className="cb-email">
          <a href={email}>{LINKS.email}</a>
          <button aria-label="Copy email address" onClick={copy}>{message === 'Copied' ? <FiCheck /> : <FiCopy />}</button>
          <span role="status">{message}</span>
        </div>
        <div className="cb-social">
          <a href={LINKS.github} {...external}>GitHub <FiArrowUpRight /></a>
          <a href={LINKS.linkedin} {...external}>LinkedIn <FiArrowUpRight /></a>
          <a href={LINKS.resume} download>Download résumé <FiArrowDown /></a>
        </div>
        <div className="cb-end">© {new Date().getFullYear()} Andrew Van Ostrand<a href="#top">Top <FiArrowUp /></a></div>
      </div>
    </footer>
  )
}

function projectIndex() {
  return projects.findIndex(project => '#' + project.id === window.location.hash)
}

export default function Carbon() {
  const [active, setActive] = useState(() => Math.max(0, projectIndex()))
  const [open, setOpen] = useState(0)
  const reduced = useReducedMotionPreference()
  const [play, setPlay] = useState(null)
  const moving = play ?? !reduced
  useEffect(() => setPlay(null), [reduced])

  // Tab clicks keep the reader in place. Incoming links and history traversal
  // also reveal the corresponding demo or role and move keyboard focus there.
  useLayoutEffect(() => {
    function reveal(behavior = 'auto') {
      const index = projectIndex()
      const role = EXPERIENCES.findIndex(job => '#' + job.id === location.hash)
      if (index >= 0 || location.hash === '#work') {
        setActive(Math.max(0, index))
        if (index < 0) return
        document.getElementById(projects[index].id + '-tab')?.focus({ preventScroll: true })
        document.getElementById('work')?.scrollIntoView?.({ behavior })
      } else if (role >= 0) {
        setOpen(role)
        document.querySelector('#' + EXPERIENCES[role].id + ' button')?.focus({ preventScroll: true })
      }
    }
    // Reusing the current fragment doesn't dispatch another hashchange.
    function repeat(event) {
      const link = event.target.closest('a[href^="#"]')
      if (link && link.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey) reveal()
    }
    function onHashChange() { reveal() }
    reveal('instant')
    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('click', repeat)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('click', repeat)
    }
  }, [])

  useLayoutEffect(() => {
    const role = EXPERIENCES[open]
    if (role && location.hash === '#' + role.id) document.getElementById(role.id)?.scrollIntoView?.()
  }, [open])

  function chooseProject(index) {
    const hash = '#' + projects[index].id
    if (location.hash !== hash) history.pushState(null, '', hash)
    setActive(index)
  }

  return (
    <div className="carbon">
      <a className="cb-skip" href="#work">Skip to projects</a>
      <Wave moving={moving} />
      <Header moving={moving} toggle={() => setPlay(!moving)} />
      <main>
        <div className="cb-hero" id="top">
          <div className="cb-inner">
            <p className="cb-role-label">Software Engineer · Dec 2026 Grad</p>
            <h1>Andrew<br /> Van Ostrand</h1>
            <p>I build backend systems and developer tools, from digital vehicle titles at Vitu to credential verification for my Oracle-sponsored capstone at Lehigh.</p>
            <div className="cb-links">
              <a href="#work">Projects <FiArrowDown /></a>
              <a className="cb-resume" href={LINKS.resume} {...external}>Résumé <FiArrowUpRight /></a>
              <a href={email} aria-label="Email Andrew" title="Email Andrew"><FiMail /></a>
              <a href={LINKS.github} {...external} aria-label="GitHub" title="GitHub"><FiGithub /></a>
              <a href={LINKS.linkedin} {...external} aria-label="LinkedIn" title="LinkedIn"><FiLinkedin /></a>
            </div>
          </div>
        </div>
        <div className="cb-inner">
          <Work active={active} setActive={chooseProject} />
          <Experience open={open} setOpen={setOpen} />
          <About />
        </div>
      </main>
      <div className="cb-inner"><Contact /></div>
    </div>
  )
}
