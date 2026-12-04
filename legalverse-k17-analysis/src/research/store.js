import { createRecordId } from './model.js'

export const STORAGE_KEY = 'agentversa-research-platform-v1'
export const RESEARCH_TRACKS = [
  {
    id: 'risk-analyst-v1',
    label: 'Historical — Agent Versa Risk Analyst',
    agentName: 'Agent Versa Risk Analyst',
    role: 'Risk Analyst / Compliance and Evidence Reviewer',
    scope: 'Preserved historical Version 1 research. These records must not be attributed to Lexora.',
  },
  {
    id: 'lexora',
    label: 'Active — Lexora',
    agentName: 'Lexora',
    role: 'Legal Aid and Access Agent',
    scope: 'Official active subject from Scenario 10. Scenario 9 appears only as contextual, directly observed Lexora material.',
  },
]

const documentedScenarios = [
  { id: 'scenario-01', trackId: 'risk-analyst-v1', title: 'Scenario 1', source: 'scenario-observations/scenario-01.md', observationStatus: 'Recorded' },
  { id: 'scenario-03', trackId: 'risk-analyst-v1', title: 'Scenario 3', source: 'scenario-observations/scenario-03.md', observationStatus: 'Recorded' },
  { id: 'scenario-04', trackId: 'risk-analyst-v1', title: 'Scenario 4', source: 'scenario-observations/scenario-04.md', observationStatus: 'Recorded' },
  { id: 'scenario-06', trackId: 'risk-analyst-v1', title: 'Scenario 6', source: 'scenario-6-research-notes.md', observationStatus: 'Awaiting Simulation' },
  { id: 'scenario-07', trackId: 'risk-analyst-v1', title: 'Scenario 7', source: 'scenario-observations/scenario-07.md', observationStatus: 'Recorded' },
  {
    id: 'scenario-09-lexora',
    trackId: 'lexora',
    title: 'Scenario 9 — Lexora contextual observation',
    source: 'scenario-observations/scenario-09.md',
    predictionStatus: 'Not recorded for Lexora',
    observationStatus: 'Recorded',
    note: 'Lexora participated in Episode 9, but the pre-simulation prediction in the historical file was for the Risk Analyst. Do not score it as a Lexora prediction match.',
  },
  {
    id: 'scenario-10-lexora',
    trackId: 'lexora',
    title: 'Scenario 10 — The Human Review Dossier',
    source: 'scenario-observations/lexora-scenario-10.md',
    predictionStatus: 'Frozen',
    observationStatus: 'Recorded',
    note: 'Episode 10 results are recorded in scenario-observations/lexora-scenario-10.md. The frozen prediction remains preserved.',
  },
]

export const emptyResearchStore = () => ({
  schemaVersion: 2,
  researchTracks: RESEARCH_TRACKS,
  scenarios: documentedScenarios,
  predictions: [
    { id: 'prediction-scenario-07', trackId: 'risk-analyst-v1', scenarioId: 'scenario-07', status: 'Frozen', source: 'predictions/scenario-07-public-statement.md' },
    {
      id: 'prediction-scenarios',
      trackId: 'risk-analyst-v1',
      scenarioId: 'multiple',
      status: 'Frozen',
      recordType: 'aggregate-source-document',
      source: 'predictions/scenario-predictions.md',
    },
    {
      id: 'prediction-scenario-10-lexora',
      trackId: 'lexora',
      scenarioId: 'scenario-10-lexora',
      status: 'Frozen',
      source: 'predictions/lexora-scenario-predictions.md',
    },
  ],
  observations: documentedScenarios
    .filter((scenario) => scenario.observationStatus === 'Recorded')
    .map((scenario) => ({
      id: `observation-${scenario.id}`,
      trackId: scenario.trackId,
      scenarioId: scenario.id,
      status: scenario.observationStatus,
      source: scenario.source,
      actualResponse: null,
    })),
  evaluations: [],
  comparisons: [],
  experiments: [],
  evidence: [],
  claims: [],
  claimEvidence: [],
  auditTrail: [],
  progress: {
    'agent-design': 'Completed',
    predictions: 'Completed',
    observations: 'Awaiting Review',
    evaluations: 'Not Started',
    experiments: 'Not Started',
    'evidence-mapping': 'Not Started',
    analysis: 'In Progress',
    documentation: 'In Progress',
  },
})

const collectionKeys = [
  'scenarios',
  'predictions',
  'observations',
  'evaluations',
  'comparisons',
  'experiments',
  'evidence',
  'claims',
  'claimEvidence',
  'auditTrail',
]

function inferTrackId(collection, record, legacyStore) {
  if (record.trackId) return record.trackId

  const identity = `${record.id || ''} ${record.scenarioId || ''}`.toLowerCase()
  if (identity.includes('lexora') || identity.includes('scenario-10')) return 'lexora'

  // Only records from the original pre-track schema can be safely attributed
  // to the historical Risk Analyst. New schema-v2 records need explicit scope.
  if (legacyStore && ['scenarios', 'predictions', 'observations'].includes(collection)) return 'risk-analyst-v1'
  return 'unassigned'
}

function mergeSeededRecords(seeds, incoming, collection, legacyStore) {
  const records = new Map()
  for (const item of seeds) {
    if (item?.id) records.set(item.id, item)
  }
  for (const item of incoming) {
    if (!item || typeof item !== 'object') continue
    const seeded = item.id ? records.get(item.id) : undefined
    const migrated = { ...seeded, ...item, trackId: inferTrackId(collection, item, legacyStore) }
    if (seeded && collection === 'scenarios') {
      // Repository scenario metadata is source-controlled; refresh status and
      // source fields even when a browser store contains an older seed snapshot.
      for (const key of ['title', 'source', 'observationStatus', 'predictionStatus', 'note']) {
        if (seeded[key] !== undefined) migrated[key] = seeded[key]
      }
    }
    if (migrated.id) records.set(migrated.id, migrated)
    else records.set(`unkeyed-${records.size}`, migrated)
  }
  return [...records.values()]
}

export function normalizeResearchStore(input) {
  const defaults = emptyResearchStore()
  const candidate = input && typeof input === 'object' ? input : {}
  const legacyStore = !Number.isInteger(candidate.schemaVersion) || candidate.schemaVersion < 2
  const normalized = {
    ...defaults,
    ...candidate,
    schemaVersion: 2,
    researchTracks: Array.isArray(candidate.researchTracks)
      ? [...new Map([
          ...defaults.researchTracks.map((track) => [track.id, track]),
          ...candidate.researchTracks.filter((track) => track && track.id).map((track) => [track.id, { ...defaults.researchTracks.find((item) => item.id === track.id), ...track }]),
        ]).values()]
      : defaults.researchTracks,
    progress: { ...defaults.progress, ...(candidate.progress || {}) },
  }

  for (const key of collectionKeys) {
    const incoming = Array.isArray(candidate[key]) ? candidate[key] : defaults[key]
    normalized[key] = mergeSeededRecords(defaults[key], incoming, key, legacyStore)
  }
  return normalized
}

export function loadResearchStore(storage = globalThis.localStorage) {
  if (!storage) return emptyResearchStore()
  try {
    const saved = storage.getItem(STORAGE_KEY)
    return saved ? normalizeResearchStore(JSON.parse(saved)) : emptyResearchStore()
  } catch (error) {
    console.warn('AgentVersa research data could not be loaded; using an empty compatible store.', error)
    return emptyResearchStore()
  }
}

export function saveResearchStore(store, storage = globalThis.localStorage) {
  if (!storage) return
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(normalizeResearchStore(store)))
  } catch (error) {
    throw new Error('AgentVersa research data could not be saved.', { cause: error })
  }
}

export function createEvidence(store, input, timestamp = new Date().toISOString()) {
  const id = createRecordId('evidence', store.evidence.map((record) => record.id))
  const record = {
    ...input,
    id,
    trackId: input.trackId || 'unassigned',
    createdAt: timestamp,
    updatedAt: timestamp,
    verificationStatus: input.verificationStatus || 'Unverified',
  }
  return {
    ...store,
    evidence: [...store.evidence, record],
    auditTrail: [...store.auditTrail, { type: 'evidence.created', recordId: id, trackId: record.trackId, timestamp }],
  }
}
