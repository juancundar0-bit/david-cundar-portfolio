import { useEffect, useState, type RefObject } from 'react'

/** Observa si un elemento está visible dentro del viewport. */
export function useInViewport(
  ref: RefObject<Element | null>,
  threshold = 0.08,
): boolean {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setIsVisible(entry.isIntersecting)
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold])

  return isVisible
}
