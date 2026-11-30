import { useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
}

/** Microinteracción magnética sutil en escritorio para elementos de acción. */
export function MagneticButton({
  children,
  className = '',
  strength = 5,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * strength * 2
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * strength * 2
    setOffset({ x: dx, y: dy })
  }

  function handlePointerLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      style={{
        transform: reduce
          ? undefined
          : `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  )
}
