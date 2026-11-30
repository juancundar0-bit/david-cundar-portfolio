import { useEffect, useRef } from 'react'
import {
  Atom,
  CheckCircle2,
  Code,
  Cpu,
  Database,
  FileCode,
  FileWarning,
  Flame,
  FolderGit2,
  GitBranch,
  GitFork,
  HardDrive,
  Layers,
  Layout,
  Palette,
  Radio,
  SearchCode,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SquareTerminal,
  Terminal,
  Wand2,
  X,
  Zap,
} from 'lucide-react'
import type { Skill } from '../../types'

const iconMap: Record<string, typeof Code> = {
  Atom,
  Code,
  Cpu,
  Database,
  FileCode,
  FileWarning,
  Flame,
  FolderGit2,
  GitBranch,
  GitFork,
  HardDrive,
  Layers,
  Layout,
  Palette,
  Radio,
  SearchCode,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  SquareTerminal,
  Terminal,
  Wand2,
  Zap,
}

const categoryLabels: Record<string, string> = {
  languages: 'Lenguaje de Programación',
  frontend: 'Desarrollo Frontend',
  mobile: 'Aplicaciones Móviles',
  backend: 'Backend & Bases de Datos',
  tools: 'Herramientas de Desarrollo',
  security: 'Ciberseguridad & Pentesting',
}

interface SkillDetailsProps {
  skill: Skill | null
  onClose: () => void
}

export function SkillDetails({ skill, onClose }: SkillDetailsProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!skill) return

    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      openerRef.current?.focus()
    }
  }, [skill, onClose])

  if (!skill) return null

  const Icon = iconMap[skill.iconName] ?? Code
  const categoryLabel = categoryLabels[skill.category] ?? skill.category

  return (
    <div
      className="skill-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
    >
      <div className="skill-modal-content" ref={modalRef}>
        <div className="skill-modal-header">
          <div className="skill-modal-brand">
            <div className="skill-modal-icon" aria-hidden="true">
              <Icon size={24} />
            </div>
            <div>
              <span className="skill-modal-category">{categoryLabel}</span>
              <h3 id="skill-modal-title" className="skill-modal-name">
                {skill.name}
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="skill-modal-close icon-button"
            aria-label="Cerrar detalles de la tecnología"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="skill-modal-body">
          {/* Propósito Técnico */}
          <div className="skill-info-block">
            <h4 className="skill-info-heading">
              <Sparkles size={14} aria-hidden="true" />
              Propósito y Rol en el Stack
            </h4>
            <p className="skill-info-text">{skill.purpose}</p>
          </div>

          {/* Aplicación Práctica */}
          <div className="skill-info-block highlight">
            <h4 className="skill-info-heading">
              <CheckCircle2 size={14} aria-hidden="true" />
              Aplicación Práctica en Proyectos
            </h4>
            <p className="skill-info-text">{skill.application}</p>
          </div>

          {/* Contexto Formativo */}
          <div className="skill-info-block">
            <h4 className="skill-info-heading">
              <Code size={14} aria-hidden="true" />
              Evidencia de Aprendizaje y Contexto
            </h4>
            <p className="skill-info-text">{skill.context}</p>
          </div>
        </div>

        <div className="skill-modal-footer">
          {skill.tag && (
            <span className="skill-modal-tag">Enfoque: {skill.tag}</span>
          )}
          <button
            type="button"
            className="skill-modal-btn-close"
            onClick={onClose}
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}
