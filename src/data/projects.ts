export interface Bi {
  en: string
  fr: string
}

export type ProjectStatus = 'ongoing' | 'complete' | 'design'

export interface Project {
  id: string
  code: string
  title: string
  category: Bi
  period: string
  status: ProjectStatus
  summary: Bi
  tech: string[]
  metrics?: { label: string; value: string }[]
  detail: {
    context: Bi
    problem: Bi
    approach: Bi
    implementation: Bi
    results: Bi
    lessons: Bi
  }
}

export const projects: Project[] = [
  {
    id: 'ventdash',
    code: 'P01',
    title: 'VentDash Kamoa',
    category: { en: 'Industrial Digitalization', fr: 'Digitalisation industrielle' },
    period: '2026',
    status: 'ongoing',
    summary: {
      en: 'A Python/Dash platform turning underground ventilation exports into real-time dashboards and AI-assisted alerts.',
      fr: "Une plateforme Python/Dash qui transforme les exports de ventilation souterraine en tableaux de bord temps réel et en alertes assistées par IA.",
    },
    tech: ['Python', 'Plotly Dash', 'TimescaleDB', 'PostgreSQL', 'Docker', 'Claude API', "Africa's Talking", 'FastAPI', 'MQTT', 'Modbus'],
    metrics: [
      { label: 'Versions', value: 'v1 → v4' },
      { label: 'Cold start', value: '~5 min' },
    ],
    detail: {
      context: {
        en: 'Built for the Ventilation & Occupational Hygiene department at Kamoa-Kakula, where airflow and hygiene data lived across instruments, paper registers and Ventsim exports.',
        fr: "Construit pour le département Ventilation & Hygiène du Travail de Kamoa-Kakula, où les données de débit d'air et d'hygiène étaient dispersées entre instruments, registres papier et exports Ventsim.",
      },
      problem: {
        en: 'Fragmented data made it slow to spot anomalies or brief supervisors — everything was reconstructed by hand for each report.',
        fr: "Des données fragmentées rendaient lente la détection d'anomalies ou le briefing des superviseurs — tout était reconstruit à la main pour chaque rapport.",
      },
      approach: {
        en: 'A Plotly Dash front end over a TimescaleDB backend, a parser for Ventsim .txt network exports, an AI-assisted decision-support layer using the Claude API, and SMS alerting via Africa\'s Talking for teams without constant screen access.',
        fr: "Un front-end Plotly Dash adossé à une base TimescaleDB, un parseur pour les exports réseau Ventsim (.txt), une couche d'aide à la décision assistée par IA via l'API Claude, et des alertes SMS via Africa's Talking pour les équipes sans accès permanent à un écran.",
      },
      implementation: {
        en: 'Containerized with Docker across several iterations, plus a configurable "IVP" (Indice de Viabilité de Performance) engine that scores ventilation circuits instead of just displaying raw values. A companion network design — FastAPI, MQTT, Modbus, IT/OT segmentation — targets real sensor sources (GDI Sentinel, SmartIntelliSens) for the next version.',
        fr: "Containerisé avec Docker à travers plusieurs itérations, avec un moteur \"IVP\" (Indice de Viabilité de Performance) configurable qui note les circuits de ventilation plutôt que d'afficher de simples valeurs brutes. Une architecture réseau associée — FastAPI, MQTT, Modbus, segmentation IT/OT — vise l'intégration de sources capteurs réelles (GDI Sentinel, SmartIntelliSens) pour la prochaine version.",
      },
      results: {
        en: 'A working demonstrator that turns static Ventsim exports and simulated sensor feeds into live dashboards and alerts — the technical foundation for a future production rollout.',
        fr: "Un démonstrateur fonctionnel qui transforme des exports Ventsim statiques et des flux capteurs simulés en tableaux de bord et alertes en direct — la base technique d'un futur déploiement en production.",
      },
      lessons: {
        en: "Real integration exposed the friction a clean demo hides: restricted access to the site's MIMACS II system, UTF-8 encoding corruption from legacy exports, duplicate Dash callbacks, and a five-minute cold start still being trimmed down.",
        fr: "L'intégration réelle a révélé les frictions qu'une démo soignée ne montre pas : accès restreint au système MIMACS II du site, corruption d'encodage UTF-8 sur des exports anciens, callbacks Dash dupliqués, et un démarrage à froid de cinq minutes encore en cours de réduction.",
      },
    },
  },
  {
    id: 'powerbi',
    code: 'P02',
    title: 'Power BI — Ventilation & Hygiene Analytics',
    category: { en: 'Data Analytics', fr: 'Analyse de données' },
    period: '2026',
    status: 'ongoing',
    summary: {
      en: 'A full star-schema model for underground ventilation and industrial hygiene data, built for supervisors who live in Power BI rather than a web app.',
      fr: "Un modèle complet en schéma en étoile pour les données de ventilation souterraine et d'hygiène industrielle, pensé pour les superviseurs qui travaillent dans Power BI plutôt que dans une application web.",
    },
    tech: ['Power BI', 'DAX', 'Star schema modelling'],
    metrics: [
      { label: 'Fact tables', value: '5' },
      { label: 'Dimension tables', value: '11' },
      { label: 'Data window', value: 'May–Jul 2026' },
    ],
    detail: {
      context: {
        en: 'A companion analytics layer to VentDash, for a department where most reporting still happens in Excel and Power BI.',
        fr: "Une couche d'analyse complémentaire à VentDash, pour un département où l'essentiel du reporting se fait encore sous Excel et Power BI.",
      },
      problem: {
        en: 'Ventilation and hygiene records had no shared data model — relationships were rebuilt ad hoc for every report, and the .pbix file had accumulated broken links.',
        fr: "Les données de ventilation et d'hygiène n'avaient pas de modèle commun — les relations étaient reconstruites au cas par cas pour chaque rapport, et le fichier .pbix avait accumulé des liens rompus.",
      },
      approach: {
        en: 'Modelled a full star schema — 5 fact tables and 11 dimension tables — covering airflow, gas readings, hygiene sampling and instrument calibration.',
        fr: "Modélisation d'un schéma en étoile complet — 5 tables de faits et 11 tables de dimension — couvrant le débit d'air, les relevés de gaz, l'échantillonnage d'hygiène et l'étalonnage des instruments.",
      },
      implementation: {
        en: 'Populated with simulated data spanning May–July 2026 to validate the model before real feeds are wired in; traced and corrected broken relationships caused by duplicate tables and inconsistent key naming conventions.',
        fr: "Alimenté avec des données simulées couvrant mai–juillet 2026 pour valider le modèle avant le branchement de flux réels ; relations rompues diagnostiquées et corrigées, causées par des tables dupliquées et des conventions de nommage de clés incohérentes.",
      },
      results: {
        en: 'A reusable model ready to swap simulated data for live feeds without redesigning the report layer.',
        fr: "Un modèle réutilisable, prêt à remplacer les données simulées par des flux réels sans refonte de la couche de rapport.",
      },
      lessons: {
        en: 'Most of the effort was data-modelling discipline, not visuals — getting the grain of each fact table right before building a single chart.',
        fr: "L'essentiel de l'effort a porté sur la rigueur de modélisation, pas sur les visuels — définir le bon grain de chaque table de faits avant de construire le moindre graphique.",
      },
    },
  },
  {
    id: 'iiot-architecture',
    code: 'P03',
    title: 'Ventilation IIoT Network Architecture',
    category: { en: 'IIoT & Industrial Communication', fr: 'IIoT & communication industrielle' },
    period: '2026',
    status: 'design',
    summary: {
      en: "A network design connecting underground instruments to VentDash — the blueprint for the platform's next version.",
      fr: "Une conception réseau reliant les instruments souterrains à VentDash — le plan directeur de la prochaine version de la plateforme.",
    },
    tech: ['FastAPI', 'MQTT', 'Modbus RTU/TCP', 'REST API', 'IT/OT segmentation'],
    detail: {
      context: {
        en: 'To move VentDash from a demo fed by static exports toward one reading real underground instruments and future sensor platforms.',
        fr: "Faire évoluer VentDash d'une démo alimentée par des exports statiques vers une lecture réelle des instruments souterrains et de futures plateformes capteurs.",
      },
      problem: {
        en: "Underground ventilation instruments and sensor platforms (GDI Sentinel, SmartIntelliSens) speak industrial protocols, not web APIs, and sit on operational-technology networks that can't simply be opened to IT.",
        fr: "Les instruments de ventilation souterraine et les plateformes capteurs (GDI Sentinel, SmartIntelliSens) parlent des protocoles industriels et non des API web, et résident sur des réseaux OT qui ne peuvent être ouverts simplement vers l'IT.",
      },
      approach: {
        en: 'Designed the intranet architecture for a copper mine\'s ventilation network: a FastAPI backend, MQTT for event-driven sensor data, Modbus for legacy instrument communication, and a segmented IT/OT boundary.',
        fr: "Conception de l'architecture intranet pour le réseau de ventilation d'une mine de cuivre : un backend FastAPI, MQTT pour les données capteurs événementielles, Modbus pour la communication avec les instruments existants, et une frontière IT/OT segmentée.",
      },
      implementation: {
        en: 'Currently a design exercise rather than a deployed network — the blueprint the next VentDash version will be built against.',
        fr: "Actuellement un exercice de conception plutôt qu'un réseau déployé — le plan directeur sur lequel s'appuiera la prochaine version de VentDash.",
      },
      results: {
        en: 'A concrete integration plan for Ventsim, GDI Sentinel and SmartIntelliSens data sources into a single pipeline.',
        fr: "Un plan d'intégration concret pour faire converger Ventsim, GDI Sentinel et SmartIntelliSens dans un pipeline unique.",
      },
      lessons: {
        en: 'IIoT integration in mining is as much about network segmentation and protocol translation as it is about dashboards.',
        fr: "L'intégration IIoT en milieu minier relève autant de la segmentation réseau et de la traduction de protocoles que des tableaux de bord.",
      },
    },
  },
  {
    id: 'cat3516e',
    code: 'P04',
    title: 'CAT 3516E — Altitude & Diesel Performance',
    category: { en: 'Engineering Simulation', fr: 'Simulation d\'ingénierie' },
    period: '2025 — 2026',
    status: 'complete',
    summary: {
      en: 'A 3D thermodynamic simulation modelling how altitude derates a Caterpillar 3516E diesel engine at Kolwezi conditions.',
      fr: "Une simulation thermodynamique 3D modélisant l'effet de l'altitude sur le déclassement d'un moteur diesel Caterpillar 3516E dans les conditions de Kolwezi.",
    },
    tech: ['Python', 'Matplotlib', 'Thermodynamic modelling'],
    metrics: [
      { label: 'Sea level', value: '~1,650 kW' },
      { label: 'Kolwezi altitude', value: '~1,632 kW' },
    ],
    detail: {
      context: {
        en: "A personal research project on how altitude affects large diesel engines used on mining equipment around Kolwezi.",
        fr: "Un projet de recherche personnel sur l'effet de l'altitude sur les gros moteurs diesel équipant les engins miniers autour de Kolwezi.",
      },
      problem: {
        en: 'Manufacturer power curves are rated at sea level, but Kolwezi sits at altitude, where lower air density reduces the mass of air available for combustion.',
        fr: "Les courbes de puissance constructeur sont données au niveau de la mer, alors que Kolwezi est en altitude, où une densité d'air plus faible réduit la masse d'air disponible pour la combustion.",
      },
      approach: {
        en: 'Built a 3D thermodynamic model in Python covering air density, filling ratio and mean effective pressure (PME) across altitude, and plotted the resulting derating curve with Matplotlib.',
        fr: "Construction d'un modèle thermodynamique 3D en Python couvrant la densité de l'air, le taux de remplissage et la pression moyenne effective (PME) en fonction de l'altitude, avec traçage de la courbe de déclassement sous Matplotlib.",
      },
      implementation: {
        en: 'Compared the modelled shaft power at sea level against Kolwezi-altitude conditions.',
        fr: "Comparaison de la puissance à l'arbre modélisée au niveau de la mer et dans les conditions d'altitude de Kolwezi.",
      },
      results: {
        en: 'Illustrative model output: rated power around 1,650 kW at sea level, dropping to roughly 1,632 kW at Kolwezi\'s altitude — modest in percentage terms, but material at the margins a mining fleet operates on.',
        fr: "Résultat illustratif du modèle : puissance nominale d'environ 1 650 kW au niveau de la mer, chutant à environ 1 632 kW à l'altitude de Kolwezi — modeste en pourcentage, mais significatif aux marges d'exploitation d'une flotte minière.",
      },
      lessons: {
        en: 'Altitude derating on this engine family is modest but real — the interesting part was building intuition for where the sensitivity actually lives (filling ratio, not just ambient temperature).',
        fr: "Le déclassement à l'altitude sur cette famille de moteurs est modeste mais réel — l'intérêt a surtout été de comprendre où se situe vraiment la sensibilité (le taux de remplissage, pas seulement la température ambiante).",
      },
    },
  },
  {
    id: 'ventsim-tfc',
    code: 'P05',
    title: 'Ventsim & Re-entry Time Studies',
    category: { en: 'Mine Ventilation', fr: 'Ventilation minière' },
    period: '2025 — 2026',
    status: 'complete',
    summary: {
      en: 'Final-year thesis work on integrated ventilation management at Kakula Mine, including a field-data-driven re-entry-time calculator.',
      fr: "Travail de fin de cycle sur la gestion intégrée de la ventilation à la mine de Kakula, incluant un calculateur de délai de réintégration basé sur des données de terrain.",
    },
    tech: ['Ventsim', 'Excel', "Atkinson's law", 'Hardy-Cross balancing'],
    metrics: [{ label: 'Re-entry calculations', value: '8' }],
    detail: {
      context: {
        en: 'A TFC (final-year thesis) chapter on integrated ventilation management at Kakula Mine.',
        fr: "Un chapitre de TFC (travail de fin de cycle) sur la gestion intégrée de la ventilation à la mine de Kakula.",
      },
      problem: {
        en: "Re-entry time after blasting is a safety-critical number that's often estimated rather than calculated from field data.",
        fr: "Le délai de réintégration après un tir de mine est une donnée critique pour la sécurité, souvent estimée plutôt que calculée à partir de données de terrain.",
      },
      approach: {
        en: "Ran Ventsim simulation exercises on the mine's ventilation network and built a re-entry-time chapter around eight calculations using real field data from Kakula Sud.",
        fr: "Réalisation d'exercices de simulation Ventsim sur le réseau de ventilation de la mine et construction d'un chapitre sur le délai de réintégration autour de huit calculs à partir de données de terrain réelles de Kakula Sud.",
      },
      implementation: {
        en: "Packaged the method as a structured Excel calculator with auto-updating charts, so the calculation doesn't have to be redone by hand each time.",
        fr: "Méthode formalisée dans un calculateur Excel structuré avec graphiques à mise à jour automatique, pour ne plus refaire le calcul manuellement à chaque fois.",
      },
      results: {
        en: 'A reusable calculator and a thesis chapter grounded in real Kakula Sud field data rather than rule-of-thumb estimates.',
        fr: "Un calculateur réutilisable et un chapitre de thèse ancré dans des données de terrain réelles de Kakula Sud plutôt que dans des règles empiriques.",
      },
      lessons: {
        en: "Academic ventilation theory — Atkinson's law, Hardy-Cross — only becomes useful once it's forced through a real network's numbers.",
        fr: "La théorie académique de la ventilation — loi d'Atkinson, méthode de Hardy-Cross — ne devient utile qu'une fois confrontée aux chiffres d'un réseau réel.",
      },
    },
  },
  {
    id: 'ventilation-academy',
    code: 'P06',
    title: 'Kamoa Ventilation Academy',
    category: { en: 'Learning Tool', fr: 'Outil pédagogique' },
    period: '2026',
    status: 'complete',
    summary: {
      en: 'A standalone, fully offline training platform built to prepare for technical ventilation interviews.',
      fr: "Une plateforme de formation autonome et entièrement hors ligne, conçue pour préparer des entretiens techniques en ventilation.",
    },
    tech: ['Offline-first training platform'],
    detail: {
      context: {
        en: 'Built while preparing for the technical interview for the Assistant, Ventilation & Occupational Hygiene role at Kamoa.',
        fr: "Construite en préparation de l'entretien technique pour le poste d'Assistant Ventilation & Hygiène du Travail chez Kamoa.",
      },
      problem: {
        en: 'Needed a structured way to drill ventilation and occupational-hygiene knowledge without depending on a live connection underground or at home.',
        fr: "Besoin d'une méthode structurée pour réviser les connaissances de ventilation et d'hygiène du travail sans dépendre d'une connexion internet, en souterrain comme à la maison.",
      },
      approach: {
        en: 'Built a standalone, fully offline platform covering the technical material the interview would test.',
        fr: "Construction d'une plateforme autonome et entièrement hors ligne couvrant les matières techniques évaluées lors de l'entretien.",
      },
      implementation: {
        en: 'Self-contained — no server and no connectivity required, usable anywhere.',
        fr: "Autonome — sans serveur ni connexion requise, utilisable n'importe où.",
      },
      results: {
        en: 'Used as a personal interview-preparation tool for the ASS054 application.',
        fr: "Utilisée comme outil personnel de préparation à l'entretien pour la candidature ASS054.",
      },
      lessons: {
        en: 'Sometimes the fastest way to learn a domain cold is to build the tool that teaches it.',
        fr: "Parfois, la façon la plus rapide de maîtriser un domaine à froid est de construire l'outil qui l'enseigne.",
      },
    },
  },
]
