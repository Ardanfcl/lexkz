export type Screen = 'chat' | 'compliance' | 'graph'

export interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  content: string
  richContent?: RichContent
}

export interface RichContent {
  summary?: string
  citation?: { text: string; article: string; source: string }
  prosCons?: { pros: string[]; cons: string[] }
  affectedLaws?: AffectedLaw[]
  explainability?: string
  comparisonTable?: ComparisonRow[]
}

export interface AffectedLaw {
  name: string
  article: string
  relation: string
}

export interface ComparisonRow {
  country: string
  flag: string
  restriction: string
  year: number
  effect: string
  effectType: 'positive' | 'neutral' | 'warning'
}

export interface ComplianceFinding {
  id: string
  severity: 'critical' | 'warning' | 'ok'
  title: string
  description: string
  lawRef: string
  docSectionId: string
}

export interface DocSection {
  id: string
  title: string
  content: string
  highlight: 'red' | 'yellow' | 'none'
  note?: string
}

export interface GraphNode {
  id: number
  name: string
  short: string
  num: string
  year: number
  links: number
  amendments: number
  conflicts: number
  group: 'codex' | 'law'
  x?: number
  y?: number
  fx?: number | null
  fy?: number | null
}

export interface GraphLink {
  source: number | GraphNode
  target: number | GraphNode
  type: 'ref' | 'amend' | 'conflict'
}

export interface SourceData {
  title: string
  meta: string[]
  text: string
  related: string[]
}
