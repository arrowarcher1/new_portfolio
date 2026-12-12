import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { FEATURED_PROJECTS } from '../../data/content'
import ProjectDemo from './ProjectDemo'

// jsdom exercises the controls independently of WebGL.
it.each([
  ['converge', 'Bid $80 · Ask $120', [
    ['Counteroffer', 'Bid $90 · Ask $110'],
    ['Meet halfway', 'Deal at $100'],
    ['Start over', 'Bid $80 · Ask $120'],
  ]],
  ['truth-trail', 'All hashes match', [
    ['Alter record', 'Block 2 · Hash mismatch'],
    ['Restore record', 'All hashes match'],
  ]],
  ['profpair', 'AI → Prof. Chen', [
    ['Web', 'Web → Prof. Patel'],
    ['Systems', 'Systems → Prof. Lee'],
    ['AI', 'AI → Prof. Chen'],
  ]],
])('%s updates the example without requiring a graphics context', async (id, initial, steps) => {
  const user = userEvent.setup()
  render(<ProjectDemo project={FEATURED_PROJECTS.find(p => p.id === id)} />)
  const output = screen.getByRole('status')
  expect(output.textContent).toBe(initial)
  for (const [name, result] of steps) {
    await user.click(screen.getByRole('button', { name }))
    expect(output.textContent).toBe(result)
  }
})
