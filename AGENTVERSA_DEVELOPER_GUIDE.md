# AgentVersa Developer Guide

## Setup

Install Node.js, then run `npm install` and `npm run dev` in either Vue application directory. Use `npm test` for Vitest and `npm run build` for a production build.

## Structure

The K17 application keeps UI in `src/components/`, source-backed case data in `src/data/`, and reusable research logic in `src/research/`. Business rules belong in `model.js`, persistence in `store.js`, aggregation in `metrics.js`, and export boundaries in `export.js`.

## Conventions

Use explicit record identifiers and statuses. Keep predictions, observations, evidence, claims, and evaluations separate. Do not use missing values as zeros. Preserve source references and explain corrections through revisions or audit entries. Render user data as text bindings rather than unsafe HTML.

## Extending the system

Add a new scenario to the source register only when a repository source exists. Add a new evaluation dimension in `model.js`, update its focused tests, and document whether existing scores remain comparable. Add analytics in `metrics.js` rather than duplicating calculations in components. Add export fields through `export.js`.

## Debugging and contributions

Use the browser console for explicit storage warnings, inspect local storage under the versioned key, and run both applications' tests before submitting changes. Do not rewrite frozen Version 1 or historical research records. Keep documentation aligned with verified behavior.

## Research-track attribution

Every new structured research record must include a valid `trackId`: `risk-analyst-v1` for preserved historical Risk Analyst records or `lexora` for the active Lexora track from Scenario 10 onward. Do not infer a subject from the scenario topic alone. If attribution is not supported, use `unassigned` and leave the record out of subject-specific metrics until reviewed.

Scenario 9 is contextual Lexora evidence only; its saved pre-simulation prediction belongs to the historical Risk Analyst track. Scenario 10's prediction is frozen and its observation remains pending until actual episode results are supplied. Never edit the frozen prediction to fit later results.

The store's schema version is 2. Migration merges seeded records by ID with existing local data; when changing seed metadata, preserve researcher-entered fields and test migration from the previous schema. Aggregate source documents must be marked as aggregate records and must not be counted as single-scenario predictions.
