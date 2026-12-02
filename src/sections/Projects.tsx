import { lazy, Suspense, useState } from 'react'
import { ArrowUpRight, FolderGit2, GitBranch, SearchX } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/animations/Reveal'
import { TiltCard } from '../components/animations/TiltCard'
import { FeaturedProject } from '../components/projects/FeaturedProject'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectFilter } from '../components/projects/ProjectFilter'
import { profile } from '../data/profile'
import { visibleProjectsData } from '../data/projects'
import { useTranslation } from '../i18n'
import type { Project, ProjectCategoryId } from '../types'

const LazyProjectDetails = lazy(() =>
  import('../components/projects/ProjectDetails').then((mod) => ({
    default: mod.ProjectDetails,
  })),
)

interface ProjectsProps {
  onNavigateToSkill?: (skillId: string) => void
  externalProjectId?: string | null
  onClearExternalProject?: () => void
}

export function Projects({
  onNavigateToSkill,
  externalProjectId = null,
  onClearExternalProject,
}: ProjectsProps) {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const reduce = useReducedMotion()

  const activeModalProject =
    selectedProject ??
    (externalProjectId
      ? (visibleProjectsData.find((p) => p.id === externalProjectId) ?? null)
      : null)

  const filteredProjects =
    activeCategory === 'all'
      ? visibleProjectsData
      : visibleProjectsData.filter((project) =>
          project.categories.includes(activeCategory),
        )

  const featuredProject =
    filteredProjects.find((project) => project.featured) ?? null

  const secondaryProjects = featuredProject
    ? filteredProjects.filter((project) => project.id !== featuredProject.id)
    : filteredProjects

  return (
    <section
      id="projects"
      className="section-container shell"
      aria-labelledby="projects-title"
    >
      <div className="section-header">
        <Reveal>
          <div className="section-eyebrow">
            <i aria-hidden="true" />
            {t.projects.eyebrow}
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 id="projects-title" className="section-main-title">
            {t.projects.titleStart}
            <span>{t.projects.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="section-lead">{t.projects.lead}</p>
        </Reveal>
      </div>

      {/* Filtros por categoría */}
      <Reveal delay={0.14}>
        <ProjectFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
      </Reveal>

      <div
        className="projects-showcase"
        role="region"
        aria-live="polite"
        aria-label="Catálogo de proyectos filtrado"
      >
        {filteredProjects.length === 0 ? (
          <div className="projects-empty-state">
            <SearchX size={28} aria-hidden="true" />
            <h3>No hay proyectos en esta categoría</h3>
            <p>
              Selecciona otra categoría o vuelve a ver todos los proyectos
              disponibles.
            </p>
            <button
              type="button"
              className="resource-action secondary"
              onClick={() => setActiveCategory('all')}
            >
              Ver todos los proyectos
            </button>
          </div>
        ) : (
          <>
            {featuredProject && (
              <TiltCard maxTilt={2.5}>
                <FeaturedProject
                  project={featuredProject}
                  onOpenCaseStudy={setSelectedProject}
                />
              </TiltCard>
            )}

            {secondaryProjects.length > 0 && (
              <div className="projects-grid">
                <AnimatePresence mode="popLayout">
                  {secondaryProjects.map((project) => (
                    <m.div
                      key={project.id}
                      layout={!reduce}
                      initial={
                        reduce ? false : { opacity: 0, scale: 0.96, y: 10 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{
                        opacity: 0,
                        scale: reduce ? 1 : 0.94,
                      }}
                      transition={{
                        duration: reduce ? 0 : 0.28,
                        ease: 'easeOut',
                      }}
                      className={`project-card-slot ${project.secondaryFeatured ? 'is-secondary-featured' : ''}`}
                    >
                      <TiltCard className="project-tilt-fill" maxTilt={3.5}>
                        <ProjectCard
                          project={project}
                          onOpenCaseStudy={setSelectedProject}
                        />
                      </TiltCard>
                    </m.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </>
        )}
      </div>

      {/* Banda informativa de cuentas GitHub reales */}
      <Reveal delay={0.18}>
        <div className="github-accounts-bar">
          <div className="github-accounts-copy">
            <FolderGit2 size={18} aria-hidden="true" />
            <div>
              <strong>Repositorios en GitHub</strong>
              <p>
                Código personal y proyectos académicos distribuidos entre mi
                cuenta principal y mi cuenta universitaria.
              </p>
            </div>
          </div>

          <div className="github-accounts-links">
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-account-pill"
              >
                <GitBranch size={14} aria-hidden="true" />
                <span>Personal: juancundar0-bit</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {profile.secondaryGithub && (
              <a
                href={profile.secondaryGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="github-account-pill is-academic"
              >
                <GitBranch size={14} aria-hidden="true" />
                <span>Académica: ccdavid2004</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </Reveal>

      {/* Modal accesible de estudio de caso (carga diferida bajo demanda) */}
      {activeModalProject && (
        <Suspense fallback={null}>
          <LazyProjectDetails
            project={activeModalProject}
            onClose={() => {
              setSelectedProject(null)
              onClearExternalProject?.()
            }}
            onSelectSkill={onNavigateToSkill}
          />
        </Suspense>
      )}
    </section>
  )
}
