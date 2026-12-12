import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { FEATURED_PROJECTS } from '../../data/content'
import ProjectGallery from './ProjectGallery'

it('starts with the live negotiation, cycles through the screenshots and resets on reopen', async () => {
  const user = userEvent.setup()
  const { container } = render(<ProjectGallery project={FEATURED_PROJECTS.find(p => p.id === 'converge')} />)
  // jsdom lacks the native dialog methods. Exercise the gallery state separately.
  const dialog = container.querySelector('dialog')
  dialog.showModal = () => { dialog.open = true }
  dialog.close = () => { dialog.open = false }
  const preview = screen.getByRole('button', { name: 'Preview Converge' })
  await user.click(preview)
  screen.getByRole('img', { name: 'Live negotiation' })
  await user.click(screen.getByRole('button', { name: 'Next screenshot' }))
  screen.getByRole('img', { name: 'Walk-away outcome' })
  await user.keyboard('{ArrowRight}')
  screen.getByRole('img', { name: 'Negotiation setup' })
  await user.keyboard('{ArrowLeft}')
  screen.getByRole('img', { name: 'Walk-away outcome' })
  await user.click(screen.getByRole('button', { name: 'Close preview' }))
  expect(dialog.open).toBe(false)
  await user.click(preview)
  screen.getByRole('img', { name: 'Live negotiation' })
})
