import type { ReactNode } from 'react'

export default function SimpleSection({
  id,
  className = '',
  children,
}: {
  id: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`relative z-10 scroll-mt-24 ${className}`}>
      {children}
    </section>
  )
}
