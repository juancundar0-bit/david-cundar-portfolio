import { useRef } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { projectCategories } from '../../data/projects'
import { useTranslation } from '../../i18n'
import type { ProjectCategoryId } from '../../types'

interface ProjectFilterProps {
  activeCategory: ProjectCategoryId
  onSelectCategory: (id: ProjectCategoryId) => void
}

export function ProjectFilter({
  activeCategory,
  onSelectCategory,
}: ProjectFilterProps) {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null

    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % projectCategories.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex =
        (index - 1 + projectCategories.length) % projectCategories.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = projectCategories.length - 1
    }

    if (nextIndex !== null) {
      e.preventDefault()
      const target = projectCategories[nextIndex]
      if (target) {
        onSelectCategory(target.id)
        buttonRefs.current[nextIndex]?.focus()
      }
    }
  }

  return (
    <nav
      className="skills-filter-nav projects-filter-nav"
      aria-label={t.projects.filterLabel}
    >
      <div className="skills-filter-track">
        {projectCategories.map((cat, index) => {
          const isActive = activeCategory === cat.id
          const label = t.projects.categories[cat.id]

          return (
            <button
              key={cat.id}
              ref={(el) => {
                buttonRefs.current[index] = el
              }}
              type="button"
              aria-pressed={isActive}
              className={`skills-filter-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {isActive && !reduce && (
                <m.span
                  layoutId="activeProjectFilterPill"
                  className="filter-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="filter-label">{label}</span>
              <span
                className="filter-count"
                aria-label={`${cat.count}`}
              >
                {cat.count}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
