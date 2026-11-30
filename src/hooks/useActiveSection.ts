import { useEffect, useState } from 'react'

/**
 * Devuelve el ID de la sección actualmente visible en el viewport.
 * Usa IntersectionObserver con `rootMargin` para detectar
 * la sección que cruza el centro vertical de la pantalla.
 */
export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(sectionIds[0] ?? null)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
    // Los IDs de sección son estáticos; no cambian en runtime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return active
}
