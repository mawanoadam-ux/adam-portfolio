import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const DEPTH = 90

export default function AirflowParticles({
  color,
  count = 500,
  speed = 3.2,
}: {
  color: string
  count?: number
  speed?: number
}) {
  const pointsRef = useRef<THREE.Points>(null)

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 0.6 + Math.random() * 2.6
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = Math.sin(angle) * radius
      pos[i * 3 + 2] = -Math.random() * DEPTH
      spd[i] = 0.6 + Math.random() * 0.8
    }
    return [pos, spd]
  }, [count])

  useFrame((_, delta) => {
    const points = pointsRef.current
    if (!points) return
    const array = points.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      const idx = i * 3 + 2
      array[idx] += delta * speed * speeds[i]
      if (array[idx] > 6) array[idx] -= DEPTH
    }
    points.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} sizeAttenuation transparent opacity={0.75} />
    </points>
  )
}
