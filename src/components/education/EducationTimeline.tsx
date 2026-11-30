import { useState } from 'react'
import {
  Binary,
  Boxes,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Network,
  Orbit,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { Reveal } from '../animations/Reveal'
import { educationData } from '../../data/education'
import type { AcademicPillar } from '../../types'

const pillarIcons: Record<string, typeof Binary> = {
  Binary,
  Boxes,
  Code2,
  Database,
  Cpu,
  Network,
  Orbit,
  ShieldAlert,
}

export function EducationTimeline() {
  const [selectedPillar, setSelectedPillar] = useState<AcademicPillar | null>(
    null,
  )

  return (
    <div className="education-container">
      {/* Tarjeta de estado universitario */}
      <Reveal className="education-hero-card" delay={0.05}>
        <div className="education-hero-content">
          <div className="education-institution-badge">
            <GraduationCap size={16} aria-hidden="true" />
            <span>{educationData.institution}</span>
          </div>
          <h3 className="education-degree-title">{educationData.program}</h3>
          <p className="education-degree-status">
            <span className="status-indicator-dot" />
            {educationData.status} · <strong>{educationData.currentSemester}</strong>
          </p>
          <p className="education-focus-desc">{educationData.focus}</p>
        </div>
      </Reveal>

      {/* Grid de Pilares Académicos */}
      <div className="pillars-section-header">
        <h3 className="pillars-title">
          <Sparkles size={16} aria-hidden="true" />
          Pilares Académicos y su Aplicación en Ingeniería de Software
        </h3>
        <p className="pillars-subtitle">
          Cómo los fundamentos teóricos y metodológicos de la universidad se traducen en
          código limpio, arquitecturas escalables y soluciones seguras.
        </p>
      </div>

      {/* Lista de Pilares Académicos */}
      <ul className="pillars-grid" aria-label="Pilares académicos formativos">
        {educationData.pillars.map((pillar, index) => {
          const Icon = pillarIcons[pillar.iconName] ?? Code2
          const isSelected = selectedPillar?.title === pillar.title

          return (
            <li key={pillar.title} className="pillar-card-wrapper">
              <Reveal delay={0.08 + index * 0.04}>
                <article
                  className={`pillar-card ${isSelected ? 'is-selected' : ''}`}
                  tabIndex={0}
                  onClick={() =>
                    setSelectedPillar(isSelected ? null : pillar)
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedPillar(isSelected ? null : pillar)
                    }
                  }}
                >
                  <div className="pillar-header">
                    <div className="pillar-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <span className="pillar-area-badge">{pillar.area}</span>
                  </div>

                  <h4 className="pillar-card-title">{pillar.title}</h4>
                  <p className="pillar-card-desc">{pillar.description}</p>

                  <div className="pillar-practical-box">
                    <span className="practical-label">Aplicación en desarrollo real:</span>
                    <p className="practical-text">{pillar.practicalApplication}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
