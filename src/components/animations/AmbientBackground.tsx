import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  hue: number
}

/**
 * Fondo ambiental con partículas flotantes que se conectan con líneas.
 * Se desactiva con `prefers-reduced-motion`.
 * Optimizado para rendimiento: se pausa automáticamente cuando la pestaña está oculta
 * para no consumir ciclos de CPU innecesarios.
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduce) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number | null = null
    let isRunning = true
    const isMobile = window.innerWidth < 768
    const particleCount = isMobile ? 16 : 36
    const connectionDistance = isMobile ? 110 : 145
    const particles: Particle[] = []

    function resize() {
      if (!canvas) return
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx!.scale(dpr, dpr)
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
    }

    function initParticles() {
      particles.length = 0
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.3 + 0.1,
          hue: Math.random() > 0.5 ? 240 : 270,
        })
      }
    }

    let frame = 0
    function animate() {
      if (!ctx || !canvas || !isRunning) return
      frame += 1
      if (isMobile && frame % 2 !== 0) {
        animationId = requestAnimationFrame(animate)
        return
      }
      const w = window.innerWidth
      const h = window.innerHeight

      ctx.clearRect(0, 0, w, h)

      // Mover y dibujar partículas
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 70%, 70%, ${p.opacity})`
        ctx.fill()
      }

      // Dibujar conexiones (solo escritorio para reducir carga en móvil)
      if (!isMobile) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const pi = particles[i]!
            const pj = particles[j]!
            const dx = pi.x - pj.x
            const dy = pi.y - pj.y
            const dist = Math.sqrt(dx * dx + dy * dy)

            if (dist < connectionDistance) {
              const alpha = (1 - dist / connectionDistance) * 0.08
              ctx.beginPath()
              ctx.moveTo(pi.x, pi.y)
              ctx.lineTo(pj.x, pj.y)
              ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`
              ctx.lineWidth = 0.5
              ctx.stroke()
            }
          }
        }
      }

      animationId = requestAnimationFrame(animate)
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        isRunning = false
        if (animationId !== null) {
          cancelAnimationFrame(animationId)
          animationId = null
        }
      } else {
        if (!isRunning) {
          isRunning = true
          animationId = requestAnimationFrame(animate)
        }
      }
    }

    resize()
    initParticles()
    const startTimer = window.setTimeout(() => {
      if (isRunning) {
        animationId = requestAnimationFrame(animate)
      }
    }, 600)

    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      isRunning = false
      window.clearTimeout(startTimer)
      if (animationId !== null) {
        cancelAnimationFrame(animationId)
      }
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [reduce])

  if (reduce) return null

  return (
    <canvas
      ref={canvasRef}
      className="ambient-bg"
      aria-hidden="true"
    />
  )
}
