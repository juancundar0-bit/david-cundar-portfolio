import { useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { experienceCategories, experienceItems } from '../../data/experience'
import type { ExperienceCategoryId } from '../../types'
import { ExperienceCard } from './ExperienceCard'

interface ExperienceTimelineProps {
  onInspectProject?: ((projectId: string) => void) | undefined
}

export function ExperienceTimeline({
  onInspectProject,
}: ExperienceTimelineProps) {
  const [activeCategory, setActiveCategory] =
    useState<ExperienceCategoryId>('all')
  const reduce = useReducedMotion()
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const filteredItems =
    activeCategory === 'all'
      ? experienceItems
      : experienceItems.filter((item) => item.category === activeCategory)

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % experienceCategories.length
    } else if (e.key === 'ArrowLeft') {
      nextIndex =
        (index - 1 + experienceCategories.length) % experienceCategories.length
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = experienceCategories.length - 1
    }

    if (nextIndex !== null) {
      e.preventDefault()
      const target = experienceCategories[nextIndex]
      if (target) {
        setActiveCategory(target.id)
        buttonRefs.current[nextIndex]?.focus()
      }
    }
  }

  return (
    <div className="exp-timeline-wrapper">
      <nav
        className="skills-filter-nav exp-filter-nav"
        aria-label="Filtrar trayectoria por tipo"
      >
        <div className="skills-filter-track">
          {experienceCategories.map((cat, index) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  buttonRefs.current[index] = el
                }}
                type="button"
                aria-pressed={isActive}
                className={`skills-filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              >
                {isActive && !reduce && (
                  <m.span
                    layoutId="activeExpFilterPill"
                    className="filter-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    aria-hidden="true"
                  />
                )}
                <span className="filter-label">{cat.label}</span>
                <span className="filter-count">{cat.count}</span>
              </button>
            )
          })}
        </div>
      </nav>

      <div
        className="exp-timeline-list"
        role="region"
        aria-live="polite"
        aria-label="Línea de tiempo de trayectoria"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <m.div
              key={item.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: 'easeOut' }}
            >
              <ExperienceCard
                item={item}
                index={idx}
                onInspectProject={onInspectProject}
              />
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
