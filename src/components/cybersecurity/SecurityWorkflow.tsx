import { useRef, useState } from 'react'
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  ScanSearch,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'motion/react'
import { auditWorkflowStages } from '../../data/cybersecurity'

function StageIcon({ iconName }: { iconName: string }) {
  switch (iconName) {
    case 'FileCheck2':
      return <FileCheck2 size={17} />
    case 'Search':
      return <Search size={17} />
    case 'ScanSearch':
      return <ScanSearch size={17} />
    case 'ShieldCheck':
      return <ShieldCheck size={17} />
    case 'ClipboardList':
      return <ClipboardList size={17} />
    case 'Wrench':
      return <Wrench size={17} />
    default:
      return <CheckCircle2 size={17} />
  }
}

export function SecurityWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduce = useReducedMotion()
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeStage = auditWorkflowStages[activeIndex] ?? auditWorkflowStages[0]

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (index + 1) % auditWorkflowStages.length
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next =
        (index - 1 + auditWorkflowStages.length) % auditWorkflowStages.length
    } else if (e.key === 'Home') {
      next = 0
    } else if (e.key === 'End') {
      next = auditWorkflowStages.length - 1
    }

    if (next !== null) {
      e.preventDefault()
      setActiveIndex(next)
      stepRefs.current[next]?.focus()
    }
  }

  if (!activeStage) return null

  return (
    <div className="sec-workflow-box">
      <div className="sec-workflow-header">
        <div>
          <span className="sec-workflow-tag">
            Metodología conceptual educativa · 7 etapas
          </span>
          <h3 className="sec-workflow-title">
            Flujo de evaluación de seguridad en laboratorio
          </h3>
        </div>
        <span className="sec-workflow-counter">
          Etapa {activeStage.stepNumber} / 0{auditWorkflowStages.length}
        </span>
      </div>

      {/* Pasos interactivos */}
      <div
        className="sec-workflow-steps"
        role="tablist"
        aria-label="Etapas de metodología educativa de evaluación"
      >
        {auditWorkflowStages.map((stage, index) => {
          const isActive = index === activeIndex
          return (
            <button
              key={stage.id}
              ref={(el) => {
                stepRefs.current[index] = el
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`workflow-panel-${stage.id}`}
              id={`workflow-tab-${stage.id}`}
              className={`sec-workflow-step ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="step-num">{stage.stepNumber}</span>
              <span className="step-icon" aria-hidden="true">
                <StageIcon iconName={stage.iconName} />
              </span>
              <span className="step-label">{stage.shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Detalle animado de la etapa seleccionada */}
      <div
        role="tabpanel"
        id={`workflow-panel-${activeStage.id}`}
        aria-labelledby={`workflow-tab-${activeStage.id}`}
        className="sec-workflow-detail"
      >
        <AnimatePresence mode="wait">
          <m.div
            key={activeStage.id}
            initial={reduce ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: 'easeOut' }}
            className="sec-workflow-detail-inner"
          >
            <div className="sec-workflow-detail-head">
              <span className="sec-workflow-detail-icon" aria-hidden="true">
                <StageIcon iconName={activeStage.iconName} />
              </span>
              <div>
                <h4>
                  {activeStage.stepNumber}. {activeStage.title}
                </h4>
                <p>{activeStage.description}</p>
              </div>
            </div>

            <div className="sec-workflow-deliverables">
              {activeStage.deliverables.map((item) => (
                <span key={item} className="sec-deliverable-pill">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
