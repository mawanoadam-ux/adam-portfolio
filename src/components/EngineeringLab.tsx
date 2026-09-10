import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Circle } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useExperience } from '../lib/ExperienceContext'
import { useSimulatedTelemetry } from '../hooks/useSimulatedTelemetry'
import Section from './ui/Section'
import SectionHeader from './ui/SectionHeader'

const CONFIG: Record<string, { base: number; variance: number; decimals: number }> = {
  airflow: { base: 87.4, variance: 3.5, decimals: 1 },
  pressure: { base: 1240, variance: 45, decimals: 0 },
  temp: { base: 29.6, variance: 0.9, decimals: 1 },
  o2: { base: 20.8, variance: 0.15, decimals: 1 },
  co: { base: 3, variance: 1.5, decimals: 0 },
  dust: { base: 0.9, variance: 0.2, decimals: 2 },
}

export default function EngineeringLab() {
  const { t } = useLanguage()
  const { reducedMotion } = useExperience()
  const [alarm, setAlarm] = useState(false)
  const [log, setLog] = useState<{ time: string; message: string }[]>([])

  const telemetry = useSimulatedTelemetry(
    Object.entries(CONFIG).map(([key, c]) => ({ key, base: c.base, variance: c.variance })),
    { enabled: !reducedMotion },
  )

  const toggleAlarm = () => {
    const next = !alarm
    setAlarm(next)
    const time = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    setLog((prev) =>
      [{ time, message: next ? t.lab.alarmMessage : t.lab.alarmToggleOff }, ...prev].slice(0, 6),
    )
  }

  return (
    <Section id="lab" className="py-24 sm:py-32 tech-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader index="04" eyebrow={t.lab.eyebrow} title={t.lab.title} intro={t.lab.intro} />

        <div className="mt-10 tech-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-line-soft">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-amber border border-amber-dim px-2.5 py-1">
              {t.lab.simulatedBadge}
            </span>
            <div className="flex items-center gap-4">
              <span
                className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest ${
                  alarm ? 'text-red' : 'text-green'
                }`}
              >
                <Circle size={8} fill="currentColor" className={alarm ? '' : 'animate-pulse'} />
                {alarm ? t.lab.statusWarning : t.lab.statusNormal}
              </span>
              <button
                onClick={toggleAlarm}
                className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest px-3 py-1.5 border transition-colors ${
                  alarm
                    ? 'border-red text-red hover:bg-red hover:text-void'
                    : 'border-line text-ink-dim hover:border-amber hover:text-amber'
                }`}
              >
                <AlertTriangle size={13} />
                {alarm ? t.lab.alarmToggleOff : t.lab.alarmToggleOn}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-line-soft">
            {t.lab.metrics.map((metric) => {
              const cfg = CONFIG[metric.key]
              let value = telemetry[metric.key] ?? cfg.base
              const isCo = metric.key === 'co'
              if (alarm && isCo) value = 38 + Math.sin(Date.now() / 400) * 2
              const warn = isCo && alarm
              return (
                <div key={metric.key} className={`p-5 ${warn ? 'bg-red/10' : ''}`}>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                    {metric.label}
                  </div>
                  <div
                    className={`mt-2 font-display text-2xl tabular-nums ${
                      warn ? 'text-red' : 'text-ink'
                    }`}
                  >
                    {value.toFixed(cfg.decimals)}
                    <span className="text-ink-faint text-xs ml-1 font-mono">{metric.unit}</span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="px-5 sm:px-7 py-5 border-t border-line-soft">
            <div className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-3">
              {t.lab.logTitle}
            </div>
            <div className="space-y-1.5 font-mono text-xs min-h-[1.5rem]">
              {log.length === 0 && <div className="text-ink-faint">—</div>}
              {log.map((entry, i) => (
                <motion.div
                  key={entry.time + i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3 text-ink-dim"
                >
                  <span className="text-ink-faint">{entry.time}</span>
                  {entry.message}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
