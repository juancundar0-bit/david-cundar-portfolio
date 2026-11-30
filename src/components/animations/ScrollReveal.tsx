import type { ReactNode } from 'react'
import { m, useReducedMotion } from 'motion/react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  className?: string
  yOffset?: number
}

/**
 * Revelado progresivo al entrar en viewport mediante Motion.
 * Nunca oculta permanentemente contenido si `prefers-reduced-motion` está activo.
 */
export function ScrollReveal({
  children,
  delay = 0,
  className,
  yOffset = 18,
}: ScrollRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </m.div>
  )
}
