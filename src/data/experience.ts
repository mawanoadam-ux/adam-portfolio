import type { Bi } from './projects'

export interface ExperienceEntry {
  id: string
  kind: 'education' | 'work'
  org: string
  role: Bi
  location: string
  period: string
  bullets: Bi[]
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'unikol',
    kind: 'education',
    org: 'University of Kolwezi — Polytechnic Faculty',
    role: {
      en: 'Master of Engineering — Electromechanical Engineering (Bac+5)',
      fr: "Master d'ingénieur — Électromécanique (Bac+5)",
    },
    location: 'Kolwezi, DRC',
    period: '2019 — 2025',
    bullets: [
      {
        en: 'Foundation degree (Bac+3) followed by a Master of Engineering in Electromechanical Engineering.',
        fr: 'Graduat (Bac+3) suivi d\'un Master d\'ingénieur en électromécanique.',
      },
      {
        en: 'Final-year thesis on integrated ventilation management at Kakula Mine, including a re-entry-time study built from real field data.',
        fr: "Travail de fin de cycle sur la gestion intégrée de la ventilation à la mine de Kakula, avec une étude du délai de réintégration bâtie sur des données de terrain réelles.",
      },
    ],
  },
  {
    id: 'kamoa-2026',
    kind: 'work',
    org: 'Kamoa Copper SA — Kamoa-Kakula Mining Complex, Kakula North',
    role: {
      en: 'Ventilation Officer',
      fr: 'Ventilation Officer',
    },
    location: 'Kakula North, DRC',
    period: 'Apr 2026 — present',
    bullets: [
      {
        en: 'Joined in April 2026 as a Ventilation & Occupational Hygiene Professional Intern; now serving as Ventilation Officer.',
        fr: "Arrivé en avril 2026 comme stagiaire professionnel Ventilation & Hygiène du Travail ; aujourd'hui Ventilation Officer.",
      },
      {
        en: 'Monitor primary, auxiliary and booster fans across all active headings.',
        fr: "Surveillance des ventilateurs primaires, auxiliaires et boosters sur l'ensemble des chantiers actifs.",
      },
      {
        en: 'Deploy and retrieve occupational hygiene sampling equipment for dust, gas and heat monitoring.',
        fr: "Déploiement et récupération des équipements d'échantillonnage d'hygiène du travail (poussières, gaz, chaleur).",
      },
      {
        en: 'Verify instrument calibration validity and escalate anomalies to the responsible engineer.',
        fr: "Vérification de la validité d'étalonnage des instruments et escalade des anomalies à l'ingénieur responsable.",
      },
      {
        en: 'Contribute to daily, weekly and monthly ventilation and occupational hygiene reports.',
        fr: "Contribution aux rapports quotidiens, hebdomadaires et mensuels de ventilation et d'hygiène du travail.",
      },
      {
        en: 'Follow up on construction ventilation plans on site to verify correct air distribution.',
        fr: "Suivi des plans de ventilation des chantiers en construction pour vérifier la bonne distribution de l'air.",
      },
    ],
  },
  {
    id: 'kcc-2',
    kind: 'work',
    org: 'Kamoto Copper Company (KCC) — Luilu Engineering',
    role: { en: 'Engineering Intern — 2nd placement', fr: 'Stagiaire ingénieur — 2ᵉ stage' },
    location: 'Kolwezi, DRC',
    period: 'Dec 2024 — Feb 2025',
    bullets: [
      {
        en: 'Applied predictive maintenance techniques to heavy industrial equipment in an active copper-processing environment.',
        fr: "Application de techniques de maintenance prédictive sur des équipements industriels lourds en environnement actif de traitement du cuivre.",
      },
      {
        en: 'Supported failure mode analysis and proposed long-term reliability improvements.',
        fr: "Contribution à l'analyse des modes de défaillance et propositions d'amélioration de la fiabilité à long terme.",
      },
      {
        en: 'Consolidated CMMS data into maintenance planning reports for engineering management.',
        fr: "Consolidation des données GMAO en rapports de planification de maintenance pour la direction technique.",
      },
    ],
  },
  {
    id: 'kcc-1',
    kind: 'work',
    org: 'Kamoto Copper Company (KCC) — Luilu Engineering',
    role: { en: 'Engineering Intern — 1st placement', fr: 'Stagiaire ingénieur — 1er stage' },
    location: 'Kolwezi, DRC',
    period: 'Jan 2023 — Apr 2023',
    bullets: [
      {
        en: 'Designed preventive and corrective maintenance schedules for a fleet of mobile cranes and industrial forklifts.',
        fr: "Conception de plannings de maintenance préventive et corrective pour une flotte de grues mobiles et de chariots élévateurs industriels.",
      },
      {
        en: 'Reduced unplanned stoppages by optimizing maintenance intervals and introducing availability KPIs.',
        fr: "Réduction des arrêts non planifiés par l'optimisation des intervalles de maintenance et l'introduction d'indicateurs de disponibilité.",
      },
      {
        en: 'Used CMMS for comprehensive intervention tracking and equipment performance reporting.',
        fr: "Utilisation de la GMAO pour le suivi complet des interventions et le reporting de performance des équipements.",
      },
    ],
  },
]
