import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../lib/ExperienceContext'

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage()
  const { reducedMotion } = useExperience()
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(true)

  const lines = useMemo(
    () => [t.loading.line1, t.loading.line2, t.loading.line3, t.loading.ready],
    [t.loading],
  )

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false)
      onDone()
      return
    }
    const stepDuration = 320
    const timers: number[] = []
    for (let i = 0; i < lines.length; i++) {
      timers.push(window.setTimeout(() => setStep(i + 1), stepDuration * (i + 1)))
    }
    const closeTimer = window.setTimeout(() => setVisible(false), stepDuration * (lines.length + 1))
    const doneTimer = window.setTimeout(onDone, stepDuration * (lines.length + 1) + 500)
    return () => {
      timers.forEach(clearTimeout)
      clearTimeout(closeTimer)
      clearTimeout(doneTimer)
    }
    // Runs once on mount — `lines` and `onDone` are stable enough for a splash sequence.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion])

  const progress = Math.min(100, (step / lines.length) * 100)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center px-6"
        >
          <div className="w-full max-w-sm font-mono text-xs">
            <div className="flex items-center justify-between text-ink-faint tracking-[0.2em] uppercase mb-3">
              <span>Adam Mawano</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-[3px] w-full bg-line-soft overflow-hidden mb-5">
              <motion.div
                className="h-full bg-amber"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
            <ul className="space-y-1.5">
              {lines.map((line, i) => (
                <li
                  key={line}
                  className={`flex items-center gap-2 transition-colors duration-300 ${
                    i < step ? 'text-ink-dim' : 'text-ink-faint/50'
                  }`}
                >
                  <span className="text-amber">{i < step ? '›' : '·'}</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
