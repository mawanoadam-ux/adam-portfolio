import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const RING_COUNT = 16
const SPACING = 5
const SPAN = RING_COUNT * SPACING

export default function TunnelRings({ color, speed = 1 }: { color: string; speed?: number }) {
  const group = useRef<THREE.Group>(null)

  const initialZ = useMemo(
    () => Array.from({ length: RING_COUNT }, (_, i) => -i * SPACING),
    [],
  )

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    for (const child of g.children) {
      child.position.z += delta * speed
      if (child.position.z > 6) child.position.z -= SPAN
      child.rotation.z += delta * 0.02
    }
  })

  return (
    <group ref={group}>
      {initialZ.map((z, i) => (
        <mesh key={i} position={[0, 0, z]} rotation={[0, 0, (i * Math.PI) / 9]}>
          <torusGeometry args={[3.1 + (i % 3) * 0.06, 0.012, 6, 40]} />
          <meshBasicMaterial color={color} transparent opacity={0.28} />
        </mesh>
      ))}
    </group>
  )
}
