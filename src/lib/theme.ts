// Single source of truth for colors consumed by three.js / canvas code,
// mirroring the CSS custom properties in src/index.css.
export const COLORS = {
  void: '#0a0b0d',
  panel: '#131518',
  panelRaised: '#1a1d22',
  line: '#262a30',
  ink: '#edebe4',
  inkDim: '#9a9da4',
  amber: '#f2a63a',
  amberDim: '#7a5a24',
  blue: '#3aa0e8',
  blueDim: '#244a63',
  green: '#4ade80',
  red: '#e8544a',
} as const

export type SectionAccent = 'amber' | 'blue' | 'green'

export const ACCENT_HEX: Record<SectionAccent, string> = {
  amber: COLORS.amber,
  blue: COLORS.blue,
  green: COLORS.green,
}
