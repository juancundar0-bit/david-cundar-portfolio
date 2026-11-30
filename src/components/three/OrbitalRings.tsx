import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface OrbitalRingsProps {
  paused: boolean
}

export function OrbitalRings({ paused }: OrbitalRingsProps) {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)

  const outerRingGeo = useMemo(() => new THREE.TorusGeometry(1.92, 0.012, 8, 96), [])
  const innerRingGeo = useMemo(() => new THREE.TorusGeometry(1.72, 0.009, 8, 84), [])

  useEffect(() => {
    return () => {
      outerRingGeo.dispose()
      innerRingGeo.dispose()
    }
  }, [outerRingGeo, innerRingGeo])

  useFrame((_state, delta) => {
    if (paused) return
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.16
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.11
    }
  })

  return (
    <group>
      <mesh
        ref={ring1Ref}
        geometry={outerRingGeo}
        rotation={[Math.PI * 0.36, 0.25, 0]}
      >
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.42} />
      </mesh>

      <mesh
        ref={ring2Ref}
        geometry={innerRingGeo}
        rotation={[-Math.PI * 0.28, -0.45, 0.3]}
      >
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.35} />
      </mesh>
    </group>
  )
}
