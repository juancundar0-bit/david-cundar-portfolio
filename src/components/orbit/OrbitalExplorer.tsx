import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Orbit, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { drawOrbit, type OrbitView } from './drawOrbit'

const views: { id: OrbitView; title: string }[] = [
  { id: 'mesh', title: 'Malla de partículas' },
  { id: 'meridians', title: 'Red de meridianos' },
  { id: 'stars', title: 'Campo estelar' },
]

export function OrbitalExplorer() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const reduce = useReducedMotion()
  const figureRef = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const view = views[index] ?? views[0]!

  // Observador de visibilidad en el viewport
  useEffect(() => {
    const fig = figureRef.current
    if (!fig) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    observer.observe(fig)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = canvas.current
    if (!element || !isVisible) return
    const draw = () => drawOrbit(element, view.id, element.clientWidth)
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(element)
    return () => observer.disconnect()
  }, [view.id, isVisible])

  return (
    <figure
      ref={figureRef}
      className="orbit-panel"
      data-paused={paused || Boolean(reduce) || !isVisible}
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
        </span>
        {!reduce && (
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
        )}
      </div>
      <div className="orbit-space" aria-hidden="true">
        <canvas ref={canvas} width={620} height={486} />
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
