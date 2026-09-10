import type { ReactNode } from 'react'
import { useExperience, type SectionId } from '../../lib/ExperienceContext'

export default function Section({
  id,
  className = '',
  children,
}: {
  id: SectionId
  className?: string
  children: ReactNode
}) {
  const { registerSection } = useExperience()
  return (
    <section
      id={id}
      ref={(el) => registerSection(id, el)}
      className={`relative z-10 scroll-mt-24 ${className}`}
    >
      {children}
    </section>
  )
}
