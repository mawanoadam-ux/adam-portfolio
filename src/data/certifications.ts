import type { Bi } from './projects'

export interface Certification {
  id: string
  name: Bi
  focus: Bi
}

export const certifications: Certification[] = [
  {
    id: 'msoffice',
    name: { en: 'Microsoft Office — Applied Training', fr: 'Microsoft Office — Formation appliquée' },
    focus: {
      en: 'Data analysis, dashboards and technical reporting.',
      fr: 'Analyse de données, tableaux de bord et rapports techniques.',
    },
  },
  {
    id: 'cmms',
    name: { en: 'CMMS / GMAO', fr: 'GMAO / CMMS' },
    focus: {
      en: 'Asset lifecycle and work order management.',
      fr: 'Gestion du cycle de vie des actifs et des ordres de travail.',
    },
  },
  {
    id: 'hse',
    name: { en: 'Mining Site HSE Awareness', fr: 'Sensibilisation HSE en site minier' },
    focus: {
      en: 'Hazard identification and risk assessment.',
      fr: 'Identification des dangers et évaluation des risques.',
    },
  },
]
