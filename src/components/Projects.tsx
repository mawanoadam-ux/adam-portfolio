import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { projects } from '../data/projects'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const { t, lang } = useLanguage()
  const [openId, setOpenId] = useState<string | null>(null)
  const openProject = projects.find((p) => p.id === openId) ?? null

  return (
    <Section id="projects" className="py-24 sm:py-32 tech-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader index="03" eyebrow={t.projects.eyebrow} title={t.projects.title} intro={t.projects.intro} />

        <div className="mt-14 grid md:grid-cols-3 gap-4 sm:gap-5 grid-flow-row-dense">
          {projects.map((project, i) => (
            <motion.button
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              onClick={() => setOpenId(project.id)}
              data-cursor="view"
              className={`tech-panel text-left p-6 sm:p-7 flex flex-col justify-between min-h-[260px] hover:-translate-y-1 hover:shadow-[0_16px_40px_-20px_rgba(242,166,58,0.35)] transition-all duration-300 ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  <span className="text-amber">{project.code}</span>
                  <span>{t.projects.statusLabels[project.status]}</span>
                </div>
                <h3 className="mt-4 font-display text-xl sm:text-2xl text-ink">{project.title}</h3>
                <div className="mt-1 text-xs text-blue font-mono uppercase tracking-widest">
                  {project.category[lang]}
                </div>
                <p className="mt-3 text-ink-dim text-sm sm:text-base leading-relaxed">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="mt-6">
                {project.metrics && (
                  <div className="flex gap-5 mb-4">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-lg text-ink">{m.value}</div>
                        <div className="text-[10px] uppercase tracking-widest text-ink-faint">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 border border-line-soft text-ink-faint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight size={16} className="text-ink-faint shrink-0" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {openProject && <ProjectModal project={openProject} onClose={() => setOpenId(null)} />}
    </Section>
  )
}
