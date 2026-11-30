import { m, useReducedMotion } from 'motion/react'

/**
 * Indicador de desplazamiento animado con forma de mouse.
 * Se oculta naturalmente con `prefers-reduced-motion`.
 */
export function ScrollIndicator() {
  const reduce = useReducedMotion()

  return (
    <m.div
      className="scroll-indicator"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.6 }}
      aria-hidden="true"
    >
      <div className="scroll-mouse">
        <m.div
          className="scroll-dot"
          animate={reduce ? {} : { y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
      <span className="scroll-text">Scroll</span>
    </m.div>
  )
}
