import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LanguageProvider, useTranslation } from '../i18n'

function LanguageHarness() {
  const { language, setLanguage, t } = useTranslation()
  return (
    <div>
      <span data-testid="current-lang">{language}</span>
      <span data-testid="hero-role">{t.hero.roleMain}</span>
      <button type="button" onClick={() => setLanguage('en')}>
        Switch EN
      </button>
      <button type="button" onClick={() => setLanguage('es')}>
        Switch ES
      </button>
    </div>
  )
}

describe('LanguageContext', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.lang = 'es'
  })

  it('defaults to Spanish and switches to English with persistence', async () => {
    const user = userEvent.setup()
    render(
      <LanguageProvider>
        <LanguageHarness />
      </LanguageProvider>,
    )

    expect(screen.getByTestId('current-lang')).toHaveTextContent('es')
    expect(screen.getByTestId('hero-role')).toHaveTextContent(
      'Desarrollador de Software',
    )

    await user.click(screen.getByRole('button', { name: 'Switch EN' }))

    expect(screen.getByTestId('current-lang')).toHaveTextContent('en')
    expect(screen.getByTestId('hero-role')).toHaveTextContent(
      'Software Developer',
    )
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem('dc-portfolio-lang')).toBe('en')
  })

  it('restores saved language from localStorage', () => {
    window.localStorage.setItem('dc-portfolio-lang', 'en')
    render(
      <LanguageProvider>
        <LanguageHarness />
      </LanguageProvider>,
    )

    expect(screen.getByTestId('current-lang')).toHaveTextContent('en')
    expect(document.documentElement.lang).toBe('en')
  })
})
