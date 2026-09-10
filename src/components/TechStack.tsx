import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import { skills, type SkillGroup } from '../data/skills'
import SimpleSection from './ui/SimpleSection'
import SectionHeader from './ui/SectionHeader'

export default function TechStack() {
  const { t } = useLanguage()

  return (
    <SimpleSection id="tech-stack" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader index="05" eyebrow={t.techStack.eyebrow} title={t.techStack.title} intro={t.techStack.intro} />

        <div className="mt-14 relative">
          <div className="hidden md:block absolute top-0 left-0 right-0 h-px bg-line" aria-hidden="true" />
          <div className="grid md:grid-cols-4 gap-8 md:gap-6">
            {t.techStack.groups.map((group, gi) => (
              <motion.div
                key={group.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: gi * 0.08 }}
                className="relative pt-0 md:pt-6"
              >
                <div className="hidden md:block absolute -top-[1px] left-6 w-px h-6 bg-line" aria-hidden="true" />
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ink-faint mb-4">
                  <span className="h-1.5 w-1.5 bg-amber" />
                  {group.label}
                </div>
                <div className="flex flex-col gap-2">
                  {skills
                    .filter((s) => s.group === (group.key as SkillGroup))
                    .map((skill) => (
                      <div
                        key={skill.id}
                        className="flex items-center gap-2.5 border border-line-soft px-3 py-2.5 text-sm text-ink-dim hover:border-amber-dim hover:text-ink transition-colors"
                      >
                        <span className="h-1 w-1 rounded-full bg-line" />
                        {skill.label}
                      </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SimpleSection>
  )
}
