import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import { useExperience } from '../../lib/ExperienceContext'

export default function CameraRig() {
  const { camera } = useThree()
  const { mouse, scrollProgress, coarsePointer, reducedMotion } = useExperience()
  const introDone = useRef(false)

  // One cinematic fly-in on mount: the camera starts deep in the tunnel
  // and eases toward its resting position. Scroll/parallax drift below
  // only takes over once this settles, so they never fight each other.
  useEffect(() => {
    if (reducedMotion) {
      introDone.current = true
      return
    }
    camera.position.z = 16
    const tween = gsap.to(camera.position, {
      z: 6,
      duration: 2.4,
      ease: 'power3.out',
      onComplete: () => {
        introDone.current = true
      },
    })
    return () => {
      tween.kill()
    }
    // Runs once for the page-load sequence only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((state) => {
    const targetRotX = coarsePointer ? 0 : -mouse.y * 0.12
    const targetRotY = coarsePointer ? 0 : mouse.x * 0.18
    state.camera.rotation.x += (targetRotX - state.camera.rotation.x) * 0.04
    state.camera.rotation.y += (targetRotY - state.camera.rotation.y) * 0.04

    if (!introDone.current) return

    const targetZ = 6 + scrollProgress * 6
    state.camera.position.z += (targetZ - state.camera.position.z) * 0.05
  })

  return null
}
