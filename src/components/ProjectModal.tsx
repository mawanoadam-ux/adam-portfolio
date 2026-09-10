import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import type { Project } from '../data/projects'

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const { t, lang } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const stages: { key: keyof typeof project.detail; label: string }[] = [
    { key: 'context', label: t.projects.stageLabels.context },
    { key: 'problem', label: t.projects.stageLabels.problem },
    { key: 'approach', label: t.projects.stageLabels.approach },
    { key: 'implementation', label: t.projects.stageLabels.implementation },
    { key: 'results', label: t.projects.stageLabels.results },
    { key: 'lessons', label: t.projects.stageLabels.lessons },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[90] bg-void/90 backdrop-blur-sm"
        onClick={onClose}
        role="presentation"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="absolute inset-x-0 bottom-0 top-6 sm:top-10 lg:top-16 bg-panel border-t border-line overflow-y-auto no-scrollbar"
        >
          <div className="sticky top-0 z-10 bg-panel/95 backdrop-blur border-b border-line-soft">
            <div className="mx-auto max-w-4xl px-5 sm:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink-faint">
                <span className="text-amber">{project.code}</span>
                <span className="hidden sm:inline">{project.category[lang]}</span>
              </div>
              <button
                ref={closeRef}
                onClick={onClose}
                className="inline-flex items-center gap-2 text-ink-dim hover:text-amber transition-colors font-mono text-xs uppercase tracking-widest"
              >
                {t.projects.closeLabel}
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-4xl px-5 sm:px-8 py-10 sm:py-14">
            <h2
              id="project-modal-title"
              className="font-display text-3xl sm:text-5xl text-ink leading-[1.05]"
            >
              {project.title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-widest text-ink-faint">
              <span>{project.period}</span>
              <span className="h-1 w-1 rounded-full bg-line" />
              <span>{t.projects.statusLabels[project.status]}</span>
            </div>

            {project.metrics && (
              <div className="mt-8 flex flex-wrap gap-8 border-y border-line-soft py-6">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-2xl sm:text-3xl text-amber">{m.value}</div>
                    <div className="text-[10px] uppercase tracking-widest text-ink-faint mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 space-y-10">
              {stages.map((stage, i) => (
                <div key={stage.key} className="grid sm:grid-cols-[140px_1fr] gap-3 sm:gap-8">
                  <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                    <span className="text-amber">0{i + 1}</span> — {stage.label}
                  </div>
                  <p className="text-ink-dim leading-relaxed text-base sm:text-lg">
                    {project.detail[stage.key][lang]}
                  </p>
                </div>
              ))}

              <div className="grid sm:grid-cols-[140px_1fr] gap-3 sm:gap-8">
                <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                  <span className="text-amber">07</span> — {t.projects.stageLabels.tech}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-line-soft text-ink-dim"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
