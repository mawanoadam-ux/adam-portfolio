import { ArrowUp } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-line-soft">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm text-ink">Adam Mawano</div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mt-1">
            {t.footer.role}
          </div>
        </div>

        <div className="font-mono text-[11px] text-ink-faint">
          © {year} Adam Mawano — {t.footer.rights}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint hover:text-amber transition-colors"
        >
          {t.footer.backToTop}
          <ArrowUp size={13} />
        </button>
      </div>
    </footer>
  )
}
