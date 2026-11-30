import { useMemo } from 'react'
import { useReducedMotion } from 'motion/react'

export type PerformanceTier = 'high' | 'medium' | 'low'

export interface QualityConfig {
  readonly tier: PerformanceTier
  readonly dpr: [number, number]
  readonly particleCount: number
  readonly starCount: number
  readonly meridianSegments: number
}

/**
 * Centraliza los parámetros de calidad gráfica 3D según capacidades
 * aproximadas del dispositivo y preferencia de movimiento reducido.
 */
export function usePerformanceTier(): QualityConfig {
  const reduce = useReducedMotion()

  return useMemo(() => {
    if (reduce || typeof window === 'undefined') {
      return {
        tier: 'low',
        dpr: [1, 1],
        particleCount: 160,
        starCount: 90,
        meridianSegments: 24,
      }
    }

    const cores = navigator.hardwareConcurrency ?? 4
    const memory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory ?? 4
    const isSmallScreen = window.innerWidth < 768

    if (cores <= 2 || memory <= 2 || isSmallScreen) {
      return {
        tier: 'low',
        dpr: [1, 1.5],
        particleCount: 220,
        starCount: 120,
        meridianSegments: 28,
      }
    }

    if (cores <= 4 || memory <= 4) {
      return {
        tier: 'medium',
        dpr: [1, 1.75],
        particleCount: 340,
        starCount: 180,
        meridianSegments: 36,
      }
    }

    return {
      tier: 'high',
      dpr: [1, 2],
      particleCount: 460,
      starCount: 240,
      meridianSegments: 44,
    }
  }, [reduce])
}
