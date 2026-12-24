export type Lang = 'en' | 'fr'

export interface Content {
  meta: {
    langLabel: string
  }
  nav: {
    home: string
    about: string
    expertise: string
    projects: string
    lab: string
    experience: string
    contact: string
  }
  loading: {
    line1: string
    line2: string
    line3: string
    ready: string
  }
  cursor: {
    view: string
  }
  hero: {
    role: string
    location: string
    headline: string
    tags: string[]
    body: string
    ctaProjects: string
    ctaCv: string
    ctaLab: string
    hudTitle: string
    hudNote: string
    hud: { label: string; unit: string }[]
    scroll: string
  }
  about: {
    eyebrow: string
    title: string
    bio: string[]
    stats: { value: string; label: string }[]
    languages: { label: string; items: { name: string; level: string }[] }
  }
  expertise: {
    eyebrow: string
    title: string
    intro: string
    items: { index: string; title: string; summary: string; detail: string }[]
  }
  projects: {
    eyebrow: string
    title: string
    intro: string
    viewProject: string
    openLabel: string
    closeLabel: string
    stageLabels: {
      context: string
      problem: string
      approach: string
      tech: string
      implementation: string
      results: string
      lessons: string
    }
    statusLabels: Record<string, string>
  }
  lab: {
    eyebrow: string
    title: string
    intro: string
    simulatedBadge: string
    statusNormal: string
    statusWarning: string
    metrics: { key: string; label: string; unit: string }[]
    logTitle: string
    alarmToggleOn: string
    alarmToggleOff: string
    alarmMessage: string
  }
  techStack: {
    eyebrow: string
    title: string
    intro: string
    groups: { key: string; label: string }[]
  }
  experience: {
    eyebrow: string
    title: string
    educationLabel: string
    experienceLabel: string
    present: string
  }
  certifications: {
    eyebrow: string
    title: string
    intro: string
  }
  cv: {
    eyebrow: string
    title: string
    body: string
    download: string
    view: string
    linkedin: string
  }
  contact: {
    eyebrow: string
    title: string
    body: string
    formName: string
    formEmail: string
    formSubject: string
    formMessage: string
    formSend: string
    formSending: string
    formSent: string
    formError: string
    channelsTitle: string
    location: string
  }
  footer: {
    role: string
    rights: string
    backToTop: string
  }
}

const en: Content = {
  meta: { langLabel: 'FR' },
  nav: {
    home: 'Home',
    about: 'About',
    expertise: 'Expertise',
    projects: 'Projects',
    lab: 'Lab',
    experience: 'Experience',
    contact: 'Contact',
  },
  loading: {
    line1: 'Loading 3D environment',
    line2: 'Loading data module',
    line3: 'Loading projects',
    ready: 'System ready',
  },
  cursor: { view: 'View' },
  hero: {
    role: 'Ventilation Officer · Kamoa Copper SA',
    location: 'Kolwezi, DR Congo',
    headline: 'Electromechanical Engineer',
    tags: ['Mining', 'Mine Ventilation', 'Industrial Digitalization', 'IIoT'],
    body:
      'I work on the machines that keep underground air moving, and the software that watches over them — turning ventilation and hygiene data into something a shift supervisor can act on.',
    ctaProjects: 'View my projects',
    ctaCv: 'Download CV',
    ctaLab: 'Explore the engineering lab',
    hudTitle: 'Live telemetry',
    hudNote: 'Simulated demo feed',
    hud: [
      { label: 'Airflow', unit: 'm³/s' },
      { label: 'Pressure', unit: 'Pa' },
      { label: 'Temperature', unit: '°C' },
      { label: 'System', unit: '' },
    ],
    scroll: 'Scroll',
  },
  about: {
    eyebrow: 'About',
    title: 'Engineering with purpose',
    bio: [
      "I'm an electromechanical engineer and Ventilation Officer at the Kamoa-Kakula copper complex, where I work on underground ventilation and occupational hygiene, in the Lualaba province of the DR Congo.",
      'My work sits between two worlds: the physical one — fans, ducts, instruments, calibration — and the digital one — the dashboards, data models and IIoT architectures I build to make that field data legible before it turns into a decision.',
      "Outside of my day-to-day role, I keep building: a real-time monitoring platform, a ventilation analytics model, and small tools that make my own learning and interview prep faster. I'm also interested in what a Congolese engineering identity looks like when it's built across both trades.",
    ],
    stats: [
      { value: 'Bac+5', label: 'Electromechanical Engineering' },
      { value: 'Kamoa-Kakula', label: 'Underground mining environment' },
      { value: 'Modbus / MQTT', label: 'Industrial connectivity' },
      { value: 'Power BI / Python', label: 'Data & monitoring' },
    ],
    languages: {
      label: 'Languages',
      items: [
        { name: 'French', level: 'Native' },
        { name: 'English', level: 'Bilingual' },
        { name: 'Swahili', level: 'Native' },
      ],
    },
  },
  expertise: {
    eyebrow: 'Expertise',
    title: 'Six working modules',
    intro:
      'Explore each module to see how it plays out in practice — each one connects back to real work at Kamoa-Kakula or a project below.',
    items: [
      {
        index: '01',
        title: 'Electromechanical Engineering',
        summary: 'Maintenance and reliability of heavy industrial equipment.',
        detail:
          'Preventive and corrective maintenance scheduling for mobile cranes and forklifts, predictive maintenance on copper-processing equipment, and CMMS/GMAO-based work order tracking at Kamoto Copper Company.',
      },
      {
        index: '02',
        title: 'Mine Ventilation',
        summary: 'Primary, auxiliary and booster fan networks underground.',
        detail:
          "Monitoring primary, auxiliary and booster fans across active headings, verifying airflow distribution against construction ventilation plans, and applying Atkinson's resistance law and Hardy-Cross balancing to network calculations in Ventsim.",
      },
      {
        index: '03',
        title: 'Industrial Maintenance',
        summary: 'Failure analysis and equipment availability KPIs.',
        detail:
          'Failure mode analysis, CMMS data consolidation, and maintenance planning reports aimed at reducing unplanned stoppages and improving equipment availability.',
      },
      {
        index: '04',
        title: 'Data Analytics',
        summary: 'Star-schema modelling and statistical validation.',
        detail:
          'Power BI star-schema models for ventilation and hygiene data, Python/Pandas for processing, and Minitab for statistical validation — Weibull and Pearson correlation analysis on airflow and temperature effects.',
      },
      {
        index: '05',
        title: 'IIoT & Industrial Communication',
        summary: 'Modbus, MQTT and IT/OT network design.',
        detail:
          'Designing the network architecture to connect underground instruments to a monitoring platform: Modbus for legacy devices, MQTT for event-driven data, a FastAPI backend, and a segmented IT/OT boundary.',
      },
      {
        index: '06',
        title: 'Industrial Digitalization',
        summary: 'Turning static exports into live decision support.',
        detail:
          'Building VentDash — a real-time ventilation dashboard with a configurable performance-viability engine — from Ventsim exports and simulated sensor feeds toward a live production system.',
      },
    ],
  },
  projects: {
    eyebrow: 'Selected work',
    title: 'Engineering projects',
    intro:
      'Six pieces of work spanning the site floor and the data layer above it — some shipped, some still in progress.',
    viewProject: 'Open case study',
    openLabel: 'Close',
    closeLabel: 'Close',
    stageLabels: {
      context: 'Context',
      problem: 'Problem',
      approach: 'Engineering approach',
      tech: 'Technologies',
      implementation: 'Implementation',
      results: 'Results',
      lessons: 'Lessons learned',
    },
    statusLabels: {
      ongoing: 'Ongoing',
      complete: 'Complete',
      design: 'Design stage',
    },
  },
  lab: {
    eyebrow: 'Engineering Lab',
    title: 'A live-looking monitoring bench',
    intro:
      "A small slice of what VentDash's interface feels like — values below are simulated, not a live feed from site.",
    simulatedBadge: 'Simulated telemetry · demonstration only',
    statusNormal: 'Normal',
    statusWarning: 'Attention',
    metrics: [
      { key: 'airflow', label: 'Airflow', unit: 'm³/s' },
      { key: 'pressure', label: 'Pressure', unit: 'Pa' },
      { key: 'temp', label: 'Temperature', unit: '°C' },
      { key: 'o2', label: 'O₂', unit: '%' },
      { key: 'co', label: 'CO', unit: 'ppm' },
      { key: 'dust', label: 'Dust (DPM)', unit: 'µg/m³' },
    ],
    logTitle: 'Event log',
    alarmToggleOn: 'Simulate alarm',
    alarmToggleOff: 'Clear alarm',
    alarmMessage: 'CO threshold exceeded on heading 4 — simulated event',
  },
  techStack: {
    eyebrow: 'Tools',
    title: 'The working stack',
    intro: 'Grouped by where each tool actually earns its place.',
    groups: [
      { key: 'engineering', label: 'Engineering' },
      { key: 'data', label: 'Data' },
      { key: 'iiot', label: 'IIoT' },
      { key: 'software', label: 'Software' },
    ],
  },
  experience: {
    eyebrow: 'Path',
    title: 'Education & experience',
    educationLabel: 'Education',
    experienceLabel: 'Professional experience',
    present: 'Present',
  },
  certifications: {
    eyebrow: 'Training',
    title: 'Certifications & training',
    intro:
      'Focused, applied training completed alongside fieldwork — not a substitute for it.',
  },
  cv: {
    eyebrow: 'Résumé',
    title: 'Engineer, ready for the next challenge',
    body:
      "The full CV — experience, education, skills and languages — as a single PDF. No portfolio gloss, just the record.",
    download: 'Download CV',
    view: 'View CV',
    linkedin: 'Open LinkedIn',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something industrial",
    body:
      'Open to opportunities in mining, ventilation, industrial maintenance, digitalization and IIoT — in the DRC copper belt or beyond.',
    formName: 'Name',
    formEmail: 'Email',
    formSubject: 'Subject',
    formMessage: 'Message',
    formSend: 'Send message',
    formSending: 'Opening your mail client…',
    formSent: 'Ready to send — check your mail app.',
    formError: 'Please fill in every field with a valid email.',
    channelsTitle: 'Direct channels',
    location: 'Kolwezi, Lualaba Province, DR Congo',
  },
  footer: {
    role: 'Ventilation Officer, Kamoa-Kakula — Electromechanical Engineer',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

const fr: Content = {
  meta: { langLabel: 'EN' },
  nav: {
    home: 'Accueil',
    about: 'Profil',
    expertise: 'Expertise',
    projects: 'Projets',
    lab: 'Labo',
    experience: 'Parcours',
    contact: 'Contact',
  },
  loading: {
    line1: "Chargement de l'environnement 3D",
    line2: 'Chargement du module de données',
    line3: 'Chargement des projets',
    ready: 'Système prêt',
  },
  cursor: { view: 'Voir' },
  hero: {
    role: 'Ventilation Officer · Kamoa Copper SA',
    location: 'Kolwezi, RD Congo',
    headline: 'Ingénieur Électromécanicien',
    tags: ['Mines', 'Ventilation minière', 'Digitalisation industrielle', 'IIoT'],
    body:
      "Je travaille sur les machines qui font circuler l'air en souterrain, et sur les logiciels qui les surveillent — pour transformer les données de ventilation et d'hygiène en décisions concrètes sur le terrain.",
    ctaProjects: 'Voir mes projets',
    ctaCv: 'Télécharger le CV',
    ctaLab: 'Explorer le laboratoire technique',
    hudTitle: 'Télémétrie en direct',
    hudNote: 'Flux de démonstration simulé',
    hud: [
      { label: 'Débit d\'air', unit: 'm³/s' },
      { label: 'Pression', unit: 'Pa' },
      { label: 'Température', unit: '°C' },
      { label: 'Système', unit: '' },
    ],
    scroll: 'Défiler',
  },
  about: {
    eyebrow: 'Profil',
    title: 'Une ingénierie qui a un sens',
    bio: [
      "Je suis ingénieur électromécanicien et Ventilation Officer au complexe cuprifère de Kamoa-Kakula, où je travaille sur la ventilation souterraine et l'hygiène du travail, dans la province du Lualaba, en RD Congo.",
      "Mon travail se situe entre deux mondes : le monde physique — ventilateurs, gaines, instruments, étalonnage — et le monde numérique — les tableaux de bord, les modèles de données et les architectures IIoT que je construis pour rendre ces données de terrain lisibles avant qu'elles ne deviennent une décision.",
      "En dehors de mon poste, je continue de construire : une plateforme de monitoring en temps réel, un modèle d'analyse de la ventilation, et de petits outils pour accélérer mon propre apprentissage. Je m'intéresse aussi à ce que peut être une identité d'ingénieur congolais construite entre ces deux mondes.",
    ],
    stats: [
      { value: 'Bac+5', label: 'Ingénierie électromécanique' },
      { value: 'Kamoa-Kakula', label: 'Environnement minier souterrain' },
      { value: 'Modbus / MQTT', label: 'Connectivité industrielle' },
      { value: 'Power BI / Python', label: 'Données & monitoring' },
    ],
    languages: {
      label: 'Langues',
      items: [
        { name: 'Français', level: 'Langue maternelle' },
        { name: 'Anglais', level: 'Bilingue' },
        { name: 'Swahili', level: 'Langue maternelle' },
      ],
    },
  },
  expertise: {
    eyebrow: 'Expertise',
    title: 'Six modules de travail',
    intro:
      'Parcourez chaque module pour voir comment il se traduit concrètement — chacun renvoie à un travail réel à Kamoa-Kakula ou à un projet ci-dessous.',
    items: [
      {
        index: '01',
        title: 'Ingénierie électromécanique',
        summary: "Maintenance et fiabilité des équipements industriels lourds.",
        detail:
          "Planification de la maintenance préventive et corrective d'une flotte de grues mobiles et de chariots élévateurs, maintenance prédictive sur des équipements de traitement du cuivre, et suivi des ordres de travail via GMAO chez Kamoto Copper Company.",
      },
      {
        index: '02',
        title: 'Ventilation minière',
        summary: "Réseaux de ventilateurs primaires, auxiliaires et boosters en souterrain.",
        detail:
          "Surveillance des ventilateurs primaires, auxiliaires et boosters sur l'ensemble des chantiers actifs, vérification de la distribution d'air par rapport aux plans de ventilation, et application de la loi d'Atkinson et de la méthode de Hardy-Cross aux calculs de réseau sous Ventsim.",
      },
      {
        index: '03',
        title: 'Maintenance industrielle',
        summary: "Analyse des pannes et indicateurs de disponibilité.",
        detail:
          "Analyse des modes de défaillance, consolidation des données GMAO, et rapports de planification de maintenance visant à réduire les arrêts non planifiés et améliorer la disponibilité des équipements.",
      },
      {
        index: '04',
        title: 'Analyse de données',
        summary: "Modélisation en schéma en étoile et validation statistique.",
        detail:
          "Modèles Power BI en schéma en étoile pour les données de ventilation et d'hygiène, traitement Python/Pandas, et validation statistique sous Minitab — analyses de Weibull et corrélations de Pearson sur les effets du débit d'air et de la température.",
      },
      {
        index: '05',
        title: 'IIoT & communication industrielle',
        summary: "Modbus, MQTT et conception de réseau IT/OT.",
        detail:
          "Conception de l'architecture réseau reliant les instruments souterrains à une plateforme de monitoring : Modbus pour les équipements existants, MQTT pour les données événementielles, un backend FastAPI, et une segmentation IT/OT.",
      },
      {
        index: '06',
        title: 'Digitalisation industrielle',
        summary: "Transformer des exports statiques en aide à la décision en direct.",
        detail:
          "Construction de VentDash — un tableau de bord de ventilation en temps réel doté d'un moteur configurable d'indice de viabilité de performance — à partir d'exports Ventsim et de flux simulés, vers un système de production.",
      },
    ],
  },
  projects: {
    eyebrow: 'Travaux sélectionnés',
    title: 'Projets d\'ingénierie',
    intro:
      'Six travaux à cheval entre le terrain et la couche de données qui le surplombe — certains livrés, d\'autres encore en cours.',
    viewProject: "Ouvrir l'étude de cas",
    openLabel: 'Fermer',
    closeLabel: 'Fermer',
    stageLabels: {
      context: 'Contexte',
      problem: 'Problème',
      approach: "Démarche d'ingénierie",
      tech: 'Technologies',
      implementation: 'Mise en œuvre',
      results: 'Résultats',
      lessons: 'Enseignements',
    },
    statusLabels: {
      ongoing: 'En cours',
      complete: 'Terminé',
      design: 'Phase de conception',
    },
  },
  lab: {
    eyebrow: 'Laboratoire',
    title: "Un banc de monitoring en apparence live",
    intro:
      "Un aperçu de ce à quoi ressemble l'interface de VentDash — les valeurs ci-dessous sont simulées, pas un flux réel du site.",
    simulatedBadge: 'Télémétrie simulée · démonstration uniquement',
    statusNormal: 'Normal',
    statusWarning: 'Attention',
    metrics: [
      { key: 'airflow', label: "Débit d'air", unit: 'm³/s' },
      { key: 'pressure', label: 'Pression', unit: 'Pa' },
      { key: 'temp', label: 'Température', unit: '°C' },
      { key: 'o2', label: 'O₂', unit: '%' },
      { key: 'co', label: 'CO', unit: 'ppm' },
      { key: 'dust', label: 'Poussières (DPM)', unit: 'µg/m³' },
    ],
    logTitle: 'Journal des événements',
    alarmToggleOn: 'Simuler une alarme',
    alarmToggleOff: "Effacer l'alarme",
    alarmMessage: 'Seuil de CO dépassé au chantier 4 — événement simulé',
  },
  techStack: {
    eyebrow: 'Outils',
    title: 'La pile technique',
    intro: 'Regroupés selon l\'endroit où chaque outil trouve réellement sa place.',
    groups: [
      { key: 'engineering', label: 'Ingénierie' },
      { key: 'data', label: 'Données' },
      { key: 'iiot', label: 'IIoT' },
      { key: 'software', label: 'Logiciel' },
    ],
  },
  experience: {
    eyebrow: 'Parcours',
    title: 'Formation & expérience',
    educationLabel: 'Formation',
    experienceLabel: 'Expérience professionnelle',
    present: 'Aujourd\'hui',
  },
  certifications: {
    eyebrow: 'Formation',
    title: 'Certifications & formation',
    intro:
      'Des formations ciblées et appliquées, suivies en parallèle du travail de terrain — pas à sa place.',
  },
  cv: {
    eyebrow: 'CV',
    title: 'Ingénieur, prêt pour le prochain défi',
    body:
      "Le CV complet — expérience, formation, compétences et langues — en un seul PDF. Sans habillage, juste le parcours.",
    download: 'Télécharger le CV',
    view: 'Voir le CV',
    linkedin: 'Ouvrir LinkedIn',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Construisons quelque chose d\'industriel',
    body:
      "Ouvert aux opportunités dans les mines, la ventilation, la maintenance industrielle, la digitalisation et l'IIoT — dans le Copperbelt congolais ou ailleurs.",
    formName: 'Nom',
    formEmail: 'Email',
    formSubject: 'Sujet',
    formMessage: 'Message',
    formSend: 'Envoyer le message',
    formSending: 'Ouverture de votre messagerie…',
    formSent: 'Prêt à envoyer — vérifiez votre application mail.',
    formError: 'Merci de remplir tous les champs avec un email valide.',
    channelsTitle: 'Canaux directs',
    location: 'Kolwezi, Province du Lualaba, RD Congo',
  },
  footer: {
    role: 'Ventilation Officer, Kamoa-Kakula — Ingénieur Électromécanicien',
    rights: 'Tous droits réservés.',
    backToTop: 'Retour en haut',
  },
}

export const translations: Record<Lang, Content> = { en, fr }
