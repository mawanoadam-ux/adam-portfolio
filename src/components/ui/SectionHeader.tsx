import { motion } from 'framer-motion'

export default function SectionHeader({
  index,
  eyebrow,
  title,
  intro,
  align = 'left',
}: {
  index: string
  eyebrow: string
  title: string
  intro?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-amber uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="text-ink-faint">SEC.{index}</span>
        <span className="h-px w-6 bg-line-soft" />
        <span>{eyebrow}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="mt-4 text-3xl sm:text-4xl md:text-5xl font-display font-medium text-ink leading-[1.1]"
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-4 text-ink-dim text-base sm:text-lg leading-relaxed"
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}
