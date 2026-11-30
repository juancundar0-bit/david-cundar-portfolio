import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageProvider } from '../i18n'
import { Contact } from '../sections/Contact'
import { Skills } from '../sections/Skills'

// Mock IntersectionObserver for Reveal animations in jsdom
class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

describe('Contact Section & Channels', () => {
  it('renders verified email, WhatsApp link, and hides uncreated LinkedIn', () => {
    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>,
    )

    const emailLink = screen.getByRole('link', {
      name: /davidcundar294@gmail\.com/i,
    })
    expect(emailLink).toHaveAttribute('href', 'mailto:davidcundar294@gmail.com')

    const whatsappLink = screen.getByRole('link', { name: /WhatsApp/i })
    expect(whatsappLink.getAttribute('href')).toContain(
      'https://wa.me/573187829660?text=',
    )

    expect(screen.queryByText(/^LinkedIn$/i)).not.toBeInTheDocument()
  })

  it('copies email address to clipboard when copy button is clicked', async () => {
    const user = userEvent.setup()
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    })

    render(
      <LanguageProvider>
        <Contact />
      </LanguageProvider>,
    )

    const copyBtn = screen.getByRole('button', { name: /Copiar correo/i })
    await user.click(copyBtn)

    expect(writeTextMock).toHaveBeenCalledWith('davidcundar294@gmail.com')
  })
})

describe('Skills Filter Interaction', () => {
  it('filters skills by category when filter tab is clicked', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <Skills />
      </LanguageProvider>,
    )

    const securityBtn = screen.getByRole('button', { name: /Ciberseguridad/i })
    await user.click(securityBtn)

    expect(securityBtn).toHaveAttribute('aria-pressed', 'true')
  })
})
