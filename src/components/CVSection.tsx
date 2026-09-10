import { motion } from 'framer-motion'
import { Download, Eye, ExternalLink } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import SimpleSection from './ui/SimpleSection'

export default function CVSection() {
  const { t } = useLanguage()

  return (
    <SimpleSection id="cv" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55 }}
          className="tech-panel px-6 sm:px-12 py-12 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="max-w-lg">
            <span className="font-mono text-xs uppercase tracking-widest text-amber">
              {t.cv.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-ink leading-tight">
              {t.cv.title}
            </h2>
            <p className="mt-4 text-ink-dim leading-relaxed">{t.cv.body}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full lg:w-auto">
            <a
              href="/assets/cv.pdf"
              download
              className="inline-flex items-center justify-center gap-2 bg-amber text-void font-medium px-6 py-3.5 text-sm tracking-wide hover:bg-ink transition-colors"
            >
              <Download size={16} />
              {t.cv.download}
            </a>
            <a
              href="/assets/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-line text-ink px-6 py-3.5 text-sm tracking-wide hover:border-amber hover:text-amber transition-colors"
            >
              <Eye size={16} />
              {t.cv.view}
            </a>
            <a
              href="https://www.linkedin.com/in/adam-mawano-428700225/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-line text-ink px-6 py-3.5 text-sm tracking-wide hover:border-blue hover:text-blue transition-colors"
            >
              <ExternalLink size={16} />
              {t.cv.linkedin}
            </a>
          </div>
        </motion.div>
      </div>
    </SimpleSection>
  )
}
