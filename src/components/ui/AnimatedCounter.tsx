import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { useExperience } from '../../lib/ExperienceContext'

export default function AnimatedCounter({
  value,
  duration = 1.1,
}: {
  value: number
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const { reducedMotion } = useExperience()
  const [display, setDisplay] = useState(reducedMotion ? value : 0)

  useEffect(() => {
    if (!inView) return
    if (reducedMotion) {
      setDisplay(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / (duration * 1000))
      setDisplay(Math.round(progress * value))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, duration, reducedMotion])

  return <span ref={ref}>{display}</span>
}
