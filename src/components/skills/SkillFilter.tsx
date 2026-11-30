import { m, useReducedMotion } from 'motion/react'
import { skillCategories } from '../../data/skills'
import { useTranslation } from '../../i18n'
import type { SkillCategoryId } from '../../types'

interface SkillFilterProps {
  activeCategory: SkillCategoryId
  onSelectCategory: (id: SkillCategoryId) => void
}

export function SkillFilter({
  activeCategory,
  onSelectCategory,
}: SkillFilterProps) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()

  return (
    <nav
      className="skills-filter-nav"
      aria-label={t.skills.filterLabel}
    >
      <div className="skills-filter-track">
        {skillCategories.map((cat) => {
          const isActive = activeCategory === cat.id
          const label = t.skills.categories[cat.id]

          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              className={`skills-filter-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {isActive && !reduce && (
                <m.span
                  layoutId="activeFilterPill"
                  className="filter-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="filter-label">{label}</span>
              <span className="filter-count" aria-label={`${cat.count}`}>
                {cat.count}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
