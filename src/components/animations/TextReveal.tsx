import { m, useReducedMotion } from 'motion/react'

interface TextRevealProps {
  text: string
  delay?: number
  className?: string
  /** Duración por carácter en segundos */
  stagger?: number
}

/**
 * Revela texto carácter por carácter con un efecto de cascada.
 * Se desactiva automáticamente con `prefers-reduced-motion`.
 */
export function TextReveal({
  text,
  delay = 0,
  className,
  stagger = 0.03,
}: TextRevealProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split('').map((char, i) => (
          <m.span
            key={`${char}-${i}`}
            style={{ display: 'inline-block' }}
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.45,
              delay: delay + i * stagger,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </m.span>
        ))}
      </span>
    </span>
  )
}
