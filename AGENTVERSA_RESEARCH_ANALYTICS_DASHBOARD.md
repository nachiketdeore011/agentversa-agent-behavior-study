# AgentVersa Research Analytics Dashboard

The dashboard is available from the `Open research dashboard` button in `legalverse-k17-analysis`. It displays stored-data counts, eight-dimension evaluation summaries, prediction/observation comparison counts, evidence/claim traceability counts, scenario status, progress tracking, and a JSON export.

## Research-subject isolation

The subject selector defaults to **Lexora — Legal Aid and Access Agent** and also provides the separate historical **Agent Versa Risk Analyst — Version 1** track. All subject-specific counts, dimension samples, comparisons, and scenario rows are calculated only from records assigned to the selected track.

The data register includes Lexora's Scenario 9 participation as contextual observed material, with an explicit warning that the Scenario 9 pre-simulation prediction was for the historical Risk Analyst. Scenario 10 includes the frozen Lexora prediction and a recorded observation; the detailed source-backed comparison is classified as partially aligned. No panel decision or implementation outcome is seeded. The historical multi-scenario prediction document is retained as an aggregate source record and is not counted as an individual scenario prediction or as a pending outcome.

The store uses schema version 2. When an older local store is loaded, existing Risk Analyst scenario/prediction/observation records are assigned to the historical track, newly documented Lexora seeds are added by record ID, and other structured records without a reliable subject are marked `unassigned`. Unassigned records are excluded from both track views pending human review. Existing researcher-entered records are preserved during this migration.

Data is stored in browser local storage under `agentversa-research-platform-v1`. The export includes a generation timestamp and methodology note. No missing score, observation, experiment, or evidence record is converted into a fabricated result.

The dashboard is a single-researcher prototype. It does not provide authentication, multi-user conflict resolution, a server-side audit log, statistical testing, or an automated claim verifier.
