import { useState } from 'react'
import { Network } from 'lucide-react'
import { skillsData } from '../../data/skills'

interface ConstellationNode {
  readonly id: string
  readonly label: string
  readonly x: number
  readonly y: number
  readonly group: string
  readonly connectsTo: readonly string[]
}

const nodes: readonly ConstellationNode[] = [
  { id: 'javascript', label: 'JavaScript', x: 18, y: 28, group: 'Lenguajes', connectsTo: ['typescript', 'react'] },
  { id: 'typescript', label: 'TypeScript', x: 36, y: 18, group: 'Lenguajes', connectsTo: ['javascript', 'react'] },
  { id: 'react', label: 'React', x: 38, y: 48, group: 'Frontend', connectsTo: ['javascript', 'typescript', 'react-native', 'tailwind', 'vite'] },
  { id: 'tailwind', label: 'Tailwind CSS', x: 20, y: 62, group: 'Frontend', connectsTo: ['react'] },
  { id: 'vite', label: 'Vite', x: 16, y: 45, group: 'Frontend', connectsTo: ['react'] },
  { id: 'react-native', label: 'React Native', x: 56, y: 36, group: 'Móvil', connectsTo: ['react', 'expo'] },
  { id: 'expo', label: 'Expo', x: 74, y: 24, group: 'Móvil', connectsTo: ['react-native', 'supabase'] },
  { id: 'postgresql', label: 'PostgreSQL', x: 54, y: 74, group: 'Datos', connectsTo: ['supabase', 'sql'] },
  { id: 'sql', label: 'SQL', x: 36, y: 80, group: 'Datos', connectsTo: ['postgresql'] },
  { id: 'supabase', label: 'Supabase', x: 72, y: 60, group: 'Backend', connectsTo: ['postgresql', 'expo', 'react'] },
  { id: 'git', label: 'Git', x: 84, y: 44, group: 'Control', connectsTo: ['github'] },
  { id: 'github', label: 'GitHub', x: 90, y: 66, group: 'Control', connectsTo: ['git'] },
  { id: 'linux', label: 'Linux', x: 66, y: 86, group: 'Sistemas', connectsTo: ['bash'] },
  { id: 'bash', label: 'Bash', x: 84, y: 84, group: 'Sistemas', connectsTo: ['linux'] },
  { id: 'burp-suite', label: 'Burp Suite', x: 52, y: 14, group: 'Seguridad', connectsTo: ['web-vulns'] },
  { id: 'web-vulns', label: 'Análisis HTTP', x: 68, y: 10, group: 'Seguridad', connectsTo: ['burp-suite', 'nikto'] },
  { id: 'nikto', label: 'Nikto', x: 86, y: 14, group: 'Seguridad', connectsTo: ['web-vulns'] },
]

const edges: readonly [string, string][] = [
  ['javascript', 'typescript'],
  ['javascript', 'react'],
  ['typescript', 'react'],
  ['react', 'tailwind'],
  ['react', 'vite'],
  ['react', 'react-native'],
  ['react-native', 'expo'],
  ['expo', 'supabase'],
  ['react', 'supabase'],
  ['postgresql', 'supabase'],
  ['postgresql', 'sql'],
  ['git', 'github'],
  ['linux', 'bash'],
  ['burp-suite', 'web-vulns'],
  ['web-vulns', 'nikto'],
]

interface TechnologyConstellationProps {
  onSelectSkillId: (skillId: string) => void
}

export function TechnologyConstellation({
  onSelectSkillId,
}: TechnologyConstellationProps) {
  const [activeId, setActiveId] = useState<string>('react')

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0]
  const connectedSet = new Set<string>([
    activeId,
    ...(activeNode?.connectsTo ?? []),
  ])

  const activeSkill = skillsData.find((s) => s.id === activeId)

  return (
    <div className="constellation-box">
      <div className="constellation-header">
        <div className="constellation-title-wrap">
          <Network size={16} aria-hidden="true" />
          <div>
            <span className="constellation-eyebrow">
              Mapa de relaciones técnicas
            </span>
            <h3 className="constellation-title">
              Constelación del stack tecnológico
            </h3>
          </div>
        </div>
        <span className="constellation-hint">
          Selecciona un nodo para explorar sus conexiones
        </span>
      </div>

      <div className="constellation-layout">
        <div
          className="constellation-canvas"
          role="region"
          aria-label="Mapa interactivo de conexiones tecnológicas"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="constellation-lines"
            aria-hidden="true"
          >
            {edges.map(([fromId, toId]) => {
              const from = nodes.find((n) => n.id === fromId)
              const to = nodes.find((n) => n.id === toId)
              if (!from || !to) return null

              const isHighlighted =
                fromId === activeId || toId === activeId

              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={`constellation-edge ${isHighlighted ? 'is-active' : ''}`}
                />
              )
            })}
          </svg>

          {nodes.map((node) => {
            const isSelected = node.id === activeId
            const isConnected = connectedSet.has(node.id)
            return (
              <button
                key={node.id}
                type="button"
                className={`constellation-node ${isSelected ? 'is-selected' : ''} ${isConnected ? 'is-connected' : 'is-dimmed'}`}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                aria-pressed={isSelected}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
              >
                <span className="node-dot" aria-hidden="true" />
                <span className="node-label">{node.label}</span>
              </button>
            )
          })}
        </div>

        {/* Panel de detalle accesible */}
        <div className="constellation-inspector" aria-live="polite">
          {activeNode && (
            <>
              <span className="constellation-group-tag">{activeNode.group}</span>
              <h4 className="constellation-node-name">{activeNode.label}</h4>
              <p className="constellation-node-desc">
                {activeSkill?.shortDescription ??
                  'Tecnología aplicada en proyectos de formación y práctica.'}
              </p>

              <div className="constellation-links-list">
                <span className="constellation-links-label">
                  Conexiones habituales:
                </span>
                <div className="constellation-links-pills">
                  {activeNode.connectsTo.map((targetId) => {
                    const target = nodes.find((n) => n.id === targetId)
                    if (!target) return null
                    return (
                      <button
                        key={targetId}
                        type="button"
                        className="constellation-link-pill"
                        onClick={() => setActiveId(targetId)}
                      >
                        {target.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {activeSkill && (
                <button
                  type="button"
                  className="project-case-btn constellation-inspect-btn"
                  onClick={() => onSelectSkillId(activeSkill.id)}
                >
                  Consultar ficha técnica
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
