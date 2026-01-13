import { render, screen } from '@testing-library/react'
import PasswordStrength from './PasswordStrength'

describe('PasswordStrength', () => {
  it('shows weak strength for short password', () => {
    render(<PasswordStrength password="a" />)
    expect(screen.getByText(/weak/i)).toBeInTheDocument()
  })

  it('shows strong strength for complex password', () => {
    render(<PasswordStrength password="Test@1234" />)
    expect(screen.getByText(/strong/i)).toBeInTheDocument()
  })
})