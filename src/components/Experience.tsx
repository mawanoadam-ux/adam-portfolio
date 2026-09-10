import { motion } from 'framer-motion'
import { GraduationCap, Briefcase } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { experienceEntries } from '../data/experience'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'

export default function Experience() {
  const { t, lang } = useLanguage()

  return (
    <Section id="experience" className="py-24 sm:py-32 tech-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader index="06" eyebrow={t.experience.eyebrow} title={t.experience.title} />

        <div className="mt-14 relative pl-8 sm:pl-10">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-line" aria-hidden="true" />

          <div className="space-y-12">
            {experienceEntries.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-panel border border-amber text-amber">
                  {entry.kind === 'education' ? (
                    <GraduationCap size={10} />
                  ) : (
                    <Briefcase size={10} />
                  )}
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg sm:text-xl text-ink">{entry.org}</h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-amber">
                    {entry.period.replace('present', t.experience.present)}
                  </span>
                </div>
                <div className="text-sm text-blue font-mono uppercase tracking-widest mt-1">
                  {entry.role[lang]}
                </div>

                <ul className="mt-3 space-y-1.5">
                  {entry.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex gap-2.5 text-ink-dim text-sm sm:text-base leading-relaxed">
                      <span className="text-ink-faint mt-2 h-1 w-1 rounded-full bg-ink-faint shrink-0" />
                      {bullet[lang]}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
