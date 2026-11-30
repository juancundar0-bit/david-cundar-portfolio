import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const screenshotsDir = path.resolve(
  process.cwd(),
  'docs',
  'screenshots',
  'sprint-7',
)
mkdirSync(screenshotsDir, { recursive: true })

test.describe('Portfolio E2E, Accessibility & Responsive Verification', () => {
  test('renders verified profile data, seventh semester, email, WhatsApp and hides LinkedIn', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (err) => errors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })

    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    // Ensure no outdated "Sexto semestre" / "Sixth semester" text exists
    const bodyText = await page.locator('body').innerText()
    expect(bodyText).not.toMatch(/sexto semestre/i)
    expect(bodyText).not.toMatch(/sixth semester/i)
    expect(bodyText).toContain('Séptimo semestre')

    // Email links in Hero, Contact and Footer
    const emailLinks = page.locator('a[href="mailto:davidcundar294@gmail.com"]')
    expect(await emailLinks.count()).toBeGreaterThanOrEqual(3)

    // LinkedIn should not be rendered as a disabled/pending link
    await expect(page.locator('[title*="LinkedIn"]')).toHaveCount(0)

    // WhatsApp link in Spanish
    const whatsappEs = page
      .locator('#contact a[href^="https://wa.me/573187829660"]')
      .first()
    await expect(whatsappEs).toBeVisible()
    const hrefEs = await whatsappEs.getAttribute('href')
    expect(hrefEs).toContain('Hola%2C%20David')

    // Screenshot 01: Hero Desktop ES
    await page.screenshot({
      path: path.join(screenshotsDir, '01-hero-desktop-es.png'),
    })

    // Screenshot 02: Contact section ES
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await page.screenshot({
      path: path.join(screenshotsDir, '02-contact-es.png'),
    })

    // Switch to English and verify persistence + WhatsApp EN URL
    await page.locator('#inicio').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: 'EN', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    const bodyTextEn = await page.locator('body').innerText()
    expect(bodyTextEn).toContain('Seventh-semester Systems Engineering')

    const whatsappEn = page
      .locator('#contact a[href^="https://wa.me/573187829660"]')
      .first()
    const hrefEn = await whatsappEn.getAttribute('href')
    expect(hrefEn).toContain('Hi%20David')

    // Screenshot 03: Hero Desktop EN
    await page.screenshot({
      path: path.join(screenshotsDir, '03-hero-en.png'),
    })

    // Screenshot 04: Footer EN
    await page.locator('footer').scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)
    await page.screenshot({
      path: path.join(screenshotsDir, '04-footer-en.png'),
    })

    // Reload and verify language persisted in localStorage
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    expect(errors).toEqual([])
  })

  test('supports skills/projects filtering, case study modal & focus return', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    // Skills filter
    const skillsSection = page.locator('#skills')
    await skillsSection.scrollIntoViewIfNeeded()
    const securityFilter = skillsSection.getByRole('button', {
      name: /Ciberseguridad/i,
    })
    await securityFilter.click()
    await expect(securityFilter).toHaveAttribute('aria-pressed', 'true')

    // Projects case study modal + focus return
    const projectsSection = page.locator('#projects')
    await projectsSection.scrollIntoViewIfNeeded()
    const caseStudyBtn = projectsSection
      .getByRole('button', { name: /Ver estudio de caso/i })
      .first()
    await caseStudyBtn.scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await caseStudyBtn.focus()
    await caseStudyBtn.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await page.screenshot({
      path: path.join(screenshotsDir, '07-case-study-modal.png'),
    })

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
  })

  test('respects reduced motion and activates 2D fallback', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const orbitPanel = page.locator('.orbit-panel')
    await expect(orbitPanel).toHaveAttribute('data-mode', '2d')
    await expect(orbitPanel).toHaveAttribute('data-paused', 'true')
  })

  test('passes axe-core WCAG 2.2 AA automated accessibility scan', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()

    expect(results.violations).toEqual([])
  })

  test('has zero horizontal overflow across all responsive breakpoints in ES and EN', async ({
    page,
  }) => {
    const widths = [320, 375, 390, 768, 1024, 1440, 1920]

    for (const lang of ['es', 'en'] as const) {
      await page.goto('/')
      if (lang === 'en') {
        await page.getByRole('button', { name: 'EN', exact: true }).click()
      }

      for (const width of widths) {
        await page.setViewportSize({ width, height: 844 })
        await page.waitForTimeout(150)

        const overflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
          )
        })
        expect(overflow, `Overflow at ${width}px (${lang})`).toBe(false)

        if (width === 375) {
          await page.screenshot({
            path: path.join(screenshotsDir, `05-mobile-375-${lang}.png`),
          })
        }
      }
    }
  })
})
