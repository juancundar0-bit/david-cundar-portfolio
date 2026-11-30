import { useRef, useState } from 'react'
import {
  CheckCircle2,
  GlobeLock,
  LockKeyhole,
  ShieldAlert,
  Terminal,
} from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { securityDomains, securityTools } from '../../data/cybersecurity'
import type { SecurityDomainId } from '../../types'

function DomainIcon({ iconName }: { iconName: string }) {
  switch (iconName) {
    case 'GlobeLock':
      return <GlobeLock size={18} />
    case 'ShieldAlert':
      return <ShieldAlert size={18} />
    case 'LockKeyhole':
      return <LockKeyhole size={18} />
    default:
      return <Terminal size={18} />
  }
}

interface SecurityDomainCardProps {
  onSelectSkill?: ((skillId: string) => void) | undefined
}

export function SecurityDomainCard({ onSelectSkill }: SecurityDomainCardProps) {
  const [activeDomainId, setActiveDomainId] =
    useState<SecurityDomainId>('web-security')
  const [selectedToolId, setSelectedToolId] = useState<string>(
    securityTools[0]?.id ?? 'tool-burp',
  )
  const reduce = useReducedMotion()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeDomain =
    securityDomains.find((d) => d.id === activeDomainId) ?? securityDomains[0]
  const activeTool =
    securityTools.find((t) => t.id === selectedToolId) ?? securityTools[0]

  function handleTabKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % securityDomains.length
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex =
        (index - 1 + securityDomains.length) % securityDomains.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = securityDomains.length - 1
    }

    if (nextIndex !== null) {
      e.preventDefault()
      const target = securityDomains[nextIndex]
      if (target) {
        setActiveDomainId(target.id)
        tabRefs.current[nextIndex]?.focus()
      }
    }
  }

  if (!activeDomain) return null

  return (
    <div className="sec-domains-layout">
      {/* Selector de los 4 bloques */}
      <div
        className="sec-domain-tabs"
        role="tablist"
        aria-label="Áreas de ciberseguridad"
      >
        {securityDomains.map((domain, index) => {
          const isSelected = domain.id === activeDomainId
          return (
            <button
              key={domain.id}
              ref={(el) => {
                tabRefs.current[index] = el
              }}
              type="button"
              role="tab"
              id={`sec-tab-${domain.id}`}
              aria-selected={isSelected}
              aria-controls={`sec-panel-${domain.id}`}
              className={`sec-domain-tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => setActiveDomainId(domain.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
            >
              <span className="sec-tab-icon" aria-hidden="true">
                <DomainIcon iconName={domain.iconName} />
              </span>
              <span className="sec-tab-copy">
                <strong>{domain.title}</strong>
                <span>{domain.subtitle}</span>
              </span>
            </button>
          )
        })}
      </div>

      {/* Panel de detalle del bloque activo */}
      <div
        role="tabpanel"
        id={`sec-panel-${activeDomain.id}`}
        aria-labelledby={`sec-tab-${activeDomain.id}`}
        className="sec-domain-panel"
      >
        <AnimatePresence mode="wait">
          <m.div
            key={activeDomain.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: 'easeOut' }}
            className="sec-domain-panel-inner"
          >
            <div className="sec-panel-top">
              <span className="sec-panel-badge">{activeDomain.badge}</span>
              <h3 className="sec-panel-title">{activeDomain.title}</h3>
              <p className="sec-panel-desc">{activeDomain.description}</p>
            </div>

            <ul className="sec-panel-points">
              {activeDomain.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Inspector interactivo de herramientas cuando se selecciona "Herramientas utilizadas" */}
            {activeDomain.id === 'tools' && activeTool && (
              <div className="sec-tools-inspector">
                <span className="sec-tools-label">
                  Consulta por herramienta:
                </span>
                <div className="sec-tools-pills" role="group" aria-label="Herramientas de seguridad">
                  {securityTools.map((tool) => {
                    const active = tool.id === selectedToolId
                    return (
                      <button
                        key={tool.id}
                        type="button"
                        aria-pressed={active}
                        className={`sec-tool-pill ${active ? 'is-active' : ''}`}
                        onClick={() => setSelectedToolId(tool.id)}
                      >
                        {tool.name}
                      </button>
                    )
                  })}
                </div>

                <div className="sec-tool-detail-box">
                  <div className="sec-tool-detail-head">
                    <strong>{activeTool.name}</strong>
                    <span>{activeTool.category}</span>
                  </div>
                  <p>{activeTool.purpose}</p>
                  <p className="sec-tool-context">{activeTool.context}</p>
                  {activeTool.skillId && onSelectSkill && (
                    <button
                      type="button"
                      className="case-skill-jump"
                      onClick={() => onSelectSkill(activeTool.skillId!)}
                    >
                      Ver en matriz de habilidades
                    </button>
                  )}
                </div>
              </div>
            )}

            {activeDomain.id !== 'tools' && onSelectSkill && (
              <div className="sec-related-skills">
                <span className="sec-related-label">Habilidades relacionadas:</span>
                <div className="sec-related-buttons">
                  {activeDomain.relatedSkillIds.map((skillId) => (
                    <button
                      key={skillId}
                      type="button"
                      className="case-skill-jump"
                      onClick={() => onSelectSkill(skillId)}
                    >
                      {skillId}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
