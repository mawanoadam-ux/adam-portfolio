import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../lib/ExperienceContext'
import type { SectionAccent } from '../lib/theme'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'

const CYCLE: SectionAccent[] = ['blue', 'amber', 'green']

export default function Expertise() {
  const { t } = useLanguage()
  const { setHoverAccent } = useExperience()
  const [active, setActive] = useState(0)

  const items = t.expertise.items

  const select = (i: number) => {
    setActive(i)
    setHoverAccent(CYCLE[i % CYCLE.length])
  }

  return (
    <Section
      id="expertise"
      className="py-24 sm:py-32"
      // reset the ambient accent to the section default when the pointer leaves the module
    >
      <div
        className="mx-auto max-w-7xl px-5 sm:px-8"
        onMouseLeave={() => setHoverAccent(null)}
      >
        <SectionHeader index="02" eyebrow={t.expertise.eyebrow} title={t.expertise.title} intro={t.expertise.intro} />

        <div className="mt-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div className="border-t border-line-soft">
            {items.map((item, i) => (
              <button
                key={item.index}
                onMouseEnter={() => select(i)}
                onFocus={() => select(i)}
                onClick={() => select(i)}
                className={`w-full text-left flex items-center gap-4 py-4 sm:py-5 border-b border-line-soft transition-colors ${
                  active === i ? 'text-ink' : 'text-ink-faint hover:text-ink-dim'
                }`}
                aria-current={active === i}
              >
                <span className="font-mono text-xs text-amber w-7 shrink-0">{item.index}</span>
                <span className="font-display text-lg sm:text-xl">{item.title}</span>
              </button>
            ))}
          </div>

          <div className="tech-panel p-6 sm:p-8 min-h-[260px] flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="flex-1 flex flex-col"
              >
                <span className="font-mono text-[11px] uppercase tracking-widest text-blue">
                  {items[active].summary}
                </span>
                <p className="mt-4 text-ink-dim leading-relaxed text-base sm:text-lg">
                  {items[active].detail}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex gap-1.5" aria-hidden="true">
              {items.map((_, i) => (
                <span
                  key={i}
                  className={`h-[2px] flex-1 transition-colors ${
                    i === active ? 'bg-amber' : 'bg-line-soft'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
