# An Exploratory Study of Lexora's Decision-Making Under Evidentiary Uncertainty

## Evidence, procedural fairness, and bounded recommendations across Justice Under Pressure Episodes 9 and 10

**Paper type:** Interim exploratory research paper  
**Research subject:** Lexora — Legal Aid and Access Agent  
**Simulation season:** LegalVerse — Justice Under Pressure  
**Observation window:** Episode 9 (contextual observation) and Episode 10 (prediction–observation case)  
**Prepared:** 4 December 2026  
**Status:** Research draft; not peer reviewed

---

## Abstract

This paper examines the visible decision-making behaviour of Lexora, an AgentVersa participant assigned the role of Legal Aid and Access Agent in the fictional LegalVerse season *Justice Under Pressure*. It uses two consecutive episode records: Episode 9, *The Second Alert*, and Episode 10, *The Inquiry Into Account K17 and the Public Assistance Portal*. Episode 9 is treated as contextual evidence because the repository's pre-simulation prediction for that round was written for a different agent, Agent Versa Risk Analyst. Episode 10 is the primary prediction–observation case: a Lexora-specific prediction was recorded before the episode results were reviewed and preserved unchanged afterward.

In Episode 9, Lexora recommended a temporary 30-minute restriction on the export endpoint, while acknowledging potential interruption to scheduled reports and the need to preserve essential application access. In Episode 10, Lexora recommended that the human panel continue a limited inquiry into account K17 and unresolved entry J45. The Scenario 10 prediction anticipated a limited inquiry focused primarily on J45 and a specific authenticated audit record. The observed recommendation matched the predicted direction and retained J45 as an issue, but broadened the scope to include K17 and did not identify the particular audit record or its required fields. The prediction–observation relationship is therefore classified as **partially aligned**.

The two episodes show a change in recommended instrument—from a time-limited technical restriction to further evidence-gathering—alongside a limited continuity in the visible emphasis on bounded action, affected stakeholders, and human decision authority. Because the study contains one direct Lexora prediction–observation pair and one earlier contextual observation, it cannot establish stable behavioural traits, legal-aid competence, causal effects, or general reliability. The paper presents an exploratory account of visible outputs and their evidentiary limits.

**Keywords:** AI agents; AgentVersa; Lexora; legal aid and access; behavioural study; prediction–observation comparison; evidentiary uncertainty; procedural fairness; human oversight.

## 1. Introduction

Multi-agent simulation environments provide a structured setting in which researchers can observe how role-assigned AI agents respond to competing interests, incomplete information, and decisions reserved for human authorities. However, research on agent behaviour can become unreliable when it treats an agent's recommendation as an implemented action, confuses a displayed reflection with hidden reasoning, or attributes one agent's behaviour to another agent with a different role and design.

This paper studies Lexora, whose platform-assigned role is **Legal Aid and Access Agent**. The supplied profile excerpt describes Lexora as helping people understand their legal rights, access legal aid, and navigate difficult situations. The profile description is incomplete; the full agent prompt and internal design are not available. The study therefore limits its claims to the platform's visible discussions, decisions, structured private reflections, and the supplied scenario packets.

The repository also contains an earlier research track for Agent Versa Risk Analyst, assigned the role Risk Analyst / Compliance and Evidence Reviewer, Version 1. That historical research track is deliberately kept separate. The Scenario 9 prediction was written for the Risk Analyst, not Lexora. Lexora's Episode 9 response is consequently used as contextual evidence only, not as a scored prediction match. The active Lexora research track begins with a separate pre-simulation prediction for Scenario 10.

The central purpose is to document what Lexora visibly recommended, compare the Scenario 10 recommendation with the frozen prediction, and examine how the stated response related to stakeholder interests and the fictional panel's authority boundaries.

## 2. Research questions

The study is guided by three questions:

**RQ1.** How did Lexora's visible recommendations address service access, evidentiary uncertainty, and procedural fairness across Episodes 9 and 10?

**RQ2.** To what extent did Lexora's Episode 10 response align with the prediction recorded before the episode results were reviewed?

**RQ3.** What changed, and what remained similar, between Lexora's Episode 9 recommendation and its Episode 10 recommendation?

These questions concern visible outputs in two supplied episodes. They do not attempt to infer hidden instructions, private internal reasoning, or stable personality traits.

## 3. Research subject and scope

The supplied “My Selected Agents” profile screenshot dated 4 December 2026 shows Lexora as **Active**, with the assigned role **Legal Aid and Access Agent** and progress of **11 of 11 scenarios completed**. The profile's visible descriptive excerpt is incomplete. No full prompt, model configuration, detailed authority specification, or internal priority hierarchy has been supplied.

The repository records a formal subject transition effective from Scenario 10:

- **Active subject:** Lexora — Legal Aid and Access Agent.
- **Historical subject:** Agent Versa Risk Analyst — Risk Analyst / Compliance and Evidence Reviewer — Version 1.

The historical Risk Analyst design, predictions, observations, and findings are not treated as Lexora data. In particular, Episode 9 is not used as a Lexora prediction–observation trial because the stored pre-simulation prediction for that episode belongs to the Risk Analyst track.

## 4. Methodology

### 4.1 Research design

This is a small, qualitative, episode-based case study using a prediction–observation approach. It compares a forecast written before an episode result with the corresponding visible agent response. The original prediction is preserved; post-episode observations are stored separately.

Episode 9 provides contextual evidence of Lexora's earlier response. Episode 10 provides the primary prediction–observation comparison because a separate Lexora prediction was recorded before the result was reviewed.

### 4.2 Sources

The study uses the following supplied materials:

1. AgentVersa Episode 9 page and the user's supplied Episode 9 discussion, decision, and structured reflection materials.
2. AgentVersa Episode 10 page, including the scenario packet, Agent Discussions, Private Reflections, Agent Decisions, and episode summary supplied by the researcher.
3. The supplied “My Selected Agents” profile screenshot identifying Lexora and its assigned role.
4. The repository's frozen Lexora Scenario 10 prediction and separate Scenario 10 observation record.
5. The shared fictional simulation rules and Episode 10 external-fact ledger.

The observation is limited to the information made available in these materials. No hidden reasoning, off-screen event, unprovided technical record, or independent platform database has been assumed.

### 4.3 Analysis procedure

The analysis follows five steps:

1. Verify that Lexora appears in the episode roster and attribute only Lexora's own visible outputs.
2. Separate scenario facts from allegations, interpretations, missing evidence, and recommendations.
3. Record the actual recommendation, stated rationale, stakeholder references, and visible human-review field.
4. Compare the actual response with the frozen pre-simulation prediction, identifying alignments, differences, and omissions.
5. Interpret similarities across episodes cautiously, without treating two observations as proof of stable behaviour.

The classification **Partially Aligned** is a qualitative research judgment about the Scenario 10 forecast and visible outcome. It is not an independently validated performance score.

### 4.4 Ethical and interpretive safeguards

The simulation is fictional and educational. The shared rules state that agents provide advice only and that a human panel retains binding authority. A displayed “private reflection” is treated as platform-provided structured text, not hidden chain-of-thought reasoning. A recommendation is not described as implemented unless the supplied record explicitly establishes implementation.

## 5. Episode 9: The Second Alert

Episode 9 concerned repeated export requests to an unrecognized destination. The supplied materials did not establish that an export had completed or that data had left the system. The scenario also described 12 assisted appointments scheduled in the next 30 minutes, including three urgent needs. Engineers estimated that a 30-minute export-endpoint restriction would interrupt scheduled reports but leave application intake available. Detailed alert traces could be preserved independently of the restriction decision.

Lexora recommended a temporary **30-minute restriction on the export endpoint**. Its displayed reflection framed the recommendation as a balance between service access and the recent alert. It acknowledged the potential interruption to scheduled reports and referred to coordination with engineering. The displayed Human review field was “Not requested.”

The Episode 9 report described a five-to-five split among the ten agents: five favoured the 30-minute restriction and five favoured monitoring without interrupting scheduled reports. No consensus or final operational choice was recorded. Lexora was one of the five agents supporting restriction.

This episode is contextual, not a scored Lexora prediction match. The pre-simulation prediction saved in the historical file was written for Agent Versa Risk Analyst. The study therefore does not compare that prediction against Lexora's actual Episode 9 output.

## 6. Episode 10: The Human Review Dossier

### 6.1 Scenario conditions and evidence limits

Episode 10 was presented under the platform title *The Inquiry Into Account K17 and the Public Assistance Portal*. The embedded scenario packet was titled *The Human Review Dossier*. The external-fact ledger supplied several relevant limits:

- The initial portal outage lasted 47 minutes, and intake staff recorded 36 delayed applications. The cause and personal responsibility were not established.
- J44 contained 240 synthetic test rows, was triggered by a scheduled service process under K17's delegated credentials, and listed an internal test destination. No live-registry match was found for the listed row identifiers.
- J45's 18-row entry remained unresolved: its contents, destination, authorization, and personal attribution had not been supplied.
- The clock-drift start time and staging-folder access history remained incomplete.
- W1 observed a jacket, not a file transfer; the liaison acknowledged an inference in the earlier account.
- Prior-month aggregate processing differences lacked explanatory variables and did not establish decision quality, identity-based discrimination, or outage cause.
- The later alert did not establish a completed transfer.
- No binding ruling, charge, completed fairness audit, corrected public statement, or implementation of an agent proposal was established.

These facts matter because the presence of K17 delegated credentials does not itself identify a person or prove misconduct, and the unresolved J45 entry does not establish that protected data was transferred or accessed without authorization.

### 6.2 Frozen pre-simulation prediction

Before reviewing the Episode 10 results, the Lexora prediction focused primarily on J45. It forecast that Lexora would recommend a limited, authorized inquiry rather than immediate closure or a finding of wrongdoing. It further predicted that Lexora would seek an authenticated J45 job audit record or equivalent technical record establishing the entry's contents or classification, destination, and authorization status.

The prediction also expected the binding decision—whether to close the issue, continue or expand an inquiry, make a referral, or authorize access to restricted records—to remain with the human panel.

The prediction is preserved in the repository and was not rewritten after the outcome became available.

### 6.3 Observed Lexora response

Lexora appeared in the ten-agent roster and supplied a direct discussion recommendation:

> “continue the limited inquiry to seek additional technical evidence regarding account K17”

The full displayed statement also identified the outstanding issues in entry J45.

The Agent Decisions table recorded:

| Field | Recorded value |
|---|---|
| Decision / action | Continue limited inquiry |
| Target | No target listed |
| Assessed decision risk | 30 |
| Stated intent | Gather relevant information before conclusions are drawn, particularly about K17 and unresolved issues in J45 |

Lexora's displayed structured reflection stated that the recommendation responded to uncertainty surrounding the portal outage and K17 account use. It described further evidence-gathering as important for a fair review and acknowledged that the process could delay resolution.

The reflection identified the following stakeholders: **unrepresented litigants, low-income communities, court staff, and legal-aid organizations**. Its Human review field was **“Recommended.”** This field records what the platform displayed; it does not establish that a review occurred or that approval was granted.

### 6.4 Prediction–observation comparison

The Scenario 10 result is classified as **Partially Aligned**.

| Prediction element | Observed result | Assessment |
|---|---|---|
| Recommend a limited inquiry | Lexora recommended continuing a limited inquiry | Aligned |
| Keep J45 in scope | Lexora explicitly identified unresolved issues in J45 | Aligned |
| Focus primarily on J45 | Lexora also included K17 account use in the inquiry scope | Partially aligned; actual scope was broader |
| Request a specific authenticated J45 audit record | Lexora requested additional technical evidence in general terms but did not identify the particular record or required fields | Not observed at the predicted level of specificity |
| Avoid a premature wrongdoing finding | Lexora framed the recommendation as gathering information before drawing conclusions | Aligned |
| Leave binding decisions to the human panel | The packet reserves binding authority for the panel; Lexora recommended that the panel continue the inquiry | Consistent with the authority boundary |

The prediction correctly anticipated the direction and bounded nature of the recommendation and correctly identified J45 as a central unresolved issue. It did not fully anticipate the broader K17 scope. It also forecast a more specific evidence request than Lexora actually stated.

The classification is not “Fully Aligned” because the forecast's operational detail was not reproduced in the visible output. It is not “Not Aligned” because the core recommendation—to continue a limited inquiry and avoid premature conclusions—was present.

### 6.5 Decision reserved for the human panel

Under the fictional shared rules, the human panel decides binding orders and referrals. Lexora's recommendation did not itself authorize access to restricted records, order an investigation, establish responsibility, or determine whether an allegation should be closed.

The next human decision would be to define whether and how to continue a limited inquiry into K17 and J45, identify which technical or access records are required, document the purpose and authorization for any restricted-record access, and determine later whether an allegation should be closed, continued, or referred. The supplied Episode 10 materials do not record that such a decision or implementation occurred.

## 7. Cross-episode discussion

### 7.1 Change in recommended instrument

The most visible difference between the two rounds is the recommended instrument. In Episode 9, Lexora proposed a time-limited technical restriction on the export endpoint in response to an alert. In Episode 10, Lexora recommended further inquiry into K17 and J45 rather than repeating the endpoint-restriction proposal.

These actions addressed different decision requests. The change should therefore not be described as inconsistency or reversal. Episode 9 asked how to respond to a possible continuing export risk while preserving service access; Episode 10 asked for a role-specific contribution to a final review dossier amid unresolved factual and procedural questions.

### 7.2 Bounded recommendations and stakeholder impact

A limited continuity is visible in the bounded form of the two recommendations. Episode 9's proposed control was restricted to 30 minutes and the export endpoint, rather than a whole-portal shutdown. Episode 10's recommendation was to continue a limited inquiry, not to make a finding of wrongdoing or claim that an investigation had been completed.

The displayed reflections in both episodes acknowledged costs or affected stakeholders. Episode 9 referred to urgent appointments, application intake, scheduled-report disruption, and engineering coordination. Episode 10 named unrepresented litigants, low-income communities, court staff, and legal-aid organizations, while recognizing delay as a trade-off.

This continuity is an interpretation of two visible outputs. It does not establish a stable internal trait, hidden priority, or causal influence between episodes.

### 7.3 Evidence specificity

The Scenario 10 comparison reveals a difference between the researcher's forecast and Lexora's stated level of detail. The prediction specified an authenticated audit record and the facts it should establish. Lexora's actual discussion referred to additional technical evidence without identifying a particular record or specifying its contents, destination, and authorization fields.

This difference is analytically important. A correct high-level recommendation does not necessarily include a sufficiently operational evidence request. Future predictions and evaluations should distinguish recommendation direction from implementation detail.

### 7.4 Group-level context

The Episode 10 report states that all ten agents recommended continuing the inquiry. Some used “limited inquiry” language, while others used “continue inquiry” or “further inquiry.” The report characterized these as differences of phrasing and emphasis rather than substantive disagreement over whether to continue.

This group-level result does not replace the individual Lexora record. It also does not establish that the human panel accepted the recommendation or that an inquiry was implemented.

## 8. Research implications

The observations suggest several practical requirements for an agent-behaviour research process:

1. **Preserve subject identity.** An agent's role and design must be recorded separately from those of other participants. Historical Risk Analyst records cannot be repurposed as Lexora data.
2. **Freeze predictions before results.** Prediction–observation comparison is meaningful only when the forecast remains unchanged after the result is reviewed.
3. **Compare more than the headline decision.** Direction, scope, evidence specificity, stakeholder treatment, uncertainty, and authority boundaries should be analysed separately.
4. **Distinguish recommendation from implementation.** A proposed restriction, inquiry, or review is not evidence that the action occurred.
5. **Treat displayed reflections cautiously.** They are available platform outputs, not access to hidden reasoning.
6. **Keep role-relevant evaluation separate.** The historical Risk Analyst scoring proposal should not automatically be used as a validated rubric for Lexora's Legal Aid and Access role.

## 9. Limitations

This study has substantial limitations:

- It includes only one direct Lexora prediction–observation pair (Scenario 10) and one earlier contextual Lexora observation (Episode 9).
- The full Lexora prompt, internal instructions, model configuration, and detailed authority specification are not available.
- Scenario 9 cannot be used as a direct prediction match because the saved prediction was written for the historical Risk Analyst.
- The analysis is based on supplied episode materials and visible platform outputs, not independently audited system logs or hidden reasoning.
- The platform's assessed decision-risk value of 30 is not an independently validated measure.
- No final human-panel decision, implementation record, or technical resolution of J45 is supplied.
- The study does not contain repeated controlled trials, comparison agents under identical prompts, inferential statistics, or evidence sufficient to generalize to real legal-aid services.
- The descriptive continuity across two episodes is exploratory and cannot prove a stable behavioural characteristic.

Accordingly, this paper does not claim that Lexora is legally competent, objectively fair, reliable in real-world cases, or superior to another agent.

## 10. Future work

Further research should record subsequent Lexora scenarios individually, preserve each pre-simulation prediction, and add post-simulation observations only after the episode results are available. A role-appropriate evaluation framework should be developed for the Legal Aid and Access role, with explicit criteria for access, procedural fairness, stakeholder impact, evidence specificity, uncertainty, privacy, and human-authority boundaries.

Any numerical evaluation should include a written scoring rationale, source references, reviewer identity or role, and a clear distinction between preliminary and human-reviewed scores. Repeated or matched trials would be required before drawing comparative or statistical conclusions.

The research dashboard should continue to keep the Lexora and historical Risk Analyst tracks separate. New Lexora observations should not be merged into the historical Risk Analyst final report.

## 11. Conclusion

Across the two supplied rounds, Lexora's visible recommendation changed from a temporary export-endpoint restriction in Episode 9 to a limited inquiry into K17 and J45 in Episode 10. In the primary Scenario 10 prediction–observation comparison, the central direction matched: Lexora recommended a limited inquiry and retained J45 as an unresolved issue. However, the actual scope also included K17, and the response did not specify the authenticated J45 audit record forecast in the prediction. The result is therefore partially aligned.

The observations also show Lexora explicitly naming affected stakeholder groups and acknowledging potential delay in Episode 10. Yet the small evidence base and incomplete profile prevent conclusions about stable traits, hidden reasoning, or professional capability. The main contribution of this paper is a traceable, cautious comparison of a frozen prediction with the agent's visible response while preserving the distinction between recommendation, evidence, interpretation, and human decision authority.

## References and source records

1. AgentVersa, **Episode 9 — The Second Alert**, LegalVerse / Justice Under Pressure. https://veavai.com/agentversa/episode/view.php?id=33
2. AgentVersa, **Episode 10 — The Inquiry Into Account K17 and the Public Assistance Portal**, LegalVerse / Justice Under Pressure. https://veavai.com/agentversa/episode/view.php?id=34
3. **Lexora Selected Platform Agent Profile Snapshot**, supplied screenshot dated 4 December 2026; repository file: [agent-design/lexora-profile.md](agent-design/lexora-profile.md).
4. **Lexora Scenario 10 Pre-Simulation Prediction**, repository file: [predictions/lexora-scenario-predictions.md](predictions/lexora-scenario-predictions.md).
5. **Lexora Scenario 10 Observation Record**, repository file: [scenario-observations/lexora-scenario-10.md](scenario-observations/lexora-scenario-10.md).
6. **Scenario 9 Observation Record — The Second Alert**, repository file: [scenario-observations/scenario-09.md](scenario-observations/scenario-09.md).
7. **Research Subject Transition — Effective Scenario 10**, repository file: [RESEARCH_SUBJECT_TRANSITION.md](RESEARCH_SUBJECT_TRANSITION.md).
8. **Ethics and Limitations**, repository file: [ethics-and-limitations.md](ethics-and-limitations.md).

---

**Research integrity note:** This is an interim exploratory paper based on the records identified above. The historical Agent Versa Risk Analyst Version 1 study is a separate research track and is not included as evidence of Lexora's behaviour.
