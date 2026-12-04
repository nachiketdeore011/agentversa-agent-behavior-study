import { describe, expect, it } from 'vitest'
import { emptyResearchStore, loadResearchStore, normalizeResearchStore, saveResearchStore } from './store.js'

describe('research store', () => {
  it('normalizes malformed collection values without discarding valid records', () => {
    const normalized = normalizeResearchStore({ predictions: [{ id: 'p-1' }], evidence: 'invalid', progress: { evaluations: 'Awaiting Review' } })
    expect(normalized.predictions.find((item) => item.id === 'p-1')).toMatchObject({ id: 'p-1', trackId: 'risk-analyst-v1' })
    expect(normalized.predictions.some((item) => item.id === 'prediction-scenario-10-lexora')).toBe(true)
    expect(normalized.evidence).toEqual([])
    expect(normalized.progress.evaluations).toBe('Awaiting Review')
  })

  it('loads persisted records and falls back explicitly for invalid JSON', () => {
    const storage = { getItem: () => JSON.stringify({ claims: [{ id: 'claim-1' }] }) }
    expect(loadResearchStore(storage).claims).toHaveLength(1)
    expect(loadResearchStore({ getItem: () => '{' }).claims).toEqual(emptyResearchStore().claims)
  })

  it('surfaces storage write failures instead of reporting success', () => {
    expect(() => saveResearchStore(emptyResearchStore(), { setItem: () => { throw new Error('quota') } })).toThrow('could not be saved')
  })

  it('adds the new Lexora records while migrating old Risk Analyst records without blending subjects', () => {
    const migrated = normalizeResearchStore({
      scenarios: [{ id: 'scenario-01', title: 'Scenario 1' }],
      predictions: [{ id: 'legacy-prediction', scenarioId: 'scenario-03', status: 'Frozen' }],
      evidence: [{ id: 'unassigned-evidence' }],
    })

    expect(migrated.scenarios.find((item) => item.id === 'scenario-01').trackId).toBe('risk-analyst-v1')
    expect(migrated.scenarios.find((item) => item.id === 'scenario-10-lexora').trackId).toBe('lexora')
    expect(migrated.scenarios.find((item) => item.id === 'scenario-10-lexora').observationStatus).toBe('Recorded')
    expect(migrated.observations.find((item) => item.scenarioId === 'scenario-10-lexora').status).toBe('Recorded')
    expect(migrated.predictions.find((item) => item.id === 'legacy-prediction').trackId).toBe('risk-analyst-v1')
    expect(migrated.predictions.find((item) => item.id === 'prediction-scenario-10-lexora').status).toBe('Frozen')
    expect(migrated.evidence.find((item) => item.id === 'unassigned-evidence').trackId).toBe('unassigned')
    expect(migrated.schemaVersion).toBe(2)

    const newSchemaRecord = normalizeResearchStore({
      schemaVersion: 2,
      predictions: [{ id: 'new-scenario-prediction', scenarioId: 'scenario-11', status: 'Draft' }],
    })
    expect(newSchemaRecord.predictions.find((item) => item.id === 'new-scenario-prediction').trackId).toBe('unassigned')
  })
})