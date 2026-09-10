import { useEffect, useRef, useState } from 'react'

export interface TelemetryConfig {
  key: string
  base: number
  variance: number
}

export function useSimulatedTelemetry(
  configs: TelemetryConfig[],
  options: { intervalMs?: number; enabled?: boolean } = {},
) {
  const { intervalMs = 1400, enabled = true } = options
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(configs.map((c) => [c.key, c.base])),
  )
  const configsRef = useRef(configs)
  useEffect(() => {
    configsRef.current = configs
  })

  useEffect(() => {
    if (!enabled) return
    const id = window.setInterval(() => {
      setValues((prev) => {
        const next: Record<string, number> = { ...prev }
        for (const c of configsRef.current) {
          const current = prev[c.key] ?? c.base
          const delta = (Math.random() - 0.5) * c.variance
          const pulled = current + delta + (c.base - current) * 0.1
          next[c.key] = pulled
        }
        return next
      })
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs, enabled])

  return values
}
