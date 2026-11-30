import { useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Contenedor con inclinación 3D moderada e iluminación reactiva al cursor
 * únicamente en dispositivos con puntero fino y sin movimiento reducido.
 */
export function TiltCard({
  children,
  className = '',
  maxTilt = 4,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [style, setStyle] = useState<React.CSSProperties>({})

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * maxTilt * 2
    const rotateX = (0.5 - y) * maxTilt * 2

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
      '--glow-x': `${(x * 100).toFixed(1)}%`,
      '--glow-y': `${(y * 100).toFixed(1)}%`,
    } as React.CSSProperties)
  }

  function handlePointerLeave() {
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)',
    })
  }

  return (
    <div
      ref={ref}
      className={`tilt-card-wrapper ${className}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  )
}
