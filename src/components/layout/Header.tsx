import { useEffect, useRef, useState } from 'react'
import { Globe, Menu, X } from 'lucide-react'
import { m, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { navigation, profile } from '../../data/profile'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useTranslation } from '../../i18n'

const observedSections = [
  'inicio',
  'about',
  'projects',
  'skills',
  'education',
  'experience',
  'cybersecurity',
  'contact',
] as const

type NavKey =
  | 'inicio'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'cybersecurity'
  | 'contact'

function resolveNavKey(destination: string | null): NavKey {
  const id = destination?.replace('#', '') ?? ''
  if (
    id === 'inicio' ||
    id === 'about' ||
    id === 'skills' ||
    id === 'projects' ||
    id === 'experience' ||
    id === 'cybersecurity' ||
    id === 'contact'
  ) {
    return id
  }
  return 'inicio'
}

export function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(12)
  const activeSection = useActiveSection(observedSections)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { language, setLanguage, t } = useTranslation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  // Cerrar menú móvil al redimensionar a escritorio
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1100px)')
    const onResize = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener('change', onResize)
    return () => desktop.removeEventListener('change', onResize)
  }, [])

  // Cerrar menú móvil con Escape y click fuera
  useEffect(() => {
    if (!open) return

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }

    function closeOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  // Bloquear scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      ref={header}
      className={'header' + (scrolled || open ? ' solid' : '')}
    >
      {!reduce && (
        <m.div
          className="reading-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}
      <div className="shell header-content">
        <a
          className="brand inline-flex items-center"
          href="#inicio"
          onClick={() => setOpen(false)}
        >
          <img src="/dc.svg" width="40" height="40" alt="" />
          <span>{profile.name}</span>
        </a>

        <nav
          id="navigation"
          className={'navigation' + (open ? ' is-open' : '')}
          aria-label={t.header.navLabel}
        >
          <ul>
            {navigation.map((item) => {
              const targetId = item.destination?.replace('#', '') ?? null
              // 'skills' cubre también #education que sigue inmediatamente en el flujo
              const isActive =
                targetId === activeSection ||
                (targetId === 'skills' && activeSection === 'education')
              const localizedLabel =
                t.header.navItems[resolveNavKey(item.destination)]

              return (
                <li key={item.label}>
                  {item.destination ? (
                    <a
                      href={item.destination}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {localizedLabel}
                      {isActive && !reduce && (
                        <m.span
                          layoutId="navActiveUnderline"
                          className="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  ) : (
                    <span
                      role="link"
                      aria-disabled="true"
                      title={`${localizedLabel} — ${t.header.comingSoon}`}
                    >
                      {localizedLabel}
                      <small>{t.header.comingSoon}</small>
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <div
            className="lang-switcher"
            role="group"
            aria-label={t.header.languageGroupLabel}
          >
            <Globe size={14} aria-hidden="true" className="lang-globe" />
            <button
              type="button"
              className={'lang-btn' + (language === 'es' ? ' is-active' : '')}
              aria-pressed={language === 'es'}
              onClick={() => setLanguage('es')}
            >
              ES
            </button>
            <span className="lang-sep" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              className={'lang-btn' + (language === 'en' ? ' is-active' : '')}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>

          <div className="availability">
            <i aria-hidden="true" />
            {t.header.availability}
          </div>

          <button
            ref={toggle}
            type="button"
            className="menu-button icon-button"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            aria-controls="navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
