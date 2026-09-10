import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Mail, ExternalLink, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'

const EMAIL = 'adamawano28@gmail.com'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const update =
    (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const { name, email, subject, message } = form
    if (!name.trim() || !EMAIL_RE.test(email) || !subject.trim() || !message.trim()) {
      setStatus('error')
      return
    }
    setStatus('sending')

    // -----------------------------------------------------------------
    // No backend is wired up yet. As a working fallback, this opens the
    // visitor's own mail client with the message pre-filled. To send
    // messages server-side instead (e.g. via Formspree, EmailJS, or a
    // custom API), replace the block below with something like:
    //
    //   await fetch('https://your-api.example.com/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(form),
    //   })
    // -----------------------------------------------------------------
    const body = `${message}\n\n— ${name} (${email})`
    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.setTimeout(() => {
      window.location.href = mailto
      setStatus('sent')
    }, 350)
  }

  const channels = [
    { icon: Mail, label: EMAIL, href: `mailto:${EMAIL}` },
    {
      icon: ExternalLink,
      label: 'linkedin.com/in/adam-mawano-428700225',
      href: 'https://www.linkedin.com/in/adam-mawano-428700225/',
    },
    { icon: ExternalLink, label: 'instagram.com/mawano_adam', href: 'https://instagram.com/mawano_adam' },
  ]

  return (
    <Section id="contact" className="py-24 sm:py-32 tech-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="09"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          intro={t.contact.body}
        />

        <div className="mt-14 grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-ink-faint mb-4">
              {t.contact.channelsTitle}
            </div>
            <div className="space-y-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-ink-dim hover:text-amber transition-colors text-sm sm:text-base border-b border-line-soft pb-3"
                >
                  <c.icon size={16} className="text-ink-faint shrink-0" />
                  {c.label}
                </a>
              ))}
              <div className="flex items-center gap-3 text-ink-dim text-sm sm:text-base pt-1">
                <MapPin size={16} className="text-ink-faint shrink-0" />
                {t.contact.location}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label={t.contact.formName} value={form.name} onChange={update('name')} />
              <Field
                label={t.contact.formEmail}
                type="email"
                value={form.email}
                onChange={update('email')}
              />
            </div>
            <Field label={t.contact.formSubject} value={form.subject} onChange={update('subject')} />
            <Field
              label={t.contact.formMessage}
              as="textarea"
              rows={5}
              value={form.message}
              onChange={update('message')}
            />

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 bg-amber text-void font-medium px-6 py-3.5 text-sm tracking-wide hover:bg-ink transition-colors disabled:opacity-60"
              >
                <Send size={15} />
                {status === 'sending' ? t.contact.formSending : t.contact.formSend}
              </button>
              {status === 'sent' && <span className="text-green text-sm">{t.contact.formSent}</span>}
              {status === 'error' && <span className="text-red text-sm">{t.contact.formError}</span>}
            </div>
          </form>
        </div>
      </div>
    </Section>
  )
}

function Field({
  label,
  as = 'input',
  type = 'text',
  rows,
  value,
  onChange,
}: {
  label: string
  as?: 'input' | 'textarea'
  type?: string
  rows?: number
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}) {
  const id = `field-${label.replace(/\s+/g, '-').toLowerCase()}`
  const commonClass =
    'w-full bg-transparent border border-line focus:border-amber outline-none px-4 py-3 text-ink placeholder:text-ink-faint text-sm transition-colors'
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-1.5"
      >
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea id={id} rows={rows} value={value} onChange={onChange} className={commonClass} />
      ) : (
        <input id={id} type={type} value={value} onChange={onChange} className={commonClass} />
      )}
    </div>
  )
}
