import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience, SECTION_IDS, type SectionId } from '../lib/ExperienceContext'

export default function Navbar() {
  const { t, lang, toggleLang } = useLanguage()
  const { activeSection } = useExperience()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navLabel: Record<SectionId, string> = {
    home: t.nav.home,
    about: t.nav.about,
    expertise: t.nav.expertise,
    projects: t.nav.projects,
    lab: t.nav.lab,
    experience: t.nav.experience,
    contact: t.nav.contact,
  }

  const goTo = (id: SectionId) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-void/85 backdrop-blur-md border-b border-line' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => goTo('home')}
            className="font-display font-semibold tracking-tight text-ink text-sm sm:text-base"
            aria-label="Adam Mawano — home"
          >
            ADAM<span className="text-amber">.</span>MAWANO
          </button>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {SECTION_IDS.map((id) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className={`relative px-3.5 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${
                  activeSection === id ? 'text-ink' : 'text-ink-faint hover:text-ink-dim'
                }`}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                {navLabel[id]}
                {activeSection === id && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 h-[2px] w-4 bg-amber"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              className="font-mono text-xs tracking-widest px-2.5 py-1.5 border border-line text-ink-dim hover:text-amber hover:border-amber-dim transition-colors"
              aria-label="Toggle language"
            >
              {lang.toUpperCase()} / {t.meta.langLabel}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 text-ink-dim hover:text-ink"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-void/98 backdrop-blur-xl flex flex-col"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-end px-5 sm:px-8 h-16">
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-ink-dim hover:text-ink"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex-1 flex flex-col justify-center px-8 gap-2" aria-label="Mobile">
              {SECTION_IDS.map((id, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => goTo(id)}
                  className="text-left font-display text-4xl sm:text-5xl text-ink py-2.5 hover:text-amber transition-colors"
                >
                  {navLabel[id]}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
