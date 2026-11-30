import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'
import type { Transition } from 'motion/react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  /** Dirección de entrada: 'up' (por defecto), 'left', 'right' */
  direction?: 'up' | 'left' | 'right'
  /** Distancia en px del desplazamiento inicial */
  distance?: number
}

function getInitialStyle(
  direction: 'up' | 'left' | 'right',
  distance: number,
): Record<string, number> {
  switch (direction) {
    case 'left':
      return { opacity: 0, x: -distance }
    case 'right':
      return { opacity: 0, x: distance }
    case 'up':
    default:
      return { opacity: 0, y: distance }
  }
}

export function Reveal({
  children,
  delay = 0,
  className,
  direction = 'up',
  distance = 14,
}: RevealProps) {
  const reduce = useReducedMotion()

  const initial: Record<string, number> | false = reduce
    ? false
    : getInitialStyle(direction, distance)
  const animate = { opacity: 1, x: 0, y: 0 }
  const transition: Transition = {
    duration: reduce ? 0 : 0.5,
    delay: reduce ? 0 : delay,
    ease: [0.25, 0.46, 0.45, 0.94],
  }

  return (
    <m.div
      className={className}
      initial={initial}
      animate={animate}
      transition={transition}
    >
      {children}
    </m.div>
  )
}
