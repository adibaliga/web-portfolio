import { render, screen } from '@testing-library/react'
import Hero from '@/components/sections/Hero'

// Mock framer-motion to avoid animation issues in tests
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    h2: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    a: ({ children, ...props }: any) => <a {...props}>{children}</a>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}))

describe('Hero Component', () => {
  it('renders the hero section', () => {
    render(<Hero />)
    
    expect(screen.getByText(/Hi, my name is/i)).toBeInTheDocument()
    expect(screen.getByText(/Adithya Baliga B./i)).toBeInTheDocument()
    expect(screen.getByText(/I build things for the web & mobile/i)).toBeInTheDocument()
  })

  it('renders the Get In Touch button', () => {
    render(<Hero />)
    
    const button = screen.getByRole('button', { name: /get in touch/i })
    expect(button).toBeInTheDocument()
  })

  it('renders the scroll down indicator', () => {
    render(<Hero />)
    
    expect(screen.getByText(/scroll down/i)).toBeInTheDocument()
  })
})

