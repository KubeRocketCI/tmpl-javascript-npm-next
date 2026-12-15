import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import Home from './page'

afterEach(cleanup)

describe('Home page', () => {
  it('renders the logo', () => {
    render(<Home />)
    expect(screen.getByAltText('Next.js logo')).toBeInTheDocument()
  })

  it('points to the page source', () => {
    render(<Home />)
    expect(screen.getByText('src/app/page.tsx')).toBeInTheDocument()
  })
})
