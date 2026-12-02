import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactForm } from '../components/contact/ContactForm'
import { LanguageProvider } from '../i18n'

describe('ContactForm', () => {
  it('validates required fields and copies structured message without faking submission', async () => {
    const user = userEvent.setup()
    const writeTextMock = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: writeTextMock },
      configurable: true,
    })

    render(
      <LanguageProvider>
        <ContactForm
          config={{ endpoint: null, directEmail: 'davidcundar294@gmail.com' }}
        />
      </LanguageProvider>,
    )

    expect(
      screen.getByRole('button', { name: /Abrir en correo/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Enviar por WhatsApp/i }),
    ).toBeInTheDocument()

    const copyBtn = screen.getByRole('button', {
      name: /Copiar mensaje/i,
    })
    await user.click(copyBtn)

    // Expect validation alerts
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(3)
    expect(writeTextMock).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText(/Nombre completo/i), 'Laura Martínez')
    await user.type(
      screen.getByLabelText(/Correo electrónico/i),
      'laura@empresa.com',
    )
    await user.type(
      screen.getByRole('textbox', { name: /Mensaje/i }),
      'Hola David, nos interesa conversar sobre un proyecto web remoto con React.',
    )

    await user.click(copyBtn)

    expect(writeTextMock).toHaveBeenCalledTimes(1)
    const copiedContent = writeTextMock.mock.calls[0]?.[0] as string
    expect(copiedContent).toContain('Laura Martínez')
    expect(copiedContent).toContain('laura@empresa.com')
    expect(
      screen.getByRole('button', { name: /Mensaje copiado/i }),
    ).toBeInTheDocument()
  })
})
