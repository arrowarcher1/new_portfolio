import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ARCHIPELAGO_PROJECTS, EXPERIENCES, FEATURED_PROJECTS, LINKS, SKILL_CATEGORIES } from '../data/content'
import { BIO, HEADLINE, LEDE } from '../data/profile'
import Ridge from './ridge'
import Orbit from './orbit'
import Press from './press'
import Carbon from './carbon'

vi.mock('./orbit/Knot', () => ({ default: () => null }))

describe.each(Object.entries({ Ridge, Orbit, Press, Carbon }))('%s portfolio', (_, Design) => {
  it('preserves the content, anchors, and outbound destinations', () => {
    const { container } = render(<Design />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(Design === Carbon ? 'Andrew Van Ostrand' : HEADLINE)
    screen.getByText(Design === Carbon ? /digital vehicle titles at Vitu.*Oracle-sponsored capstone/ : LEDE)
    if (Design === Carbon) screen.getByText(/3.74 GPA/)
    else for (const line of BIO) screen.getByText(line)
    for (const id of ['work', 'experience', 'about', 'contact', 'top']) {
      expect(container.querySelector('a[href="#' + id + '"]')).toBeTruthy()
      expect(document.getElementById(id)).toBeTruthy()
    }
    for (const project of [...FEATURED_PROJECTS, ...ARCHIPELAGO_PROJECTS]) {
      within(document.getElementById('work')).getByText(project.title)
      screen.getByText(project.tagline)
      if (project.description) screen.getByText(project.description)
      if (project.link) expect(container.querySelector('a[href="' + project.link + '"]')).toBeTruthy()
    }
    expect(document.getElementById('skills')).toBeTruthy()
    if (Design === Carbon) expect(container.querySelectorAll('.cb-tools a')).toHaveLength(14)
    else for (const group of SKILL_CATEGORIES) {
      for (const item of group.items) expect(document.getElementById('about').textContent).toContain(item)
    }
    for (const url of [LINKS.linkedin, LINKS.github, 'mailto:' + LINKS.email]) {
      expect(container.querySelector('footer a[href="' + url + '"]')).toBeTruthy()
    }
    expect(container.querySelectorAll('a[download][href="' + LINKS.resume + '"]')).toHaveLength(Design === Carbon ? 1 : 2)
    if (Design === Carbon) expect(container.querySelectorAll('a[target="_blank"][href="' + LINKS.resume + '"]')).toHaveLength(2)
  })

  it('starts on the first employer and lets the reader open and close every role', async () => {
    const user = userEvent.setup()
    render(<Design />)
    const buttons = within(document.getElementById('experience')).getAllByRole('button')
    expect(buttons).toHaveLength(EXPERIENCES.length)
    expect(buttons[0].getAttribute('aria-expanded')).toBe('true')
    for (const [index, button] of buttons.entries()) {
      if (index) await user.click(button)
      const panel = document.getElementById(button.getAttribute('aria-controls'))
      expect(panel.hidden).toBe(false)
      if (Design === Carbon) expect(panel.textContent).toContain(EXPERIENCES[index].location)
      else for (const bullet of EXPERIENCES[index].bullets) expect(panel.textContent).toContain(bullet)
      await user.click(button)
      expect(panel.hidden).toBe(true)
    }
  })
})
