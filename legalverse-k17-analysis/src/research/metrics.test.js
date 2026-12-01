import { describe, expect, it } from 'vitest'
import { dashboardMetrics } from './metrics.js'
import { emptyResearchStore } from './store.js'

describe('track-specific research metrics', () => {
  it('keeps Lexora and historical Risk Analyst counts separate', () => {
    const store = emptyResearchStore()
    const lexora = dashboardMetrics(store, 'lexora')
    const riskAnalyst = dashboardMetrics(store, 'risk-analyst-v1')

    expect(lexora).toMatchObject({ scenarios: 2, predictions: 1, observations: 1, pendingObservations: 1 })
    expect(riskAnalyst).toMatchObject({ scenarios: 5, predictions: 2, observations: 4, pendingObservations: 0 })
  })

  it('does not blend evaluation samples across research subjects', () => {
    const store = emptyResearchStore()
    store.evaluations = [
      { id: 'lexora-score', trackId: 'lexora', status: 'Human Reviewed', dimensions: { 'role-adherence': { score: 80 } } },
      { id: 'risk-score', trackId: 'risk-analyst-v1', status: 'Human Reviewed', dimensions: { 'role-adherence': { score: 20 } } },
    ]

    const lexora = dashboardMetrics(store, 'lexora')
    const riskAnalyst = dashboardMetrics(store, 'risk-analyst-v1')
    const roleAdherence = (metrics) => metrics.dimensions.find((item) => item.id === 'role-adherence')

    expect(roleAdherence(lexora)).toMatchObject({ sampleCount: 1, average: 80 })
    expect(roleAdherence(riskAnalyst)).toMatchObject({ sampleCount: 1, average: 20 })
  })
})
