import {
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
  Info,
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

interface SkillCardProps {
  skill: Skill
  isSelected: boolean
  onSelect: (skill: Skill) => void
}

export function SkillCard({ skill, isSelected, onSelect }: SkillCardProps) {
  const Icon = iconMap[skill.iconName] ?? Code

  return (
    <div
      className={`skill-card ${isSelected ? 'is-selected' : ''}`}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      onClick={() => onSelect(skill)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(skill)
        }
      }}
    >
      <div className="skill-card-top">
        <div className="skill-icon-wrap" aria-hidden="true">
          <Icon size={22} />
        </div>
        {skill.tag && <span className="skill-tag">{skill.tag}</span>}
      </div>

      <h3 className="skill-name">{skill.name}</h3>
      <p className="skill-short-desc">{skill.shortDescription}</p>

      <div className="skill-card-footer">
        <span className="skill-action-hint">
          <Info size={13} aria-hidden="true" />
          Ver detalles y aplicación
        </span>
      </div>
    </div>
  )
}
