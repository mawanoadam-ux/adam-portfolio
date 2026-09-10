import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { certifications } from '../data/certifications'
import SimpleSection from './ui/SimpleSection'
import SectionHeader from './ui/SectionHeader'

export default function Certifications() {
  const { t, lang } = useLanguage()

  return (
    <SimpleSection id="certifications" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="07"
          eyebrow={t.certifications.eyebrow}
          title={t.certifications.title}
          intro={t.certifications.intro}
        />

        <div className="mt-12 grid sm:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="tech-panel p-6"
            >
              <Award size={18} className="text-amber" />
              <h3 className="mt-4 font-display text-lg text-ink">{cert.name[lang]}</h3>
              <p className="mt-2 text-sm text-ink-dim leading-relaxed">{cert.focus[lang]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SimpleSection>
  )
}
