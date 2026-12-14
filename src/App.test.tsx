import { render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App'
import { ProjectCard } from './components/project-card'
import { graveyard, works } from './data'

beforeEach(() => {
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }))
})
afterEach(() => vi.unstubAllGlobals())

function stubFetch(impl: () => Promise<unknown>) {
  vi.stubGlobal('fetch', vi.fn(impl))
}
const ok = (body: unknown) => () => Promise.resolve({ ok: true, json: () => Promise.resolve(body) })

test('renders name and tagline', () => {
  stubFetch(ok({ members: [] }))
  render(<App />)
  expect(screen.getByRole('heading', { level: 1, name: 'Hessel van Bakel' })).toBeInTheDocument()
  expect(screen.getByText('Builds stuff, breaks stuff, sometimes finishes stuff.')).toBeInTheDocument()
})

test('renders a card per project and every graveyard entry', () => {
  stubFetch(ok({ members: [] }))
  render(<App />)
  for (const w of works) expect(screen.getByRole('heading', { level: 3, name: w.name })).toBeInTheDocument()
  for (const g of graveyard) {
    expect(screen.getByText(g.name)).toBeInTheDocument()
    expect(screen.getByText(g.epitaph)).toBeInTheDocument()
  }
  expect(screen.getByText("Projects that didn't make it.")).toBeInTheDocument()
})

test('external links open in a new tab safely', () => {
  stubFetch(ok({ members: [] }))
  render(<App />)
  const links = screen.getAllByRole('link')
  expect(links.length).toBeGreaterThan(works.length)
  for (const a of links) {
    expect(a).toHaveAttribute('target', '_blank')
    expect(a).toHaveAttribute('rel', 'noopener noreferrer')
  }
})

test('bot online shows Online badge on the status project only', async () => {
  stubFetch(ok({ members: [{ username: 'Safety Inspector' }] }))
  render(<App />)
  expect(await screen.findByText('Online')).toBeInTheDocument()
  expect(screen.getAllByText(/^(Online|Offline|Status unknown)$/)).toHaveLength(works.filter((w) => w.status).length)
})

test('fetch failure shows Status unknown', async () => {
  stubFetch(() => Promise.reject(new Error('network')))
  render(<App />)
  expect(await screen.findByText('Status unknown')).toBeInTheDocument()
  expect(screen.queryByText('Online')).not.toBeInTheDocument()
})

test('project without links or status renders no link and no badge', () => {
  const { container } = render(<ProjectCard work={{ name: 'x', description: 'y' }} status="unknown" />)
  const card = within(container)
  expect(card.getByText('y')).toBeInTheDocument()
  expect(card.queryByRole('link')).toBeNull()
  expect(card.queryByText('Status unknown')).toBeNull()
})
