import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { SectionAccent } from './theme'

export const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'projects',
  'lab',
  'experience',
  'contact',
] as const

export type SectionId = (typeof SECTION_IDS)[number]

const SECTION_ACCENT: Record<SectionId, SectionAccent> = {
  home: 'amber',
  about: 'amber',
  expertise: 'blue',
  projects: 'amber',
  lab: 'green',
  experience: 'blue',
  contact: 'amber',
}

interface ExperienceContextValue {
  activeSection: SectionId
  registerSection: (id: SectionId, el: HTMLElement | null) => void
  accent: SectionAccent
  setHoverAccent: (accent: SectionAccent | null) => void
  reducedMotion: boolean
  coarsePointer: boolean
  /** normalized mouse position, -1..1, 0 at viewport center */
  mouse: { x: number; y: number }
  /** 0..1 progress through the whole document */
  scrollProgress: number
  lowPower: boolean
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [coarsePointer, setCoarsePointer] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [hoverAccent, setHoverAccent] = useState<SectionAccent | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const sectionsRef = useRef(new Map<SectionId, HTMLElement>())

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerQuery = window.matchMedia('(pointer: coarse)')
    const update = () => {
      setReducedMotion(motionQuery.matches)
      setCoarsePointer(pointerQuery.matches)
    }
    update()
    motionQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)
    return () => {
      motionQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (coarsePointer) return
    let raf = 0
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      mouseRef.current = { x, y }
      if (!raf) {
        raf = requestAnimationFrame(() => {
          setMouse(mouseRef.current)
          raf = 0
        })
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [coarsePointer])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement
        const max = doc.scrollHeight - window.innerHeight
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
        raf = 0
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // pick the entry with the largest intersection ratio currently in view
        let best: { id: SectionId; ratio: number } | null = null
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.sectionId as SectionId | undefined
          if (!id) continue
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.ratio)) {
            best = { id, ratio: entry.intersectionRatio }
          }
        }
        if (best) setActiveSection(best.id)
      },
      { threshold: [0.2, 0.35, 0.5, 0.65, 0.8], rootMargin: '-10% 0px -10% 0px' },
    )
    // Child sections attach via a callback ref, which runs during commit —
    // before this effect fires — so the map is already populated here.
    for (const el of sectionsRef.current.values()) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const registerSection = (id: SectionId, el: HTMLElement | null) => {
    if (el) {
      el.dataset.sectionId = id
      sectionsRef.current.set(id, el)
    }
  }

  const lowPower = coarsePointer || reducedMotion

  const value = useMemo<ExperienceContextValue>(
    () => ({
      activeSection,
      registerSection,
      accent: hoverAccent ?? SECTION_ACCENT[activeSection],
      setHoverAccent,
      reducedMotion,
      coarsePointer,
      mouse,
      scrollProgress,
      lowPower,
    }),
    [activeSection, hoverAccent, reducedMotion, coarsePointer, mouse, scrollProgress, lowPower],
  )

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>
}

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used within an ExperienceProvider')
  return ctx
}
