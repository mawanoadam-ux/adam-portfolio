import { ACCENT_HEX } from '../../lib/theme'
import type { SectionAccent } from '../../lib/theme'

export default function StaticFallback({ accent }: { accent: SectionAccent }) {
  const color = ACCENT_HEX[accent]
  return (
    <div className="fixed inset-0 z-0 tech-grid" aria-hidden="true">
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 78% 20%, ${color}22, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 100%, rgba(10,11,13,0.9), transparent 60%)',
        }}
      />
    </div>
  )
}
