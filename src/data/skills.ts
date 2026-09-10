export type SkillGroup = 'engineering' | 'data' | 'iiot' | 'software'

export interface SkillNode {
  id: string
  label: string
  group: SkillGroup
}

export const skills: SkillNode[] = [
  // Engineering
  { id: 'electromech', label: 'Electromechanical Engineering', group: 'engineering' },
  { id: 'ventilation', label: 'Mine Ventilation', group: 'engineering' },
  { id: 'ventsim', label: 'Ventsim', group: 'engineering' },
  { id: 'cmms', label: 'CMMS / GMAO', group: 'engineering' },

  // Data
  { id: 'python', label: 'Python', group: 'data' },
  { id: 'pandas', label: 'Pandas', group: 'data' },
  { id: 'powerbi', label: 'Power BI', group: 'data' },
  { id: 'sql', label: 'SQL / PostgreSQL', group: 'data' },
  { id: 'timescale', label: 'TimescaleDB', group: 'data' },
  { id: 'minitab', label: 'Minitab', group: 'data' },

  // IIoT
  { id: 'modbus-rtu', label: 'Modbus RTU', group: 'iiot' },
  { id: 'modbus-tcp', label: 'Modbus TCP', group: 'iiot' },
  { id: 'mqtt', label: 'MQTT', group: 'iiot' },
  { id: 'rest', label: 'REST API', group: 'iiot' },
  { id: 'fastapi', label: 'FastAPI', group: 'iiot' },

  // Software
  { id: 'react', label: 'React', group: 'software' },
  { id: 'typescript', label: 'TypeScript', group: 'software' },
  { id: 'threejs', label: 'Three.js', group: 'software' },
  { id: 'git', label: 'Git', group: 'software' },
]
