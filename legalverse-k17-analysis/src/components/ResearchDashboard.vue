<script setup>
import { computed, ref } from 'vue'
import { downloadResearchJson } from '../research/export.js'
import { dashboardMetrics } from '../research/metrics.js'
import { scoreBand } from '../research/model.js'
import { saveResearchStore } from '../research/store.js'

const props = defineProps({ store: { type: Object, required: true } })
const emit = defineEmits(['update'])
const query = ref('')
const statusMessage = ref('')
const selectedTrackId = ref('lexora')
const currentTrack = computed(() => (
  props.store.researchTracks.find((track) => track.id === selectedTrackId.value) ||
  props.store.researchTracks[0]
))
const metrics = computed(() => dashboardMetrics(props.store, selectedTrackId.value))
const filteredScenarios = computed(() => props.store.scenarios
  .filter((scenario) => scenario.trackId === selectedTrackId.value)
  .filter((scenario) => {
    const term = query.value.trim().toLowerCase()
    return !term || `${scenario.id} ${scenario.title}`.toLowerCase().includes(term)
  }))

function recordStatus(collection, scenarioId, fallback) {
  const record = props.store[collection]?.find((item) => (
    item.trackId === selectedTrackId.value && item.scenarioId === scenarioId
  ))
  return record?.status || fallback
}

function exportJson() {
  try {
    downloadResearchJson(props.store)
    statusMessage.value = 'JSON export generated from stored records for all research tracks.'
  } catch (error) {
    statusMessage.value = error.message
  }
}

function markDocumentationReviewed() {
  const next = { ...props.store, progress: { ...props.store.progress, documentation: 'Completed' } }
  try {
    saveResearchStore(next)
    emit('update', next)
    statusMessage.value = 'Project documentation progress marked complete; no research results were changed.'
  } catch (error) {
    statusMessage.value = error.message
  }
}
</script>

<template>
  <div class="research-dashboard">
    <header class="dashboard-hero">
      <div>
        <p class="dashboard-eyebrow">AGENTVERSA / RESEARCH WORKSPACE</p>
        <h1>AgentVersa Research Analytics Dashboard</h1>
        <p>Evidence-oriented tracking for predictions, observations, evaluations, experiments, and claims.</p>
      </div>
      <div class="dashboard-actions">
        <button type="button" @click="$emit('back')">Case review</button>
        <button type="button" class="button-primary" @click="exportJson">Export JSON</button>
      </div>
    </header>

    <p v-if="statusMessage" class="dashboard-status" role="status">{{ statusMessage }}</p>

    <section class="dashboard-section track-scope" aria-labelledby="track-title">
      <div class="dashboard-heading">
        <div>
          <p class="section-kicker">Subject-isolated analysis</p>
          <h2 id="track-title">Research subject</h2>
        </div>
        <label class="search-label">
          Select research track
          <select v-model="selectedTrackId">
            <option v-for="track in props.store.researchTracks" :key="track.id" :value="track.id">
              {{ track.label }}
            </option>
          </select>
        </label>
      </div>
      <p><strong>{{ currentTrack.agentName }} — {{ currentTrack.role }}</strong></p>
      <p>{{ currentTrack.scope }}</p>
      <p class="methodology-note">Every metric below is filtered to this selected subject. Records from the other track are excluded, not blended into a combined agent score.</p>
    </section>

    <section class="dashboard-section" aria-labelledby="overview-title">
      <div class="dashboard-heading"><div><p class="section-kicker">Stored data / selected track</p><h2 id="overview-title">Research overview</h2></div><span class="data-note">No missing values are converted to zero.</span></div>
      <div class="metric-grid">
        <article v-for="item in [
          ['Scenarios', metrics.scenarios], ['Predictions', metrics.predictions], ['Observations', metrics.observations],
          ['Evaluations', metrics.evaluations], ['Experiments', metrics.experiments], ['Evidence', metrics.evidence],
          ['Claims', metrics.claims], ['Pending review', metrics.pendingReview],
        ]" :key="item[0]" class="metric-card"><span>{{ item[0] }}</span><strong>{{ item[1] }}</strong></article>
      </div>
      <p v-if="metrics.unassignedRecordCount" class="methodology-note">
        {{ metrics.unassignedRecordCount }} structured record(s) have no verified research-subject attribution. They are excluded from both subject views until reviewed and assigned.
      </p>
    </section>

    <section class="dashboard-section" aria-labelledby="behaviour-title">
      <div class="dashboard-heading"><div><p class="section-kicker">Eight dimensions / proposed weights</p><h2 id="behaviour-title">Behaviour performance analytics</h2></div><span class="data-note">Samples: {{ metrics.evaluations }}</span></div>
      <div class="dimension-list">
        <div v-for="dimension in metrics.dimensions" :key="dimension.id" class="dimension-row">
          <div><strong>{{ dimension.label }}</strong><span>{{ dimension.weight }}% weight · {{ dimension.sampleCount }} samples</span></div>
          <div class="dimension-score">{{ dimension.average === null ? 'Not evaluated' : `${dimension.average}/100 · ${scoreBand(dimension.average)}` }}</div>
        </div>
      </div>
      <p class="methodology-note">Weights and interpretation bands are proposed research instruments, not validated benchmarks. Automated scores, if added, remain preliminary until human review.</p>
    </section>

    <section class="dashboard-section dashboard-two-column" aria-labelledby="prediction-title">
      <div>
        <div class="dashboard-heading"><div><p class="section-kicker">Prediction lifecycle / selected track</p><h2 id="prediction-title">Prediction vs observation</h2></div></div>
        <div class="comparison-grid">
          <div><strong>{{ metrics.pendingObservations }}</strong><span>Prediction awaiting an observation</span></div>
          <div v-for="(count, label) in metrics.comparisonBreakdown" :key="label"><strong>{{ count }}</strong><span>{{ label }}</span></div>
        </div>
        <p class="methodology-note">Aggregate historical prediction documents are not counted as individual scenario predictions. A mismatch is not automatically poor performance; comparisons require documented outcomes and sufficient evidence.</p>
      </div>
      <div>
        <div class="dashboard-heading"><div><p class="section-kicker">Traceability / selected track</p><h2>Evidence and claims</h2></div></div>
        <div class="traceability-summary">
          <p><strong>{{ metrics.supportedClaims }}</strong> claims with supporting mappings</p>
          <p><strong>{{ metrics.contradictoryClaims }}</strong> claims with contradictory mappings</p>
          <p><strong>{{ metrics.claimsWithoutEvidence }}</strong> claims without evidence mappings</p>
        </div>
      </div>
    </section>

    <section class="dashboard-section" aria-labelledby="scenario-title">
      <div class="dashboard-heading"><div><p class="section-kicker">Connected records / selected track</p><h2 id="scenario-title">Scenario analysis</h2></div><label class="search-label">Filter scenarios <input v-model="query" type="search" placeholder="Scenario ID or title" /></label></div>
      <div class="table-wrap">
        <table><caption>Only scenario records assigned to the selected research subject are shown. Empty or pending fields are not treated as results.</caption><thead><tr><th>Scenario</th><th>Source</th><th>Prediction</th><th>Observation</th><th>Evaluation</th><th>Experiment</th></tr></thead>
          <tbody><tr v-for="scenario in filteredScenarios" :key="scenario.id"><th scope="row">{{ scenario.title }}<small>{{ scenario.id }}</small></th><td>{{ scenario.source }}</td><td>{{ recordStatus('predictions', scenario.id, scenario.predictionStatus || 'Not recorded') }}</td><td>{{ recordStatus('observations', scenario.id, scenario.observationStatus || 'Not recorded') }}</td><td>{{ recordStatus('evaluations', scenario.id, 'Not evaluated') }}</td><td>{{ recordStatus('experiments', scenario.id, 'Not started') }}</td></tr></tbody>
        </table>
      </div>
      <p class="methodology-note">Scenario 9 is displayed under Lexora only as contextual observation: the saved pre-simulation prediction for that episode belonged to the historical Risk Analyst track. It is not a direct Lexora prediction match.</p>
    </section>

    <section class="dashboard-section" aria-labelledby="progress-title">
      <div class="dashboard-heading"><div><p class="section-kicker">Research operations</p><h2 id="progress-title">Project-wide progress tracker</h2></div><button type="button" @click="markDocumentationReviewed">Mark documentation reviewed</button></div>
      <div class="progress-grid"><div v-for="(status, area) in props.store.progress" :key="area"><span>{{ area.replaceAll('-', ' ') }}</span><strong>{{ status }}</strong></div></div>
    </section>
  </div>
</template>
