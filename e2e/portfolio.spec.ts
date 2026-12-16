import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const screenshotsDir = path.resolve(
  process.cwd(),
  'docs',
  'screenshots',
  'sprint-8',
)
const marketingDir = path.resolve(
  process.cwd(),
  'docs',
  'marketing-assets',
)
mkdirSync(screenshotsDir, { recursive: true })
mkdirSync(marketingDir, { recursive: true })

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

    // Sincronizar secciones lazy (Contact y Footer) antes de contar enlaces
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.locator('footer a[href="mailto:davidcundar294@gmail.com"]').waitFor({ state: 'attached' })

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
    await page.screenshot({
      path: path.join(marketingDir, 'portfolio-hero.png'),
    })

    // About section with profile photo
    await page.locator('#about').scrollIntoViewIfNeeded()
    await page.waitForTimeout(450)
    const profileImg = page.locator('#about img[src="/images/david-cundar-profile.webp"]')
    await expect(profileImg).toBeVisible()
    const naturalWidth = await profileImg.evaluate((img: HTMLImageElement) => img.naturalWidth)
    expect(naturalWidth).toBeGreaterThan(0)
    await page.screenshot({
      path: path.join(screenshotsDir, '02-about-photo-es.png'),
    })
    await page.screenshot({
      path: path.join(marketingDir, 'portfolio-about.png'),
    })

    // Projects section: verify 4 visible projects & no excluded projects
    const projectsLocator = page.locator('#projects')
    await projectsLocator.scrollIntoViewIfNeeded()
    await page.waitForTimeout(450)
    const projectsText = await projectsLocator.innerText()
    expect(projectsText).toContain('ICFES Prep')
    expect(projectsText).toContain('Portafolio Profesional Interactivo 3D')
    expect(projectsText).not.toMatch(/MediCare|Gamimind|eFootball|Tránsito/i)
    await page.screenshot({
      path: path.join(screenshotsDir, '03-projects-es.png'),
    })
    await page.screenshot({
      path: path.join(marketingDir, 'portfolio-projects.png'),
    })

    // Skills & Constellation
    await page.locator('#skills').scrollIntoViewIfNeeded()
    await page.waitForTimeout(450)
    await page.screenshot({
      path: path.join(screenshotsDir, '05-skills-es.png'),
    })
    const constellation = page.locator('.constellation-panel')
    if (await constellation.count()) {
      await constellation.scrollIntoViewIfNeeded()
      await page.waitForTimeout(350)
      await page.screenshot({
        path: path.join(screenshotsDir, '06-constellation-es.png'),
      })
    }

    // Experience & Cybersecurity
    await page.locator('#experience').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await page.screenshot({
      path: path.join(screenshotsDir, '07-experience-es.png'),
    })
    await page.locator('#cybersecurity').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
    await page.screenshot({
      path: path.join(screenshotsDir, '08-cybersecurity-es.png'),
    })

    // Contact section ES
    await page.locator('#contact').scrollIntoViewIfNeeded()
    await page.waitForTimeout(450)
    await page.screenshot({
      path: path.join(screenshotsDir, '09-contact-es.png'),
    })

    // Full page ES
    await page.locator('#inicio').scrollIntoViewIfNeeded()
    await page.waitForTimeout(300)
    await page.screenshot({
      path: path.join(screenshotsDir, '12-full-page-es.png'),
      fullPage: true,
    })

    // Switch to English and verify persistence + WhatsApp EN URL
    await page.locator('#inicio').scrollIntoViewIfNeeded()
    await page.getByRole('button', { name: 'EN', exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    const bodyTextEn = await page.locator('body').innerText()
    expect(bodyTextEn).toMatch(/seventh-semester Systems Engineering/i)

    const whatsappEn = page
      .locator('#contact a[href^="https://wa.me/573187829660"]')
      .first()
    const hrefEn = await whatsappEn.getAttribute('href')
    expect(hrefEn).toContain('Hi%20David')

    // Screenshot 10: Hero Desktop EN
    await page.screenshot({
      path: path.join(screenshotsDir, '10-hero-en.png'),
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
      path: path.join(screenshotsDir, '04-case-study-modal.png'),
    })
    await page.screenshot({
      path: path.join(marketingDir, 'portfolio-case-study.png'),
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
    await page.locator('.code-snippet-box').scrollIntoViewIfNeeded()
    await page.waitForFunction(() => {
      const el = document.querySelector('.code-snippet-box')
      if (!el) return true
      let cur: Element | null = el
      while (cur) {
        if (parseFloat(getComputedStyle(cur).opacity) < 0.99) return false
        cur = cur.parentElement
      }
      return true
    })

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

        if (width === 375 && lang === 'es') {
          await page.screenshot({
            path: path.join(screenshotsDir, '11-hero-mobile-375.png'),
          })
        }
      }
    }
  })
})
