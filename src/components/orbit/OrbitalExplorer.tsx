import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Orbit,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useInViewport } from '../../hooks/useInViewport'
import { usePageVisibility } from '../../hooks/usePageVisibility'
import { useWebGLSupport } from '../../hooks/useWebGLSupport'
import { ThreeErrorBoundary } from '../three/ThreeErrorBoundary'
import { drawOrbit, type OrbitView } from './drawOrbit'

const LazyOrbitalScene = lazy(() => import('../three/OrbitalScene'))

const views: { id: OrbitView; title: string }[] = [
  { id: 'mesh', title: 'Malla de partículas' },
  { id: 'meridians', title: 'Red de meridianos' },
  { id: 'stars', title: 'Campo estelar' },
]

function SceneFallback2D({
  view,
  isVisible,
}: {
  view: OrbitView
  isVisible: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    if (!element || !isVisible) return
    const draw = () => drawOrbit(element, view, element.clientWidth)
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    return () => observer.disconnect()
  }, [view, isVisible])

  return <canvas ref={canvas} width={620} height={486} />
}

export function OrbitalExplorer() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [resetVersion, setResetVersion] = useState(0)
  const [threeReadyToMount, setThreeReadyToMount] = useState(false)
  const [contextLost, setContextLost] = useState(false)

  const reduce = useReducedMotion()
  const figureRef = useRef<HTMLElement>(null)
  const isVisible = useInViewport(figureRef, 0.08)
  const pageVisible = usePageVisibility()
  const webglSupported = useWebGLSupport()

  const view = views[index] ?? views[0]!
  const shouldUse3D =
    threeReadyToMount && webglSupported && !reduce && !contextLost
  const effectivePaused = paused || Boolean(reduce) || !isVisible || !pageVisible

  // Carga bajo demanda de Three.js: mostramos Canvas 2D ligero inicialmente
  // para obtener carga instantánea y permitir activar la experiencia 3D con un clic.
  const canUse3D = webglSupported && !reduce && !contextLost

  const fallbackElement = <SceneFallback2D view={view.id} isVisible={isVisible} />

  return (
    <figure
      ref={figureRef}
      className="orbit-panel"
      data-paused={effectivePaused}
      data-mode={shouldUse3D ? '3d' : '2d'}
      aria-label="Explorador de órbita digital"
    >
      <i className="corner tl" aria-hidden="true" />
      <i className="corner tr" aria-hidden="true" />
      <i className="corner bl" aria-hidden="true" />
      <i className="corner br" aria-hidden="true" />
      <div className="orbit-heading">
        <span>
          <Orbit size={15} aria-hidden="true" />
          Órbita digital
          <em className="orbit-mode-badge">
            {shouldUse3D ? '3D' : '2D'}
          </em>
        </span>
        {!reduce && (
          <div className="orbit-heading-actions">
            {canUse3D && (
              <button
                className="pause icon-button"
                type="button"
                aria-pressed={threeReadyToMount}
                aria-label={
                  threeReadyToMount
                    ? 'Volver a vista 2D ligera'
                    : 'Activar experiencia 3D interactiva'
                }
                title={threeReadyToMount ? 'Vista 2D' : 'Activar 3D'}
                onClick={() => setThreeReadyToMount((v) => !v)}
              >
                <Box size={13} />
              </button>
            )}
            {shouldUse3D && (
              <button
                className="pause icon-button"
                type="button"
                aria-label="Restablecer orientación orbital"
                title="Restablecer orientación"
                onClick={() => setResetVersion((v) => v + 1)}
              >
                <RotateCcw size={13} />
              </button>
            )}
            <button
              className="pause icon-button"
              type="button"
              aria-label={
                paused ? 'Reanudar animación orbital' : 'Pausar animación orbital'
              }
              title={paused ? 'Reanudar animación' : 'Pausar animación'}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={13} /> : <Pause size={13} />}
            </button>
          </div>
        )}
      </div>
      <div className="orbit-space" aria-hidden="true">
        {shouldUse3D ? (
          <ThreeErrorBoundary
            fallback={fallbackElement}
            onError={() => setContextLost(true)}
          >
            <Suspense fallback={fallbackElement}>
              <LazyOrbitalScene
                view={view.id}
                paused={effectivePaused}
                resetVersion={resetVersion}
                onContextLost={() => setContextLost(true)}
              />
            </Suspense>
          </ThreeErrorBoundary>
        ) : (
          fallbackElement
        )}
        <div className="starlight" />
      </div>
      <figcaption>
        <div
          className="orbital-caption"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="view-index">
            {String(index + 1).padStart(2, '0')} <em>/ 03</em>
          </span>
          <span>{view.title}</span>
        </div>
        <div className="orbit-controls">
          <button
            type="button"
            className="icon-button"
            aria-label="Vista orbital anterior"
            onClick={() => setIndex((index + 2) % views.length)}
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Vista orbital siguiente"
            onClick={() => setIndex((index + 1) % views.length)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
