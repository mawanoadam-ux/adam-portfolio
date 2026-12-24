import { motion } from 'framer-motion'
import { ArrowDown, ChevronRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../lib/ExperienceContext'
import { useSimulatedTelemetry } from '../hooks/useSimulatedTelemetry'
import Section from './ui/Section'

export default function Hero() {
  const { t } = useLanguage()
  const { reducedMotion } = useExperience()

  const telemetry = useSimulatedTelemetry(
    [
      { key: 'airflow', base: 87.4, variance: 3.2 },
      { key: 'pressure', base: 1240, variance: 40 },
      { key: 'temp', base: 29.6, variance: 0.8 },
    ],
    { enabled: !reducedMotion },
  )

  const hudSeries = [
    telemetry.airflow.toFixed(1),
    Math.round(telemetry.pressure).toString(),
    telemetry.temp.toFixed(1),
    null, // System row renders its own ONLINE indicator instead of a number
  ]

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Section id="home" className="min-h-[100svh] flex flex-col justify-center pt-28 pb-16">
      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-ink-dim uppercase mb-5"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green opacity-60 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green" />
          </span>
          <span className="min-w-0">
            <span className="text-ink">{t.hero.role}</span> · {t.hero.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display font-medium uppercase text-ink leading-[0.98] text-[7.5vw] sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight break-words"
        >
          {t.hero.headline}
        </motion.h1>

        <div className="mt-10 lg:mt-12 grid lg:grid-cols-[1.3fr_0.9fr] gap-10 lg:gap-8 items-start">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {t.hero.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 border border-line text-ink-dim"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 max-w-lg text-ink-dim text-base sm:text-lg leading-relaxed"
            >
              {t.hero.body}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group inline-flex items-center gap-2 bg-amber text-void font-medium px-6 py-3 text-sm tracking-wide hover:bg-ink transition-colors"
              >
                {t.hero.ctaProjects}
                <ChevronRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="/assets/cv.pdf"
                download
                className="inline-flex items-center gap-2 border border-line text-ink px-6 py-3 text-sm tracking-wide hover:border-amber hover:text-amber transition-colors"
              >
                {t.hero.ctaCv}
              </a>
              <a
                href="#lab"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="font-mono text-xs uppercase tracking-widest text-ink-faint hover:text-blue transition-colors"
              >
                {t.hero.ctaLab} →
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="tech-panel px-5 py-5 font-mono min-w-0"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] uppercase tracking-widest text-ink-faint">
                {t.hero.hudTitle}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-ink-faint/70">
                {t.hero.hudNote}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {t.hero.hud.map((item, i) => (
                <div key={item.label} className="border-t border-line-soft pt-3">
                  <div className="text-[10px] uppercase tracking-widest text-ink-faint mb-1">
                    {item.label}
                  </div>
                  {hudSeries[i] === null ? (
                    <div className="flex items-center gap-1.5 text-green text-lg">
                      <span className="h-1.5 w-1.5 rounded-full bg-green" />
                      ONLINE
                    </div>
                  ) : (
                    <div className="text-ink text-lg tabular-nums">
                      {hudSeries[i]}
                      <span className="text-ink-faint text-xs ml-1">{item.unit}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mx-auto mt-14 flex flex-col items-center gap-2 text-ink-faint hover:text-amber transition-colors font-mono text-[10px] uppercase tracking-[0.25em]"
        aria-label={t.hero.scroll}
      >
        {t.hero.scroll}
        <motion.span
          animate={reducedMotion ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.button>
    </Section>
  )
}
