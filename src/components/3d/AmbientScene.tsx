import { Canvas } from '@react-three/fiber'
import { useExperience } from '../../lib/ExperienceContext'
import { ACCENT_HEX } from '../../lib/theme'
import CameraRig from './CameraRig'
import TunnelRings from './TunnelRings'
import AirflowParticles from './AirflowParticles'
import StaticFallback from './StaticFallback'
import SceneErrorBoundary from './SceneErrorBoundary'

function SceneContents() {
  const { accent, lowPower } = useExperience()
  const color = ACCENT_HEX[accent]

  return (
    <>
      <color attach="background" args={['#0a0b0d']} />
      <fog attach="fog" args={['#0a0b0d', 5, 20]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 4]} color={color} intensity={18} distance={16} />
      <pointLight position={[-4, -2, -6]} color="#3aa0e8" intensity={8} distance={20} />
      <CameraRig />
      <TunnelRings color={color} speed={lowPower ? 0.5 : 1} />
      <AirflowParticles color={color} count={lowPower ? 200 : 550} speed={lowPower ? 1.6 : 3.2} />
    </>
  )
}

export default function AmbientScene() {
  const { reducedMotion, accent, coarsePointer } = useExperience()

  if (reducedMotion) {
    return <StaticFallback accent={accent} />
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-70" aria-hidden="true">
      <SceneErrorBoundary accent={accent}>
        <Canvas
          dpr={coarsePointer ? 1 : [1, 1.5]}
          gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}
          camera={{ position: [0, 0, 6], fov: 55, near: 0.1, far: 40 }}
        >
          <SceneContents />
        </Canvas>
      </SceneErrorBoundary>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(10,11,13,0.85), transparent 55%)',
        }}
      />
    </div>
  )
}
