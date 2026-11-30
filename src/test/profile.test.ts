import { describe, expect, it } from 'vitest'
import { navigation, profile } from '../data/profile'
import { educationData } from '../data/education'
import { experienceItems } from '../data/experience'
import { es } from '../i18n/es'
import { en } from '../i18n/en'

describe('Profile & Academic Data Integrity', () => {
  it('contains verified personal and contact information', () => {
    expect(profile.fullName).toBe('Juan David Cundar Cundar')
    expect(profile.name).toBe('David Cundar')
    expect(profile.university).toBe('Universidad de Nariño')
    expect(profile.degree).toBe('Ingeniería de Sistemas')
    expect(profile.semester).toBe('Séptimo semestre')
    expect(profile.email).toBe('davidcundar294@gmail.com')
    expect(profile.whatsapp).toBe('+573187829660')
    expect(profile.linkedin).toBeNull()
    expect(profile.github).toBe('https://github.com/juancundar0-bit')
    expect(profile.secondaryGithub).toBe('https://github.com/ccdavid2004')
  })

  it('has consistent seventh-semester references across data and i18n', () => {
    expect(educationData.currentSemester).toBe('Séptimo semestre')
    expect(experienceItems[0]?.title).toContain('Séptimo Semestre')
    expect(es.profileStrip.semester).toBe('Séptimo semestre')
    expect(en.profileStrip.semester).toBe('Seventh semester')
    expect(en.hero.roleSub).toContain('Seventh-semester Systems Engineering student'.replace('student', 'Student'))
  })

  it('defines valid navigation destinations', () => {
    expect(navigation.length).toBeGreaterThan(0)
    for (const item of navigation) {
      if (item.destination !== null) {
        expect(item.destination.startsWith('#')).toBe(true)
      }
    }
  })

  it('includes accurate language levels without inflated claims', () => {
    const spanish = profile.languages.find((l) => l.name === 'Español')
    const english = profile.languages.find((l) => l.name === 'Inglés')
    expect(spanish?.level).toBe('Nativo')
    expect(english?.level).toContain('A1-A2')
  })
})
