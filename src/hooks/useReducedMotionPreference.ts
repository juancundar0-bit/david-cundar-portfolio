import { useEffect, useState } from 'react'

/**
 * Devuelve `true` cuando el usuario tiene habilitado `prefers-reduced-motion`.
 * Se usa como complemento a `useReducedMotion` de Motion para lógica fuera de animaciones.
 */
export function useReducedMotionPreference(): boolean {
  const [reduce, setReduce] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduce(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduce
}
