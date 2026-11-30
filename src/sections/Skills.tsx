import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/animations/Reveal'
import { SkillCard } from '../components/skills/SkillCard'
import { SkillDetails } from '../components/skills/SkillDetails'
import { SkillFilter } from '../components/skills/SkillFilter'
import { TechnologyConstellation } from '../components/skills/TechnologyConstellation'
import { skillsData } from '../data/skills'
import type { Skill, SkillCategoryId } from '../types'

interface SkillsProps {
  selectedSkillId?: string | null
  onClearExternalSkill?: () => void
}

export function Skills({
  selectedSkillId = null,
  onClearExternalSkill,
}: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all')
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null)
  const reduce = useReducedMotion()

  const activeModalSkill =
    selectedSkill ??
    (selectedSkillId
      ? (skillsData.find((s) => s.id === selectedSkillId) ?? null)
      : null)

  const filteredSkills =
    activeCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory)

  return (
    <section
      id="skills"
      className="section-container shell"
      aria-labelledby="skills-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            03 // COMPETENCIAS TÉCNICAS
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="skills-title" className="section-main-title">
            Habilidades & <span>tecnologías</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">
            Tecnologías y herramientas aplicadas en proyectos de desarrollo web,
            aplicaciones móviles, bases de datos y laboratorios de ciberseguridad.
          </p>
        </Reveal>
      </div>

      {/* Navegación y Filtros de Categorías */}
      <Reveal delay={0.14}>
        <SkillFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </Reveal>

      {/* Grid Interactivo de Habilidades */}
      <div
        className="skills-grid"
        role="region"
        aria-live="polite"
        aria-label="Listado de tecnologías filtradas"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <m.div
              key={skill.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: 'easeOut' }}
              className="skill-card-container"
            >
              <SkillCard
                skill={skill}
                isSelected={selectedSkill?.id === skill.id}
                onSelect={(s) => setSelectedSkill(s)}
              />
            </m.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Constelación interactiva de relaciones tecnológicas */}
      <Reveal delay={0.18}>
        <TechnologyConstellation
          onSelectSkillId={(id) => {
            const found = skillsData.find((s) => s.id === id)
            if (found) setSelectedSkill(found)
          }}
        />
      </Reveal>

      {/* Modal / Drawer de Detalles de la Tecnología */}
      <SkillDetails
        skill={activeModalSkill}
        onClose={() => {
          setSelectedSkill(null)
          onClearExternalSkill?.()
        }}
      />
    </section>
  )
}
