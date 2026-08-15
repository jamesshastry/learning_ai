---
type: Talk Notes
title: "Agentic AI Applications for Mental Health: From Chatbots to Clinical Orchestration"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "94"
speaker: Venkat Bhat
speaker_org: University of Toronto
session_type: talk
video: https://youtube.com/watch?v=bNAEeyrrj6g
tags: [mental-health, clinical-ai, multi-agent-systems, clinical-trials, human-in-the-loop, safety-guardrails, medical-education, workflow-automation]
timestamp: 2026-08-13T00:00:00Z
---

# Agentic AI Applications for Mental Health: From Chatbots to Clinical Orchestration

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Venkat Bhat (University of Toronto)
**Video:** [YouTube](https://youtube.com/watch?v=bNAEeyrrj6g)

## TL;DR
Venkat Bhat, a psychiatrist and clinician-scientist who leads the AI for Mental Health program at the University of Toronto, describes a repeatable paradigm for putting agents into psychiatric care: pick a concrete clinical workflow, build a single- or multi-agent automation for it, validate it in a sandbox with a bot playing the end user, then run a two-to-three-year clinical trial to see whether it survives contact with real care. He organizes the work around a framework developed three or four years ago — collaborative, assistive, and semi-autonomous agents with a human in the loop — and walks through deployed or trial-bound examples in clinical care (automated measurement-based care scales, a multi-agent DSM/SCID diagnostic interviewer), education (multi-agent simulation of resident interviewing and psychotherapy training), research (partial automation of systematic reviews, meta-analyses, and EEG processing), and quality improvement (multimodal inference of the Working Alliance Inventory in virtual visits). His central caution is empirical rather than ideological: agents lose their guardrails past a certain level of interaction complexity, safety guardrail strength materially changes how an agent is perceived, and non-inferiority on a task is not the same as adoption once change management, service redesign, and cost-benefit enter the picture. The closing point is the field's evidence gap — essentially one randomized controlled trial of GenAI-based mental health tools exists, going on two.

## Key Takeaways
- The lab's standard paradigm is three-stage: identify an automatable clinical workflow, build a single-agent or multi-agent system for it, validate in a sandbox/simulation with a bot playing the end user, then run a 2–3 year clinical trial.
- The organizing framework, developed three to four years ago, is a spectrum of **collaborative, assistive, and semi-autonomous agents** with an explicit human-in-the-loop role at each level; the AI scribe is the one generative-AI use clinicians already recognize, and nearly everything else still needs evidence.
- Measurement-based care (the mental health analogue of blood sugar for diabetes or blood pressure for hypertension) has been hard to operationalize for over two decades; they automated generating PHQ and GAD-7 scales from unstructured encounter data and prompt clinicians when the information was never collected. This is moving to trials through Epic at their hospital sites.
- A multi-agent diagnostic interviewer built on the operationalized DSM (the SCID) splits roles across an interviewer agent, an overseer that blocks premature module advancement and enforces the SCID's skip logic, and an orchestrator/diagnoser. It performed well against bot patients with complicated DSM presentations and is now in clinical trials, deliberately scoped to mild-to-moderate symptoms rather than severe psychosis, depression, or Alzheimer's.
- On the education side, competencies from both Canadian and US boards were decomposed and simulated with a three-role multi-agent system (patient bot, clinician bot, resident bot) to test whether the 10-year training pipeline (4 years medical school + 4–6 years residency) can be compressed — attaining competencies in three or four years instead of five. Seven of the largest clinical training programs are being lined up for a two-arm deployment.
- Research automation is deliberately not end-to-end: specific points inside the systematic review / meta-analysis pipeline are automated (quantitative screening and comparison work that takes RAs hours to weeks, plus qualitative thematic analysis), with the human retained in the loop. The same partial-automation pattern was applied to EEG data processing.
- A quality-improvement project used multimodal unstructured data streams from virtual visits to produce the **Working Alliance Inventory**, the standard proxy for patient–physician relationship quality, prompted by the pandemic-era shift from in-person to virtual assessment.
- Agents forced to deliver motivational interviewing degrade past a certain level of complexity and lose their guardrails; separately, comparing low- versus high-safety-guardrail configurations showed guardrail strength significantly affects how the agent is perceived.
- Clinical trials are run not just for efficacy but because non-inferiority to a human at a task is insufficient — change management, service redesign, and cost-benefit determine adoption, so mixed methods and cost-benefit analysis are built in.

## Detailed Notes

### 00:02 — Who is speaking and why
Bhat introduces himself as based at the University of Toronto, where he leads the AI for Mental Health program, and as national mental health community-of-practice lead within the Temerty centre for AI in medicine, which brings together universities across Canada. He is a psychiatrist and clinician-scientist. His original draw to the field was that many AI developments were modeled on the brain — deep learning as cortical representation, reinforcement learning as subcortical — and one third of his program is reverse-engineering these systems (explicitly out of scope for this talk). The remaining two thirds, the subject of the talk, is automating clinical workflows in mental health. He frames the paradigm up front: identify a workflow, build a single- or multi-agent automation, prove it in a sandbox with a bot as the end user, and then — differentiating himself from most speakers at the summit — run actual clinical trials. His trials span depression, PTSD, anxiety, prevention, and more recently mental health and Alzheimer's.

### 02:28 — Scope and ground rules
Everything presented is published, in the public domain, or coming out within two or three weeks; the talk is deliberately big-picture rather than detailed. He restates the pipeline — simulation validation followed by two-to-three-year clinical trials — and again sets aside the interpretability third of his program.

### 03:26 — The cornerstone framework: assistive, collaborative, semi-autonomous
Three or four years ago, as levels-of-autonomy thinking took hold, the group asked what autonomy would mean in mental health clinical care. The answer was a framework of collaborative, assistive, and semi-autonomous agents in a human-in-the-loop model, with a companion view enumerating candidate capabilities at each level. Bhat calls this the one slide to take home and returns to it later. The AI scribe is the single generative-AI capability most clinicians already identify with and use; the rest of the map still requires substantial evidence.

### 04:51 — Clinical care: automating the clinic end to end
He shows his own day-to-day clinic decomposed into intake agents and per-stage agents across the full workflow — from first seeing a patient through discharge — with front-end and back-end views. Each has been published, and clinical trials are now being worked toward. The trials exist because task-level non-inferiority to a human is not enough: ecosystem changes, change management, and service redesign all have to happen, so mixed methods probe what adoption actually requires even for an efficacious tool, and cost-benefit is included as a critical factor.

### 05:48 — Measurement-based care and multi-agent diagnostic interviewing
Measurement-based care is known to make a difference in mental health and is the analogue of blood sugar in diabetes or blood pressure in hypertension, delivered through clinician- or patient-completed scales like the PHQ or GAD-7 — yet for over two decades it has been difficult to get these completed. Their system takes unstructured data (think of an ambient scribe, one step further) to generate the scales and to prompt clinicians who have not collected the information; it is moving to trials through Epic at their hospital sites. The second example is a multi-agent system for diagnostic interviewing built on the operationalized DSM, the SCID: one agent asks the questions, another oversees and refuses to let the interview move to the next module while following the SCID's skip logic, and an orchestrator/diagnoser sits above them. With a bot playing the patient across complicated DSM diagnoses it performed well, and it is now in clinical trials purposefully positioned at mild-to-moderate symptoms, since someone with severe psychosis, depression, or Alzheimer's will not be able to use it.

### 07:23 — Education: compressing competency acquisition
Bhat acknowledges deskilling — trainees using GPT instead of learning — as a legitimate concern needing separate treatment. His group's angle is the opposite question: training a clinician takes ten years (four of medical school, four to six of residency), so can agentic AI accelerate competency acquisition? They decomposed the competencies trainees must attain by end of training, checked each against the respective Canadian and US boards, and built a multi-agent system with a bot patient, a bot clinician, and a bot resident. Since residents and medical students learn clinical interviewing — the core clinical skill — by doing it repeatedly, presenting to a supervising clinician, and getting feedback, the whole loop is simulated. Seven of the largest clinical training programs are being enlisted for a two-arm study: training as usual versus training augmented by the system, testing whether competencies arrive in three or four years instead of five. He immediately tempers this with his clinical-trialist skepticism: most of these things will not work as expected, but the few that do will be transformative. A variant of the same design teaches residents basic psychotherapy principles — cognitive behavioral therapy and motivational interviewing — by interviewing a patient within those frameworks.

### 09:27 — Research: partial automation of evidence synthesis
Having spent five to ten years on systematic reviews and meta-analyses, Bhat expects living systematic reviews and meta-analyses within a couple of years. Their approach is explicitly not end-to-end automation but targeting specific points in the pipeline — e.g. the hours-to-weeks of research-assistant labor spent going through and comparing where errors are while pulling publications. One paper covers the quantitative side; the same was done on the qualitative side, comparing themes from human thematic analysis against generative-AI-produced themes. The work used previous GPT versions, though he does not think current versions change the conclusion: up to a certain level of complexity, and at particular points within the workflow, automation works — with the human still in the loop. The identical pattern was applied to EEG data processing.

### 10:52 — Quality improvement: measuring the therapeutic alliance in virtual care
During the pandemic, clinicians shifted from in-person to virtual assessment, raising the question of what happens to the patient–physician relationship. Using multimodal unstructured data streams, the group produced the Working Alliance Inventory — the standard proxy for that relationship — from virtual encounters. This is gradually moving into clinical trials. He then returns to the cornerstone slide, situating the examples across assistive, collaborative, and semi-autonomous agents.

### 11:56 — Where agents break: complexity and guardrails
Turning to therapy delivery, published work forced agents to conduct motivational interviewing and found that beyond a certain level of complexity the agent cannot perform and loses its guardrails. A follow-on study on independent therapy delivery examined the nature of the interaction and the importance of the value system inside it, comparing low- versus high-safety-guardrail configurations, and showed guardrail strength significantly affects how the agent is perceived.

### 12:52 — The evidence gap
Surveying what the world is doing in this domain, Bhat's closing point is that despite everything these agents could do, there is only one randomized controlled trial — going on two, counting Therabot last year — of GenAI-based tools. He frames this as a critical need and the focus of his team's work.

## Notable Quotes
- "it's not enough if at that particular workflow the agent is non-inferior to the human doing the task."
- "most of these things are not going to work at least in the way we think it would work but the few things which would work will have a transformative effect"
- "we essentially forced the agent to be able to do motivational interviewing and after a certain level of complexity it is not able to perform it loses its guard rails."
- "in spite of all the the the possibilities for what these agents could do, there's only one randomized control trial now coming to two"

## Concepts Introduced
- [[Collaborative Assistive Semi-Autonomous Agents]] — a three-level framework for agent autonomy in mental health care, each level pairing agent capability with a defined human-in-the-loop role
- [[Simulation-to-Clinical-Trial Pipeline]] — validating an agent in a sandbox against a bot end user, then testing it in a two-to-three-year clinical trial with mixed methods and cost-benefit analysis
- [[Measurement-Based Care]] — routine symptom quantification (PHQ, GAD-7) as mental health's analogue of blood glucose or blood pressure, here generated automatically from unstructured encounter data
- [[Multi-Agent Diagnostic Interviewing]] — a SCID-based system splitting interviewer, skip-logic overseer, and orchestrator/diagnoser roles across separate agents
- [[Competency-Based Training Simulation]] — patient, clinician, and resident bots simulating the interview-and-feedback loop to compress time-to-competency in clinical training
- [[Working Alliance Inventory]] — the standard proxy for patient–physician relationship quality, inferred multimodally from virtual visit data
- [[Safety Guardrail Degradation]] — the observed failure mode where a therapy-delivering agent loses its guardrails past a threshold of interaction complexity
