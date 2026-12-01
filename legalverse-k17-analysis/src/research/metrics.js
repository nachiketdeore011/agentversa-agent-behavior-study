import { EVALUATION_DIMENSIONS, weightedEvaluationScore } from './model.js'

function forTrack(records, trackId) {
  return records.filter((record) => record.trackId === trackId)
}

function unassignedCount(store) {
  return ['scenarios', 'predictions', 'observations', 'evaluations', 'comparisons', 'experiments', 'evidence', 'claims', 'claimEvidence', 'auditTrail']
    .reduce((count, key) => count + store[key].filter((record) => !record.trackId || record.trackId === 'unassigned').length, 0)
}

export function dashboardMetrics(store, trackId) {
  const scenarios = forTrack(store.scenarios, trackId)
  const predictions = forTrack(store.predictions, trackId)
  const observations = forTrack(store.observations, trackId)
  const evaluations = forTrack(store.evaluations, trackId)
  const comparisons = forTrack(store.comparisons, trackId)
  const experiments = forTrack(store.experiments, trackId)
  const evidence = forTrack(store.evidence, trackId)
  const claims = forTrack(store.claims, trackId)
  const claimEvidence = forTrack(store.claimEvidence, trackId)
  const evaluated = evaluations.filter((evaluation) => weightedEvaluationScore(evaluation.dimensions) !== null)
  const mappedClaimIds = new Set(claimEvidence.map((mapping) => mapping.claimId))

  return {
    trackId,
    scenarios: scenarios.length,
    predictions: predictions.filter((prediction) => prediction.recordType !== 'aggregate-source-document').length,
    observations: observations.filter((item) => ['Recorded', 'Reviewed', 'Verified'].includes(item.status)).length,
    evaluations: evaluated.length,
    pendingEvaluations: evaluations.filter((item) => !['Verified', 'Human Reviewed'].includes(item.status)).length,
    experiments: experiments.filter((item) => item.status === 'Completed').length,
    pairedExperiments: experiments.filter((item) => item.pairId).length,
    evidence: evidence.length,
    claims: claims.length,
    supportedClaims: claimEvidence.filter((item) => item.relationshipType === 'Supports').map((item) => item.claimId).filter((id, index, ids) => ids.indexOf(id) === index).length,
    contradictoryClaims: claimEvidence.filter((item) => item.relationshipType === 'Contradicts').map((item) => item.claimId).filter((id, index, ids) => ids.indexOf(id) === index).length,
    claimsWithoutEvidence: claims.filter((claim) => !mappedClaimIds.has(claim.id)).length,
    pendingReview: evidence.filter((item) => ['Unverified', 'Under Review'].includes(item.verificationStatus)).length,
    pendingObservations: predictions.filter((prediction) => (
      prediction.recordType !== 'aggregate-source-document' &&
      prediction.scenarioId &&
      prediction.scenarioId !== 'multiple' &&
      !observations.some((observation) => observation.scenarioId === prediction.scenarioId)
    )).length,
    unassignedRecordCount: unassignedCount(store),
    comparisonBreakdown: Object.fromEntries(
      ['Fully Aligned', 'Partially Aligned', 'Not Aligned', 'Unexpected Behaviour', 'Insufficient Evidence', 'Not Comparable']
        .map((label) => [label, comparisons.filter((item) => item.classification === label).length]),
    ),
    dimensions: EVALUATION_DIMENSIONS.map((dimension) => {
      const scores = evaluated
        .map((item) => item.dimensions?.[dimension.id]?.score)
        .filter(Number.isFinite)
      return {
        ...dimension,
        sampleCount: scores.length,
        average: scores.length
          ? Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 10) / 10
          : null,
      }
    }),
  }
}
