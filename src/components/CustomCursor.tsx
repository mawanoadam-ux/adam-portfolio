import { useEffect, useRef, useState } from 'react'
import { useExperience } from '../lib/ExperienceContext'
import { useLanguage } from '../i18n/LanguageContext'

export default function CustomCursor() {
  const { coarsePointer, reducedMotion } = useExperience()
  const { t } = useLanguage()
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)
  const disabled = coarsePointer || reducedMotion

  useEffect(() => {
    if (disabled) return
    document.body.classList.add('cursor-active')

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { ...pos }
    let raf = 0

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      }
      const target = e.target as HTMLElement
      const viewTarget = target.closest('[data-cursor="view"]')
      const interactive = target.closest('a, button, input, textarea, [role="button"]')
      setLabel(viewTarget ? t.cursor.view : null)
      setHoveringInteractive(Boolean(interactive))
    }

    const tick = () => {
      ring.x += (pos.x - ring.x) * 0.18
      ring.y += (pos.y - ring.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('cursor-active')
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [disabled, t.cursor.view])

  if (disabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[200] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber"
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 z-[200] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center font-mono text-[10px] uppercase tracking-widest ${
          label
            ? 'w-16 h-16 bg-amber text-void border-amber'
            : hoveringInteractive
              ? 'w-10 h-10 border-amber text-transparent'
              : 'w-7 h-7 border-ink-faint text-transparent'
        }`}
      >
        {label}
      </div>
    </>
  )
}
