import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import type { OrbitView } from '../orbit/drawOrbit'
import { usePerformanceTier } from '../../hooks/usePerformanceTier'
import { OrbitalRings } from './OrbitalRings'
import { ParticleSphere } from './ParticleSphere'

interface OrbitalSceneProps {
  view: OrbitView
  paused: boolean
  resetVersion: number
  onContextLost: () => void
}

export default function OrbitalScene({
  view,
  paused,
  resetVersion,
  onContextLost,
}: OrbitalSceneProps) {
  const quality = usePerformanceTier()
  const [pointerTarget, setPointerTarget] = useState({ x: 0, y: 0 })

  return (
    <div
      className="orbital-three-container"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const rect = e.currentTarget.getBoundingClientRect()
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
        setPointerTarget({ x: nx, y: ny })
      }}
      onPointerLeave={() => setPointerTarget({ x: 0, y: 0 })}
    >
      <Canvas
        dpr={quality.dpr}
        camera={{ position: [0, 0, 4.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (event) => {
              event.preventDefault()
              onContextLost()
            },
            false,
          )
        }}
      >
        <ambientLight intensity={0.65} />
        <pointLight position={[3, 3, 4]} intensity={1.8} color="#3b82f6" />
        <pointLight position={[-3, -2, 3]} intensity={1.5} color="#8b5cf6" />

        <ParticleSphere
          view={view}
          particleCount={quality.particleCount}
          starCount={quality.starCount}
          meridianSegments={quality.meridianSegments}
          paused={paused}
          pointerTarget={pointerTarget}
          resetVersion={resetVersion}
        />
        <OrbitalRings paused={paused} />
      </Canvas>
    </div>
  )
}
