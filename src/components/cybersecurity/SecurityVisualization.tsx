import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Shield } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

interface ProtectionLayer {
  readonly id: string
  readonly label: string
  readonly code: string
  readonly sampleHeader: string
  readonly summary: string
}

const layers: readonly ProtectionLayer[] = [
  {
    id: 'http-perimeter',
    label: 'Cabeceras HTTP',
    code: 'L1 · TRANSPORTE',
    sampleHeader: 'Content-Security-Policy: default-src \'self\' (ejemplo conceptual)',
    summary:
      'Políticas de respuesta que restringen orígenes de scripts, evitan incrustación indebida y refuerzan el uso de HTTPS.',
  },
  {
    id: 'auth-access',
    label: 'Autenticación y Acceso',
    code: 'L2 · IDENTIDAD',
    sampleHeader: 'Authorization: Bearer <token-simulado> · Role: standard',
    summary:
      'Verificación de identidad y control de permisos por rol para evitar accesos horizontales o verticales no autorizados.',
  },
  {
    id: 'input-validation',
    label: 'Validación e Integridad',
    code: 'L3 · APLICACIÓN',
    sampleHeader: 'Schema.parse(payload) -> Sanitización y tipado estricto',
    summary:
      'Validación de entradas en cliente y servidor junto con manejo seguro de variables de entorno fuera del código público.',
  },
]

export function SecurityVisualization() {
  const [activeLayerIndex, setActiveLayerIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  const activeLayer = layers[activeLayerIndex] ?? layers[0]

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId = 0
    let isVisible = true
    let phase = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const renderFrame = () => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (width === 0 || height === 0) return

      ctx.clearRect(0, 0, width, height)
      const cx = width / 2
      const cy = height / 2
      const maxR = Math.min(width, height) * 0.42

      // 3 anillos concéntricos de defensa
      const ringRadii = [maxR * 0.46, maxR * 0.72, maxR * 0.98]
      ringRadii.forEach((r, idx) => {
        const isSelected = idx === activeLayerIndex
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.strokeStyle = isSelected
          ? 'rgba(56, 189, 248, 0.75)'
          : 'rgba(148, 163, 184, 0.22)'
        ctx.lineWidth = isSelected ? 2 : 1
        ctx.setLineDash(isSelected ? [] : [4, 6])
        ctx.stroke()
        ctx.setLineDash([])

        // Nodo orbital y conexión digital al núcleo en cada anillo
        const angle = phase * (0.4 + idx * 0.15) + idx * 2.1
        const nx = cx + Math.cos(angle) * r
        const ny = cy + Math.sin(angle) * r

        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(nx, ny)
        ctx.strokeStyle = isSelected
          ? 'rgba(56, 189, 248, 0.35)'
          : 'rgba(139, 92, 246, 0.16)'
        ctx.lineWidth = isSelected ? 1.4 : 0.8
        ctx.stroke()

        ctx.beginPath()
        ctx.arc(nx, ny, isSelected ? 4.5 : 3, 0, Math.PI * 2)
        ctx.fillStyle = isSelected ? '#38bdf8' : '#8b5cf6'
        ctx.fill()
      })

      // Núcleo protegido
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR * 0.34)
      grad.addColorStop(0, 'rgba(59, 130, 246, 0.35)')
      grad.addColorStop(1, 'rgba(139, 92, 246, 0.04)')
      ctx.beginPath()
      ctx.arc(cx, cy, maxR * 0.34, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      renderFrame()
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.1 },
    )
    io.observe(container)

    const tick = () => {
      if (isVisible && !document.hidden && !paused && !reduce) {
        phase += 0.015
        renderFrame()
      }
      frameId = requestAnimationFrame(tick)
    }

    renderFrame()
    if (!reduce && !paused) {
      frameId = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      if (!document.hidden) renderFrame()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frameId)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [activeLayerIndex, paused, reduce])

  if (!activeLayer) return null

  return (
    <div className="sec-visual-card" ref={containerRef}>
      <div className="sec-visual-header">
        <div className="sec-visual-title-group">
          <Shield size={16} aria-hidden="true" />
          <span>Modelo conceptual de capas defensivas</span>
        </div>

        <button
          type="button"
          className="sec-pause-btn"
          aria-pressed={paused}
          aria-label={paused ? 'Reanudar animación defensiva' : 'Pausar animación defensiva'}
          onClick={() => setPaused((prev) => !prev)}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
          <span>{paused ? 'Reanudar' : 'Pausar'}</span>
        </button>
      </div>

      <div className="sec-visual-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="sec-visual-canvas"
          aria-label="Diagrama animado de tres capas conceptuales de protección"
        />
        <div className="sec-visual-center-tag" aria-hidden="true">
          <span>APP</span>
        </div>
      </div>

      <div className="sec-visual-layers" role="group" aria-label="Seleccionar capa de protección">
        {layers.map((layer, index) => {
          const active = index === activeLayerIndex
          return (
            <button
              key={layer.id}
              type="button"
              aria-pressed={active}
              className={`sec-layer-btn ${active ? 'is-active' : ''}`}
              onClick={() => setActiveLayerIndex(index)}
            >
              {layer.label}
            </button>
          )
        })}
      </div>

      <div className="sec-visual-readout">
        <span className="sec-readout-code">{activeLayer.code} · DEMOSTRACIÓN CONCEPTUAL</span>
        <code className="sec-readout-sample">{activeLayer.sampleHeader}</code>
        <p className="sec-readout-summary">{activeLayer.summary}</p>
      </div>
    </div>
  )
}
