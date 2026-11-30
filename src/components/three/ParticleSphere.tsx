import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { OrbitView } from '../orbit/drawOrbit'

interface ParticleSphereProps {
  view: OrbitView
  particleCount: number
  starCount: number
  meridianSegments: number
  paused: boolean
  pointerTarget: { x: number; y: number }
  resetVersion: number
}

function buildFibonacciSpherePositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3)
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    positions[i * 3] = Math.cos(theta) * r * radius
    positions[i * 3 + 1] = y * radius
    positions[i * 3 + 2] = Math.sin(theta) * r * radius
  }
  return positions
}

function buildStarfieldPositions(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    // Distribución determinista tipo LCG para evitar parpadeos entre renders
    const s1 = Math.sin(i * 12.9898) * 43758.5453
    const s2 = Math.sin(i * 78.233) * 43758.5453
    const s3 = Math.sin(i * 39.425) * 43758.5453
    const u = s1 - Math.floor(s1)
    const v = s2 - Math.floor(s2)
    const w = s3 - Math.floor(s3)

    const theta = u * Math.PI * 2
    const phi = Math.acos(2 * v - 1)
    const r = radius * (0.55 + w * 0.75)

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi)
  }
  return positions
}

export function ParticleSphere({
  view,
  particleCount,
  starCount,
  meridianSegments,
  paused,
  pointerTarget,
  resetVersion,
}: ParticleSphereProps) {
  const groupRef = useRef<THREE.Group>(null)

  const sphereGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = buildFibonacciSpherePositions(particleCount, 1.45)
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [particleCount])

  const starGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = buildStarfieldPositions(starCount, 2.3)
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [starCount])

  const wireframeGeo = useMemo(
    () => new THREE.SphereGeometry(1.42, meridianSegments, Math.max(12, Math.floor(meridianSegments * 0.65))),
    [meridianSegments],
  )

  const nodeGeo = useMemo(() => new THREE.SphereGeometry(0.05, 12, 12), [])

  useEffect(() => {
    return () => {
      sphereGeo.dispose()
      starGeo.dispose()
      wireframeGeo.dispose()
      nodeGeo.dispose()
    }
  }, [sphereGeo, starGeo, wireframeGeo, nodeGeo])

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0.18, 0, 0)
    }
  }, [resetVersion])

  useFrame((_state, delta) => {
    const group = groupRef.current
    if (!group || paused) return

    group.rotation.y += delta * 0.22
    const targetX = 0.18 + pointerTarget.y * 0.28
    const targetZ = -pointerTarget.x * 0.18
    group.rotation.x += (targetX - group.rotation.x) * 0.05
    group.rotation.z += (targetZ - group.rotation.z) * 0.05
  })

  return (
    <group ref={groupRef}>
      {view === 'mesh' && (
        <>
          <points geometry={sphereGeo}>
            <pointsMaterial
              color="#7ccaff"
              size={0.045}
              sizeAttenuation
              transparent
              opacity={0.9}
            />
          </points>
          <mesh geometry={wireframeGeo}>
            <meshBasicMaterial
              color="#8b5cf6"
              wireframe
              transparent
              opacity={0.14}
            />
          </mesh>
        </>
      )}

      {view === 'meridians' && (
        <>
          <mesh geometry={wireframeGeo}>
            <meshBasicMaterial
              color="#60a5fa"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>
          <points geometry={sphereGeo}>
            <pointsMaterial
              color="#c4b5fd"
              size={0.032}
              sizeAttenuation
              transparent
              opacity={0.7}
            />
          </points>
        </>
      )}

      {view === 'stars' && (
        <>
          <points geometry={starGeo}>
            <pointsMaterial
              color="#bae6fd"
              size={0.048}
              sizeAttenuation
              transparent
              opacity={0.92}
            />
          </points>
          <points geometry={sphereGeo}>
            <pointsMaterial
              color="#a78bfa"
              size={0.028}
              sizeAttenuation
              transparent
              opacity={0.55}
            />
          </points>
        </>
      )}

      {/* Nodos luminosos clave */}
      <mesh geometry={nodeGeo} position={[1.45, 0.25, 0.2]}>
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh geometry={nodeGeo} position={[-1.2, -0.55, 0.65]}>
        <meshBasicMaterial color="#a78bfa" />
      </mesh>
      <mesh geometry={nodeGeo} position={[0.3, 1.25, -0.6]}>
        <meshBasicMaterial color="#60a5fa" />
      </mesh>
    </group>
  )
}
