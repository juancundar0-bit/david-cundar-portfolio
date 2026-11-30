import { useState } from 'react'

function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext('experimental-webgl')

    if (gl && 'getExtension' in gl) {
      const lose = gl.getExtension('WEBGL_lose_context')
      lose?.loseContext()
      return true
    }
    return false
  } catch {
    return false
  }
}

/** Detecta soporte de WebGL en el navegador de forma segura. */
export function useWebGLSupport(): boolean {
  const [supported] = useState(detectWebGL)
  return supported
}
