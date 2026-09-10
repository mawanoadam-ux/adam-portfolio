import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import AnimatedCounter from './ui/AnimatedCounter'

const numberStats = [
  { value: 6, label: { en: 'Engineering projects', fr: "Projets d'ingénierie" } },
  { value: 5, label: { en: 'Fact tables modelled', fr: 'Tables de faits modélisées' } },
  { value: 11, label: { en: 'Dimension tables', fr: 'Tables de dimension' } },
  { value: 3, label: { en: 'Languages spoken', fr: 'Langues parlées' } },
]

export default function About() {
  const { t, lang } = useLanguage()

  return (
    <Section id="about" className="py-24 sm:py-32 tech-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow={t.about.eyebrow}
          title={t.about.title}
        />

        <div className="mt-14 grid lg:grid-cols-[1.1fr_0.9fr] gap-14">
          <div className="space-y-5 max-w-xl">
            {t.about.bio.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="text-ink-dim leading-relaxed text-base sm:text-lg"
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="pt-4 flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-ink-faint"
            >
              <span>{t.about.languages.label}</span>
              <span className="h-px flex-1 bg-line-soft" />
              <div className="flex gap-4 text-ink-dim normal-case tracking-normal font-body">
                {t.about.languages.items.map((l) => (
                  <span key={l.name}>
                    {l.name} <span className="text-ink-faint">— {l.level}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-px bg-line-soft border border-line-soft h-fit">
            {t.about.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-void p-5"
              >
                <div className="font-display text-xl sm:text-2xl text-ink">{stat.value}</div>
                <div className="mt-1 text-xs text-ink-faint leading-snug">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-line-soft pt-10">
          {numberStats.map((stat) => (
            <div key={stat.label.en}>
              <div className="font-display text-4xl sm:text-5xl text-amber tabular-nums">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
