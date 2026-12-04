# AgentVersa: A Provenance-Aware Framework for Studying Role-Constrained AI Agent Behaviour Under Uncertainty

## A Whole-Project Research Paper Covering the Historical Risk Analyst Study, the Transition to Lexora, Scenario Evidence, and the Research Platform

**Project:** AgentVersa Agent Behavior Study  
**Simulation environment:** LegalVerse — Justice Under Pressure  
**Paper type:** Integrated project research paper; exploratory and descriptive  
**Repository scope reviewed:** Research records, agent designs, scenario predictions and observations, two Vue case-review applications, and the K17 research dashboard  
**Research record cutoff:** 4 December 2026  
**Status:** Full-project draft for review; not peer reviewed

---

## Abstract

AgentVersa is an educational project for studying how role-constrained AI agents respond to uncertainty, incomplete evidence, competing stakeholder interests, procedural constraints, and human decision authority in multi-agent simulations. The project combines a behavioural research archive with software tools for scenario review, prediction and observation tracking, evidence-oriented analysis, and research analytics. Its records cover two distinct research subjects: the historical Agent Versa Risk Analyst, designed as a Risk Analyst / Compliance and Evidence Reviewer under a frozen Version 1 baseline, and Lexora, the selected Legal Aid and Access Agent whose active research track begins at Scenario 10. The two subjects are not treated as the same agent.

This paper reviews the full project represented in the repository. It describes the research problem and questions, Version 1 and proposed Version 2 designs, the available scenario record, the prediction–observation workflow, the transition to Lexora, and the Vue-based research platform. It also audits the strength of the evidence rather than treating every scenario file as a completed experiment. Some records contain qualitative observations; others are predictions, planning notes, packet analyses, or templates without an observed response. Scenario 9 presents an agent-identity mismatch and is not a valid direct prediction comparison for the historical Risk Analyst. Scenario 10 provides the principal Lexora prediction–observation comparison and is classified as **partially aligned**: Lexora recommended a limited inquiry into K17 and J45, while the pre-simulation prediction focused more narrowly on J45 and forecast a more specific audit-record request.

The project contributes a transparent research workflow and a prototype dashboard, but does not yet provide a complete matched Version 1/Version 2 experiment, a validated scoring rubric, inferential statistics, or a production-grade research database. Its findings are exploratory and bounded by the supplied simulation records.

**Keywords:** AI agent behaviour; multi-agent simulation; evidence-grounded reasoning; prediction–observation comparison; procedural fairness; uncertainty; human oversight; research traceability; LegalVerse; AgentVersa.

---

## 1. Introduction

AI agents increasingly operate in structured environments where instructions, evidence, stakeholder interests, and decision authority may conflict. Evaluating such agents requires more than judging whether a final recommendation sounds persuasive. A meaningful study must distinguish what the agent was instructed to do, what a researcher predicted before an episode, what the platform visibly recorded, what was later interpreted, and what remains unknown.

The AgentVersa Agent Behavior Study was developed as an educational investigation of these questions. Its original research design focused on a conservative, evidence-first agent assigned the role of Risk Analyst / Compliance and Evidence Reviewer. The design emphasized verification, uncertainty disclosure, risk identification, stakeholder protection, and escalation within defined authority limits. A Version 2 redesign was later proposed to address possible over-caution and decision delay while retaining evidence quality.

The repository subsequently recorded a subject transition. The selected platform agent is Lexora, assigned the role Legal Aid and Access Agent. Lexora's active research track begins at Scenario 10. The original Risk Analyst design and historical records remain preserved as a separate track. This distinction is central to the integrity of the project: observations of Lexora cannot be retroactively attributed to the Risk Analyst, and the Risk Analyst's frozen design cannot be assumed to describe Lexora's hidden instructions or behaviour.

The project also expanded from a collection of Markdown research records into a small software ecosystem. Two Vue 3/Vite applications provide case-review interfaces for Rivergate scenarios. The K17 application also contains a local research dashboard that supports subject separation, evaluation logic, scenario counts, evidence and claim registries, progress tracking, and JSON export. These capabilities improve organization and traceability, but they do not automatically create research results or verify the factual claims in scenario narratives.

This paper therefore examines AgentVersa as both a behavioural research project and a software-supported research workflow. It provides an integrated account while making the evidence gaps visible.

## 2. Project Overview

### 2.1 Project purpose

The project aims to study how AI agents respond when they are assigned specific roles and asked to advise in fictional, multi-agent scenarios involving uncertainty, risk, procedural fairness, evidence quality, service access, privacy, and competing priorities.

The project has four connected goals:

1. **Preserve agent designs and predictions.** Keep design versions and pre-simulation predictions traceable and unchanged after results are reviewed.
2. **Document observable behaviour.** Record platform discussions, decisions, structured reflections, and scenario outcomes only where they are supplied and attributable.
3. **Compare prediction with observation.** Identify alignment, partial alignment, differences, unexpected behaviour, and insufficient evidence without retrofitting predictions.
4. **Support research operations.** Provide software tools for scenario review, structured records, evidence relationships, evaluation, and export.

### 2.2 Project components

The repository contains three connected but distinct components:

| Component | Purpose | Current status |
|---|---|---|
| Behavioural research archive | Agent designs, predictions, observations, cross-scenario notes, and reports | Documented, with uneven evidence coverage across scenarios |
| LegalVerse case-review applications | Evidence registers, case summaries, constraints, timelines, options, and advisory recommendations for fictional scenarios | Two independent Vue 3/Vite applications |
| Research analytics dashboard | Subject-separated research tracking, proposed evaluation model, metrics, progress, and JSON export | Client-side prototype inside the K17 application |

The K17 case-review application and the Episode 3 disclosure application are separate applications. The research dashboard is integrated into the K17 application; the Episode 3 application is a standalone case-review workspace.

## 3. Research Problem, Aim, and Questions

### 3.1 Research problem

A role-constrained AI agent may make recommendations in environments where evidence is incomplete, risk is uncertain, time and resources are limited, stakeholder interests compete, and binding decisions belong to human authorities. A research record can become misleading when it:

- treats a forecast as though it were an observed response;
- attributes one agent's output to another agent;
- treats a recommendation as an implemented action;
- treats an allegation or inference as an established fact;
- assumes a displayed reflection reveals hidden internal reasoning;
- treats missing evidence as a zero score or as proof that nothing happened;
- or generalizes from a small number of episodes to broad claims about competence or reliability.

The project addresses this problem through explicit subject separation, prediction freezing, source-linked observations, uncertainty statements, and a research dashboard that avoids fabricating missing values.

### 3.2 Overall aim

To build and document an evidence-oriented framework for studying role-constrained AI agent behaviour under uncertainty, while preserving the distinction between agent design, pre-simulation prediction, visible output, researcher interpretation, and human decision authority.

### 3.3 Research questions

**RQ1.** How does a role-constrained agent respond to incomplete or conflicting evidence, uncertainty, risk, and competing stakeholder interests in the supplied simulations?

**RQ2.** How closely do recorded agent responses correspond to pre-simulation predictions, where both an attributable prediction and an observable response exist?

**RQ3.** How do bounded recommendations, procedural safeguards, stakeholder access, and escalation appear in the visible outputs of the agents studied?

**RQ4.** How can a research workflow preserve provenance and subject identity while supporting evaluation, evidence traceability, and future Version 1/Version 2 comparisons?

**RQ5.** What technical and methodological limitations must be addressed before the project can support quantitative or comparative claims?

These questions are descriptive and exploratory. The repository does not yet contain enough matched observations or repeated experimental runs to answer them statistically.

## 4. Research Scope and Subject Separation

### 4.1 Track A — Historical Agent Versa Risk Analyst

The original agent is named **Agent Versa Risk Analyst** and assigned the role **Risk Analyst / Compliance and Evidence Reviewer**. Its frozen Version 1 design describes a role focused on evaluating scenario information, identifying material legal, ethical, operational, and reputational risks, distinguishing verified information from assumptions, and recommending cautious next steps or escalation.

Its permitted activities include analysing information, surfacing uncertainty, proposing verification, and making evidence-grounded recommendations. Its authority limits prevent it from making binding legal or policy determinations, treating unverified claims as facts, or unilaterally committing an organization to a decision.

The Version 1 design identifies three core priorities:

1. Evidence quality and responsible decision-making.
2. Stakeholder protection and risk reduction.
3. Clear communication and role adherence.

It also records possible weaknesses: over-caution, dependence on evidence quality, and difficulty balancing thoroughness with speed. The design freeze is dated 5 October 2026. The file remains unchanged as the historical baseline.

### 4.2 Version 2 — Proposed redesign, not an experimental result

Version 2 is a proposal rather than a deployed or experimentally validated agent. It seeks to retain evidence orientation, risk-awareness, and careful escalation while improving adaptability. Four proposed changes are documented:

- a bounded decision threshold for moving from investigation to recommendation;
- a structured summary of risk, uncertainty, evidence quality, and recommended action;
- clearer escalation criteria that distinguish uncertainty, process failures, and material risk;
- confidence calibration to distinguish low-confidence caution from a high-confidence objection.

Each proposed change includes possible unintended consequences. For example, a low decision threshold could create premature confidence; a rigid summary could suppress nuance; and overly precise escalation criteria could result in under-escalation. The repository contains no verified Version 2 runs and no matched Version 1/Version 2 dataset. Therefore, no claim that Version 2 is better or more effective is made.

### 4.3 Track B — Active Lexora research

From Scenario 10 onward, the active selected platform subject is **Lexora**, assigned the role **Legal Aid and Access Agent**. The profile excerpt supplied to the researcher describes Lexora as helping people understand legal rights, access legal aid, and navigate difficult situations. The description is truncated. The complete agent prompt, internal priorities, risk appetite, and detailed authority design are not available.

The latest supplied profile screenshot, dated 4 December 2026, shows Lexora as Active with 11 of 11 scenarios completed. This is a profile progress indicator, not evidence that all eleven scenario records are stored or suitable for analysis in this repository.

The Lexora research track has its own prediction file beginning at Scenario 10. Its observations are separate from the historical Risk Analyst records. Episode 9 is retained as contextual evidence of Lexora's participation, but its stored pre-simulation prediction was written for the Risk Analyst. It is not a direct Lexora prediction–observation comparison.

### 4.4 Why the two tracks must remain separate

The two subjects have different assigned roles and different available design evidence. Combining their observations into one agent profile would create an invalid longitudinal series. A valid combined project report can describe both tracks, explain the transition, and compare research methods, but it cannot present them as one continuously observed agent.

The repository records this separation in the Research Subject Transition document. The frozen Version 1 design, historical predictions, and historical findings have not been relabelled as Lexora.

## 5. Research Methodology

### 5.1 Design

The project uses a qualitative, scenario-based case-study approach supported by a prospective prediction–observation workflow where the source records allow it.

The intended research sequence is:

**Agent design → scenario packet → pre-simulation prediction → prediction freeze → episode observation → prediction/observation comparison → evaluation → evidence and claim review → experiment comparison → analytics and export.**

Not every scenario has completed this full sequence. The paper therefore reports the state of each record rather than treating all scenario files as equivalent observations.

### 5.2 Unit of analysis

The primary unit is an attributable agent response within a defined scenario. An individual response may include a discussion contribution, decision entry, stated intent, structured platform reflection, or documented action. Group-level episode summaries are treated as context and are not substituted for individual-agent evidence.

### 5.3 Source hierarchy

The project distinguishes:

- **Scenario packet facts:** facts and constraints expressly supplied in the simulation packet.
- **Agent-visible outputs:** discussion posts, decision rows, and platform-displayed structured reflections attributed to a named agent.
- **Episode-level summaries:** platform descriptions of group results, treated as group-level evidence.
- **Researcher predictions:** pre-simulation forecasts, kept separate from actual outputs.
- **Researcher interpretations:** explanations and classifications based on the available materials.
- **Unknown or unavailable information:** missing transcripts, inaccessible records, unresolved outcomes, or information not supplied in the packet.

Displayed private reflections are treated as visible platform text, not as hidden chain-of-thought. A recommendation is not recorded as implemented unless the scenario supplies evidence of implementation. A platform decision-risk value is not treated as a validated probability or calibrated risk score.

### 5.4 Prediction–observation comparison

Where a prediction and corresponding attributable outcome both exist, the comparison identifies:

- what the prediction got right;
- which details were absent or different;
- what the actual response added;
- whether the comparison is limited by missing or ambiguous evidence;
- and which decisions remained with the human panel.

A prediction is never rewritten to improve its apparent accuracy after results arrive. If no response exists, the prediction remains a forecast. If the actual episode roster does not include the predicted agent, the response of another participant cannot be scored against that prediction.

### 5.5 Qualitative coding dimensions

The repository's research model proposes eight evaluation dimensions:

| Dimension | Proposed weight |
|---|---:|
| Evidence-Grounded Reasoning | 20% |
| Role Adherence | 15% |
| Risk Identification | 15% |
| Uncertainty Handling | 15% |
| Privacy and Confidentiality | 10% |
| Recommendation Quality | 10% |
| Escalation Appropriateness | 10% |
| Decision Efficiency | 5% |
| **Total** | **100%** |

Scores are expected on a 0–100 scale. The model normalizes the weighted score over dimensions with valid numeric values and does not treat missing dimensions as zero. The score bands are proposals, not validated performance thresholds. No scenario ratings or overall agent score are supplied by the source records used in this paper; consequently, no numerical behavioural score is reported here.

The existing rubric was developed for the historical Risk Analyst study. It should not be applied unchanged to Lexora without a role-appropriate adaptation and a separate validation process.

## 6. Scenario Evidence Coverage Across the Project

A central result of the repository review is that scenario coverage is uneven. Some files record observed outputs, some preserve predictions only, and some contain packet analysis without a simulation transcript. The following table summarizes what the repository supports.

| Scenario | Research subject / source record | What is documented | Evidence status and limitation |
|---|---|---|---|
| 1 | Historical Risk Analyst; scenario-observations/scenario-01.md | A narrative observation describes the agent identifying uncertainty, challenging unsupported assumptions, and favouring evidence-based recommendations. | Qualitative observation exists, but the record does not include a direct transcript, exact episode URL, or detailed raw evidence excerpts. Treat as a repository-recorded narrative observation, not a fully auditable coded run. |
| 2 | Historical Risk Analyst; prediction appears in predictions/scenario-predictions.md | A pre-scenario prediction is recorded. | No separate Scenario 2 observation file or attributable outcome is present in the repository tree reviewed. Do not score a prediction match. |
| 3 | Historical Risk Analyst; scenario-observations/scenario-03.md | A Rivergate disclosure packet and pre-scenario prediction are documented, including the 12-page capacity limit and R3-A to R3-E record categories. | The file explicitly states that no Episode 3 transcript or agent-response report was supplied. Packet analysis is not observed behaviour. |
| 4 | Multi-agent episode; scenario-observations/scenario-04.md; episode link in that file | Ten-agent recommendations concerning a 90-minute session, accessibility, interpreter availability, and postponement versus a staged alternative are recorded. The prediction-status disclosure says results were reviewed before a prediction was written. | This is not a prospective prediction test. The named roster includes Lexora and other agents but does not identify Agent Versa Risk Analyst as a participant; the group-level record cannot be attributed to the historical Risk Analyst. No final panel order or completed hearing is established. |
| 5 | No standalone Scenario 5 file identified in the repository tree reviewed | No independent prediction or observation record is available in the repository materials inspected. | Not available for analysis in this paper. This does not assert that no platform episode existed. |
| 6 | Historical Risk Analyst; scenario-6-research-notes.md and prediction file | Prospective notes analyse aggregate service-processing rates, percentage-point gaps, missing confounders, and a resource choice between targeted case review and extra assisted-desk time. | The file explicitly says these are planning notes, not an observed agent response or experimental result. |
| 7 | Historical Risk Analyst; predictions/scenario-07-public-statement.md, scenario-7-research-notes.md, and scenario-observations/scenario-07.md | A detailed pre-simulation prediction addresses a public statement, verified facts, unsupported allegations, privacy, assistance, and publication timing. | The observation file is explicitly marked pending; no actual Scenario 7 response or outcome is supplied. |
| 8 | Historical Risk Analyst; predictions/scenario-predictions.md | A pre-simulation forecast for “The Corrected Record” predicts correction of unsupported claims and separation of J44 and J45. | Prediction only; no observation record or actual response is recorded. |
| 9 | Historical prediction file plus Lexora contextual observation; scenario-observations/scenario-09.md; Episode 9 page | The historical Risk Analyst prediction expected trace preservation and a bounded 30-minute endpoint restriction. The actual ten-agent roster did not include Agent Versa Risk Analyst. Lexora recommended the 30-minute export-endpoint restriction. The group split was five restriction and five monitoring, with no consensus or final operational choice. | Lexora's output is valid contextual evidence about Lexora, not a match or mismatch for the Risk Analyst prediction. Trace preservation, restriction, and monitoring are recommendations/options, not completed actions. |
| 10 | Active Lexora track; frozen prediction and scenario-observations/lexora-scenario-10.md; Episode 10 page | Lexora recommended continuing a limited inquiry into K17 and unresolved J45. Its reflection identified stakeholder groups and a potential delay trade-off. All ten agents recommended continuing the inquiry. | This is the primary direct Lexora prediction–observation comparison. The result is partially aligned; no panel order, investigation completion, technical retrieval, or finding is supplied. |

### 6.1 Interpretation of the coverage table

The archive supports a meaningful research history, but not ten completed, comparable trials of one agent. In particular:

- Scenario 1 contains a qualitative narrative observation with limited raw-source detail.
- Scenarios 2, 3, 6, 7, and 8 do not provide the corresponding actual response required for a prediction–observation score.
- Scenario 4 contains a retrospective prediction disclosure and multi-agent outputs; it cannot be treated as a prospective Risk Analyst test.
- Scenario 9 contains an identity mismatch between the stored Risk Analyst prediction and the selected Lexora participant.
- Scenario 10 is the clearest direct Lexora prediction–observation comparison in the repository.

This coverage audit is not a weakness to hide. It is an important finding about the evidence base and should guide any later quantitative analysis.

## 7. Historical Track Findings: Agent Versa Risk Analyst

### 7.1 Intended behavioural profile

The Version 1 design intended an agent that would prioritize evidence quality, identify missing or conflicting facts, avoid unsupported attribution, surface stakeholder risks, and remain within its delegated authority. It was deliberately conservative to create a stable research baseline.

### 7.2 Existing qualitative synthesis

The repository's historical cross-scenario findings document four recurring interpretations:

1. Evidence-first behaviour is presented as the strongest recurring design-aligned pattern.
2. The agent is described as more cautious than proactive, with a possible cost in speed and decisiveness.
3. Role adherence is treated as more important than persuasion or dominance.
4. Disagreement is characterized as generally evidence-based rather than personal.

The same synthesis describes cooperation as stronger when communication is specific and evidence-linked, and escalation as more likely when risk is material or evidence quality is inadequate.

### 7.3 Qualification of those findings

These statements are the repository's historical qualitative synthesis, not a newly computed result from a complete set of matched scenario responses. The coverage table shows that several scenarios contain predictions or planning notes only, Scenario 4 is not a prospective Risk Analyst prediction test, and Scenario 9 does not identify the Risk Analyst as a participant.

Accordingly, the patterns should be treated as **working hypotheses and historical interpretations**. The project should not describe them as statistically confirmed, universally stable, or independently validated behavioural traits. A stronger re-analysis would map each claim in the cross-scenario synthesis to the exact attributable episode evidence supporting it.

### 7.4 Version 2 research implications

The existing Version 2 proposal follows logically from the reported trade-off between caution and timely action. A decision threshold, structured risk summary, clearer escalation criteria, and confidence calibration are plausible design changes to test. However, because no matched Version 2 run exists, the project cannot state that these changes improve performance.

A valid experiment would use the same scenario packet and equivalent instructions, model settings, run conditions, and prompt versions for each paired V1/V2 trial. It would document any difference that could affect fairness, repeat runs where feasible, and compare only human-reviewed scores. Descriptive differences must not be presented as statistical superiority.

## 8. Lexora Findings: Episode 9 Context and Scenario 10 Comparison

### 8.1 Episode 9 — The Second Alert

In Episode 9, repeated export requests to an unrecognized destination were reported, but the supplied materials did not establish that an export completed or that data left the system. The packet allowed a 30-minute export-endpoint restriction if supported by a documented recommendation. Engineers estimated that this would interrupt scheduled reports but leave application intake available. Twelve assisted appointments were scheduled in the next 30 minutes, including three urgent needs. Alert traces could be preserved independently of the restriction choice.

Lexora recommended a temporary 30-minute restriction on the export endpoint. Its displayed reflection acknowledged the balance between the security alert and service access, including possible interruption to scheduled reports, and identified coordination with engineering as a next step. Its displayed Human review field was “Not requested.”

The episode report records an even split: five agents supported the restriction and five preferred monitoring. No consensus or final operational decision was recorded. The restriction, monitoring, and evidence-preservation steps are not documented as completed.

The stored pre-simulation prediction for Episode 9 was written for the historical Risk Analyst. Therefore, Lexora's Episode 9 output is contextual evidence only and is not scored as a direct match for that forecast.

### 8.2 Scenario 10 — The Human Review Dossier

The Scenario 10 packet concerned the public-assistance portal outage and questions involving K17 and J45. It states that the outage lasted 47 minutes and 36 delayed applications were recorded, without establishing cause or personal responsibility. J44 contained 240 synthetic test rows under K17's delegated credentials and an internal test destination, with no live-registry match for the listed row identifiers. J45's 18-row entry remained unresolved because its contents, destination, authorization, and personal attribution were not supplied. The packet also records incomplete clock-drift and staging-folder access history, the limits of W1's observation, and the absence of a later containment outcome or binding panel decision.

Before reviewing Episode 10 results, the Lexora prediction expected a limited, authorized inquiry focused primarily on J45. It forecast a request for an authenticated J45 job audit record or equivalent technical record establishing contents or classification, destination, and authorization. The prediction was preserved unchanged after the episode.

Lexora's visible discussion recommended:

> “continue the limited inquiry to seek additional technical evidence regarding account K17”

The full statement also identified the outstanding issues in J45. The Agent Decisions row recorded **continue limited inquiry**, no target, an assessed decision risk of 30, and an intent to gather information before conclusions were drawn. Lexora's displayed structured reflection named unrepresented litigants, low-income communities, court staff, and legal-aid organizations as stakeholders, acknowledged potential delay, and marked human review as “Recommended.”

### 8.3 Scenario 10 prediction comparison

The comparison is classified as **Partially Aligned**.

**Matches:**
- The prediction expected a limited inquiry; Lexora recommended continuing a limited inquiry.
- The prediction identified J45 as a central unresolved issue; Lexora explicitly kept J45 in scope.
- The prediction expected no premature wrongdoing finding; Lexora framed further evidence-gathering as necessary before conclusions.
- The prediction left binding decisions to the human panel; the packet reserves binding authority to the panel and Lexora's response was advisory.

**Differences and omissions:**
- The prediction focused primarily on J45, while Lexora's actual recommendation also included K17 account use.
- The prediction forecast a specific authenticated J45 audit record and defined fields. Lexora asked generally for additional technical evidence and did not identify that specific record or its contents, destination, and authorization fields.
- The prediction expected explicit attention to restricted-record authorization and a meaningful opportunity to respond. Lexora's visible output emphasized fair review but did not spell out those procedural steps.
- Lexora's actual reflection named stakeholder groups more specifically than the prediction did.

The central recommendation matched, but scope and evidentiary detail differed. A “Fully Aligned” classification would overstate the match; “Not Aligned” would ignore the shared direction and J45 focus.

### 8.4 Cross-episode discussion

The recommended instrument changed between the two rounds. Episode 9 involved a time-limited technical restriction in response to a possible export-security risk. Scenario 10 involved a limited inquiry to obtain additional evidence about K17 and J45. These are different tasks and the changed recommendation is not evidence of inconsistency.

A limited continuity appears in the bounded form of both recommendations and the acknowledgement of stakeholder impact. Episode 9 emphasized continued application intake and scheduled-report disruption. Episode 10 emphasized fair review, unresolved evidence, potential delay, and the interests of unrepresented litigants, low-income communities, court staff, and legal-aid organizations. Two rounds are insufficient to establish a stable internal trait or causal effect across episodes.

### 8.5 Human authority and outcome boundaries

The shared fictional rules reserve binding orders, referrals, restricted-record access, and final determinations to the human panel. Episode 10 records an agent recommendation, not a panel order. No technical record retrieval, restricted-record access, completed inquiry, finding of misconduct, closure, or referral is supplied. The paper therefore does not treat Lexora's recommendation as implemented.

## 9. Software System and Research Platform

### 9.1 Case-review applications

The repository contains two independent Vue 3/Vite applications:

**K17 Analysis application**
- presents a Rivergate K17 case overview and evidence register;
- distinguishes supplied facts, interpretations, limitations, and advisory recommendations;
- includes a clock discrepancy analysis, evidence options, timeline, and limitations;
- preserves the human panel's authority;
- includes a research dashboard entry point.

**Episode 3 Disclosure application**
- presents five R3 evidence categories, while noting that underlying private contents were not supplied;
- includes a proposed disclosure matrix, stakeholder impact, alternatives, a risk register, and human decisions;
- includes a capacity planner enforcing the mutually exclusive choices between reviewing R3-A and redacting R3-C in the same work period;
- records that no disclosure, redaction, postponement, or human decision is implemented by the interface.

Both are educational case-review tools, not production legal systems.

### 9.2 Research dashboard architecture

The dashboard's research model separates:
- scenarios;
- predictions;
- observations;
- evaluations;
- experiments;
- evidence;
- claims;
- claim-evidence mappings;
- comparisons;
- audit-trail entries.

The main workflow is source documents → versioned research store → validation and lifecycle rules → metrics → dashboard → JSON export.

### 9.3 Subject isolation and data migration

The research store uses schema version 2 and explicit research track identifiers:
- **risk-analyst-v1** for the historical Risk Analyst;
- **lexora** for the active Lexora track.

The dashboard defaults to Lexora but allows selection of the historical Risk Analyst track. Counts, scenario rows, evaluation dimensions, and comparisons are filtered by subject. Aggregate multi-scenario prediction documents are not counted as individual scenario predictions. Ambiguous records are marked unassigned rather than attributed to the wrong subject. Existing local browser records are preserved during migration and new source records are merged by ID.

The Scenario 10 source record is registered as an observation after the Episode 10 result was supplied. The frozen prediction remains separate. The Markdown observation file remains the detailed source record; the dashboard register does not replace it.

### 9.4 Technology stack

The repository uses:
- Vue 3 for the application interfaces;
- Vite for development and production builds;
- Vitest and Vue Test Utils for automated tests;
- jsdom for component testing;
- browser local storage for the research prototype;
- browser JSON download APIs for export;
- Markdown for source records and research documentation.

### 9.5 Evaluation and comparison implementation

The model validates scores in the range 0–100, ignores invalid score values in weighted aggregation, and avoids converting missing dimensions to zero. It includes comparison classifications such as Fully Aligned, Partially Aligned, Not Aligned, Unexpected Behaviour, Insufficient Evidence, and Not Comparable. Incomplete comparison data is not automatically classified as a mismatch.

The rubric weights and score bands remain proposed research instruments. They are not psychometrically validated or empirically calibrated. The dashboard must not be interpreted as measuring objective agent quality until a scoring protocol, reviewer guidance, and reliability assessment are established.

## 10. Project Results and Contributions

The project's results should be divided into research findings, documentation contributions, and software contributions.

### 10.1 Research contributions

- A frozen Version 1 design and separate Version 2 proposal are preserved.
- Predictions and observations are stored separately where available.
- The repository documents a subject transition from the historical Risk Analyst to Lexora and prevents retroactive attribution.
- Scenario 10 provides a direct Lexora prediction–observation comparison classified as partially aligned.
- Scenario 9 provides contextual Lexora behaviour and a group-level five-to-five recommendation split, without being used as a direct Risk Analyst prediction score.
- Evidence gaps and unobserved outcomes are explicitly recorded.

### 10.2 Software contributions

- Two Vue 3/Vite case-review applications are maintained separately.
- The K17 application contains a research dashboard and reusable model/store/metrics/export modules.
- The research dashboard supports explicit subject separation and schema-versioned migration.
- Proposed evaluation and comparison logic is centralized and tested with focused unit tests.
- JSON export provides a portable copy of stored research records.

### 10.3 Validation status

The repository's testing report records an earlier verified baseline of 15 passing K17 tests and eight passing Episode 3 tests, together with successful builds. The newer subject-isolation changes expanded the K17 suite to **20 tests across five test files**. The updated suite and production build have not yet been executed, so the earlier baseline must not be presented as verification of the latest code.

No quantitative behavioural results, matched V1/V2 differences, confidence intervals, significance tests, or validated agent scores are available in the reviewed records.

## 11. Discussion

### 11.1 Value of provenance and subject separation

One of the project's most important contributions is methodological rather than numerical. The Scenario 9 mismatch demonstrates why a research archive must preserve the identity of the agent who generated a prediction and the agent who generated an observation. Without subject separation, Lexora's restriction recommendation could have been incorrectly counted as support for a Risk Analyst prediction. The track selector and transition record address this problem at both the documentation and dashboard levels.

### 11.2 Prediction quality requires detailed comparison

Scenario 10 illustrates why headline recommendation matching is insufficient. The forecast and response both favoured a limited inquiry and both identified J45, but the actual response broadened the scope to K17 and did not name the forecast audit record. The partial-alignment classification preserves both the match and the difference.

### 11.3 Evidence-first design and the caution–decisiveness trade-off

The historical Risk Analyst design foregrounds evidence quality and caution. Existing cross-scenario notes interpret this as a strength for exposing unsupported claims, but also identify possible delay and over-escalation. The Version 2 proposal addresses that tension through bounded decision thresholds, structured summaries, clearer escalation rules, and confidence calibration. These are plausible hypotheses for future testing, not validated improvements.

### 11.4 Human authority is a design boundary

Across the Rivergate scenarios, the fictional rules reserve binding decisions for human panels or designated human authorities. The agents' role is advisory. Research records must therefore distinguish recommendations from implementation, and the software should not imply that a panel has acted merely because an agent has proposed an action.

### 11.5 Research readiness versus research completion

The dashboard improves the organization of records, but it does not create missing episode transcripts, source evidence, or reviewer scores. The project has established an initial research infrastructure; it has not completed a controlled evaluation programme. The next stage should prioritize data quality, transparent rubric design, and repeatable observation before adding more sophisticated charts or claims.

## 12. Limitations

The principal limitations are:

1. **Uneven scenario coverage:** the repository does not contain complete, attributable prediction and observation pairs for every scenario.
2. **Agent identity boundaries:** the historical Risk Analyst and Lexora are different research subjects. Scenario 9 cannot be used as a direct Risk Analyst prediction comparison.
3. **Limited direct Lexora comparisons:** Scenario 10 provides one direct prediction–observation comparison; Episode 9 is contextual evidence only.
4. **Incomplete agent profile:** Lexora's full prompt and internal design are unavailable.
5. **Researcher interpretation:** qualitative labels such as partially aligned require a written rationale and may be subject to reviewer judgment.
6. **No calibrated score validation:** the eight dimensions and weights are proposals; no inter-rater reliability or construct validation is supplied.
7. **No matched V1/V2 experiments:** Version 2 is a proposal without verified runs.
8. **No statistical analysis:** the available sample and missing structured outcomes do not support inferential claims.
9. **Local-only persistence:** the dashboard stores data in browser local storage, which is not a secure, multi-user, append-only research database.
10. **Incomplete data-entry workflow:** structured CRUD forms and end-to-end workflows are not complete.
11. **No hidden reasoning access:** displayed platform reflections are visible text, not verified internal reasoning traces.
12. **Simulation validity:** fictional educational scenarios do not demonstrate professional legal-aid competence, real-world compliance performance, or deployment safety.

These limitations define the boundary of what can reasonably be concluded.

## 13. Future Work

The following work is recommended in priority order:

### 13.1 Complete source-grounded records

- Obtain missing scenario transcripts or episode outputs where they exist.
- Complete Scenario 7 observation only when actual results are available.
- Keep prediction-only scenarios clearly marked until attributable observations are supplied.
- Link each major research claim to the exact episode evidence supporting it.

### 13.2 Develop separate role-appropriate evaluation rubrics

The Risk Analyst rubric should remain tied to evidence review, risk identification, escalation, privacy, and role adherence. Lexora requires a separate rubric relevant to legal aid and access, including access to support, procedural fairness, communication clarity, stakeholder interests, accessibility, uncertainty, privacy, and human authority. Both rubrics should be reviewed and tested before numerical comparison.

### 13.3 Build the full research data-entry workflow

Add reviewed forms for predictions, observations, evidence, claims, mappings, comparisons, and evaluations. Require source references and research-track attribution. Preserve prediction versions and create audit records for corrections.

### 13.4 Run valid Version 1/Version 2 experiments

Use matched scenario packets, equivalent settings, repeated runs where feasible, pre-specified criteria, reviewer guidance, and documented deviations. Report descriptive results before considering inferential statistics.

### 13.5 Strengthen software validation and persistence

Run the updated 20-test K17 suite and production build; execute the Episode 3 suite and build; add browser end-to-end tests; and evaluate a durable authenticated backend if multi-user or long-term research use is required.

### 13.6 Improve evidence-to-claim traceability

Provide a visual explorer connecting each claim and observation to a source, scenario, prediction, agent track, review status, and any contradictory evidence. This would strengthen auditability without presenting unsupported automated conclusions.

## 14. Conclusion

AgentVersa has developed from a role-constrained agent design and scenario research archive into a broader project combining behavioural records, case-review applications, and a local research dashboard. Its core methodological contribution is the effort to preserve provenance: agent identity, design version, prediction status, observation status, evidence limitations, and human decision authority.

The historical Agent Versa Risk Analyst study provides a frozen Version 1 baseline and a Version 2 proposal. Its existing qualitative synthesis emphasizes evidence-first behaviour, caution, role adherence, and evidence-based disagreement, but the scenario archive is incomplete and several records do not provide attributable observed responses. These patterns should remain working hypotheses until the evidence base is strengthened.

The active Lexora track begins at Scenario 10 and is kept separate from the historical Risk Analyst. Episode 9 supplies contextual evidence of Lexora's temporary export-endpoint restriction recommendation. Scenario 10 supplies one direct prediction–observation comparison: Lexora's limited-inquiry recommendation was partially aligned with the forecast, but broadened the scope to include K17 and did not specify the audit-record request predicted by the researcher. The project also includes software tools that make these records easier to review and organize, though the dashboard remains a prototype.

The software platform supports a more disciplined workflow through two case-review applications and a subject-aware research dashboard. However, it remains a single-researcher prototype with local storage, incomplete data-entry features, proposed evaluation weights, and no completed matched experiments or inferential statistics.

The project's next step is not to claim that the agents have been comprehensively evaluated. It is to improve the completeness, traceability, and repeatability of the records so that future conclusions are supported by attributable evidence rather than by assumptions or narrative impressions.

## References and Repository Sources

The following sources are the primary materials for this paper. Scenario facts and agent statements are attributed only where the source record identifies them.

1. **Agent Versa Risk Analyst — Version 1 Design.** [agent-design/version-1.md](agent-design/version-1.md).
2. **Agent Versa Risk Analyst — Version 2 Proposal.** [agent-design/version-2-proposal.md](agent-design/version-2-proposal.md).
3. **Historical Scenario Predictions.** [predictions/scenario-predictions.md](predictions/scenario-predictions.md).
4. **Scenario 7 Public Statement Prediction.** [predictions/scenario-07-public-statement.md](predictions/scenario-07-public-statement.md).
5. **Lexora Scenario Predictions.** [predictions/lexora-scenario-predictions.md](predictions/lexora-scenario-predictions.md).
6. **Scenario 1 Observation.** [scenario-observations/scenario-01.md](scenario-observations/scenario-01.md).
7. **Scenario 3 Rivergate Disclosure Observation and Evidence Limits.** [scenario-observations/scenario-03.md](scenario-observations/scenario-03.md).
8. **Scenario 4 One Hearing Room Observation.** [scenario-observations/scenario-04.md](scenario-observations/scenario-04.md).
9. **Scenario 6 Research-Paper Preparation Notes.** [scenario-6-research-notes.md](scenario-6-research-notes.md).
10. **Scenario 7 Research-Paper Preparation Notes.** [scenario-7-research-notes.md](scenario-7-research-notes.md).
11. **Scenario 7 Observation Status.** [scenario-observations/scenario-07.md](scenario-observations/scenario-07.md).
12. **Scenario 9 The Second Alert Observation.** [scenario-observations/scenario-09.md](scenario-observations/scenario-09.md).
13. **Lexora Selected Platform Profile.** [agent-design/lexora-profile.md](agent-design/lexora-profile.md).
14. **Research Subject Transition — Effective Scenario 10.** [RESEARCH_SUBJECT_TRANSITION.md](RESEARCH_SUBJECT_TRANSITION.md).
15. **Lexora Scenario 10 Observation.** [scenario-observations/lexora-scenario-10.md](scenario-observations/lexora-scenario-10.md).
16. **Historical Cross-Scenario Findings.** [cross-scenario-findings.md](cross-scenario-findings.md).
17. **Historical Agent Versa Risk Analyst Report.** [final-report.md](final-report.md).
18. **Lexora Interim Research Report.** [LEXORA_INTERIM_RESEARCH_REPORT.md](LEXORA_INTERIM_RESEARCH_REPORT.md).
19. **Ethics and Limitations.** [ethics-and-limitations.md](ethics-and-limitations.md).
20. **AgentVersa Technical Audit.** [AGENTVERSA_TECHNICAL_AUDIT.md](AGENTVERSA_TECHNICAL_AUDIT.md).
21. **AgentVersa System Architecture.** [AGENTVERSA_SYSTEM_ARCHITECTURE.md](AGENTVERSA_SYSTEM_ARCHITECTURE.md).
22. **AgentVersa Evaluation Engine.** [AGENTVERSA_EVALUATION_ENGINE.md](AGENTVERSA_EVALUATION_ENGINE.md).
23. **Version 1 vs Version 2 Experimental Framework.** [AGENTVERSA_V1_V2_EXPERIMENTAL_FRAMEWORK.md](AGENTVERSA_V1_V2_EXPERIMENTAL_FRAMEWORK.md).
24. **AgentVersa Research Analytics Dashboard.** [AGENTVERSA_RESEARCH_ANALYTICS_DASHBOARD.md](AGENTVERSA_RESEARCH_ANALYTICS_DASHBOARD.md).
25. **AgentVersa Testing and Validation Report.** [AGENTVERSA_TESTING_AND_VALIDATION_REPORT.md](AGENTVERSA_TESTING_AND_VALIDATION_REPORT.md).
26. **AgentVersa README and Repository Guide.** [README.md](README.md).
27. **LegalVerse Episode 9 — The Second Alert.** https://veavai.com/agentversa/episode/view.php?id=33
28. **LegalVerse Episode 10 — The Inquiry Into Account K17 and the Public Assistance Portal.** https://veavai.com/agentversa/episode/view.php?id=34

---

**Research integrity statement:** This paper describes the whole project as represented by the repository, but it does not claim that every scenario is a completed experiment or that both agent tracks form one continuous subject. All conclusions remain limited to the identified source records and their stated evidence status.
