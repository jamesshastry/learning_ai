---
type: Talk Notes
title: "Trustworthy Multi-Agent AI Systems for Healthcare: Challenges & Lessons"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "93"
speaker: Krishnaram Kenthapadi
speaker_org: Oracle
session_type: talk
video: https://youtube.com/watch?v=SslOMR_YnVw
tags: [healthcare-ai, multi-agent-systems, clinical-workflows, trustworthy-ai, guardrails, ai-evaluation, medical-imaging, orchestration]
timestamp: 2026-08-13T00:00:00Z
---

# Trustworthy Multi-Agent AI Systems for Healthcare: Challenges & Lessons

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Krishnaram Kenthapadi (Oracle)
**Video:** [YouTube](https://youtube.com/watch?v=SslOMR_YnVw)

## TL;DR
Kenthapadi, chief scientist for Oracle's healthcare AI efforts, frames agentic AI in medicine as a response to a structural crisis: clinician shortage, ~80% burnout rates predating COVID, shrinking 15-minute patient visits dominated by screen time, roughly 400,000 preventable deaths a year in the US, and about $1 trillion in US administrative overhead. Oracle's answer is the Clinical AI Agent — a voice-first, multimodal product that ambiently captures medical notes from consented doctor-patient conversations, captures orders (labs, imaging, medications), and pre-visit summarizes the patient record. Its core is a multi-agent orchestrator that routes a query like "show me the recent labs" across structured and unstructured sources while holding UI and patient context, applies input and output guardrails, and dynamically chooses between a reasoning model, a smaller LLM, or deterministic Python to control latency and cost. Extending from a single application to a whole multi-agent healthcare system raises harder problems — offline evaluation that fails to transfer online, business-to-applied-science metric mapping, and omissions in summaries where recall (unlike web search) is a patient-safety property. The closing lesson is that domain understanding, clinician iteration, semantic knowledge graphs encoding healthcare nuance frontier models lack, and formal trust/safety review beat pure model development.

## Key Takeaways
- Healthcare's baseline problem is economic and human, not technical: ~80% clinician burnout in pre-COVID surveys, ~400,000 preventable US deaths, and ~$1T of US administrative burden.
- Oracle's Clinical AI Agent started with ambient note capture from consented doctor-patient conversation, then added automatic order capture (X-rays, labs, medications), then pre-visit patient summarization.
- The product is designed voice-first and multimodal, working across mobile, web, and desktop, and conditioned on both provider context (physician preferences) and patient context (visit reason, history).
- Proactivity is a design goal: when a new lab report arrives, the system suggests the next best action in the patient's care pathway.
- The multi-agent orchestrator decides, per query, whether to search structured records, unstructured notes, or both, factoring in UI context and supporting multi-turn conversation.
- Guardrails are applied on both sides — input guardrails matter especially in patient-facing settings for sensitive queries and medical-emergency escalation, plus output guardrails on agent responses.
- Latency and cost are managed by runtime routing: caching, parallel computation, and choosing between a complex reasoning model, a simpler language model, or deterministic Python code.
- Evaluation is a first-class failure mode: offline results may not transfer online when assumptions break or patient distribution shifts, and business metrics must be mapped to measurable applied-science metrics.
- Omission is the dangerous error class in clinical summarization — recall matters far more than in web search because a missed medically pertinent fact is a patient-safety event.
- A medical-imaging system for chest X-ray interpretation mirrors the architecture: an orchestrator plus sub-agents modeled on the clinical ABCDE workflow (airway, breathing, ...) run in parallel, with a synthesizer reconciling conflicting sub-agent outputs.

## Detailed Notes

### 00:02 — Framing and speaker background
The talk opens informally while slides load, with a show of hands revealing a mostly industry audience plus a sizable academic contingent. Kenthapadi introduces himself as chief scientist for healthcare AI at Oracle, roughly two years into the role, having spent the prior two decades on trustworthiness research spanning data privacy, bias, fairness, explainability, and AI observability. The problem he names up front is clinician time: hours lost to electronic health record systems and record review, at the cost of face-to-face patient interaction.

### 01:55 — The state of healthcare: burnout, errors, cost
He lays out the systemic picture. There is a shortage of physicians and clinicians more broadly, compounded by burnout and administrative overhead — surveys even before the COVID pandemic put roughly 80% of clinicians in burnout, with many quitting or planning to quit the profession. Patient face time is shrinking as physicians are asked to see more patients, and within a typical 15-minute visit a large fraction goes to the computer rather than the patient. These factors, along with other systemic ones, contribute to as many as 400,000 preventable deaths in the US alone, a problem not unique to the US. Meanwhile costs rise: an estimated $1 trillion in the US is tied to administrative burden. He calls this unsustainable and positions AI — already rapidly adopted across healthcare — as a lever to cut administrative overhead and burnout, provided it is done in a trustworthy manner that protects patient safety and satisfies regulation.

### 04:36 — The Clinical AI Agent product
The stated goal is to shift doctor time away from data entry, record search, and note typing and back toward the patient. Oracle built and deployed the Clinical AI Agent, which began with automatic medical note capture by listening to the doctor-patient conversation with the consent of both parties. On top of that it captures orders placed by the doctor — X-rays, labs, medications — and then extends further back in the workflow to pre-visit support: summarizing why the patient is there and surfacing the relevant parts of the record. The build targets are voice-first and multimodal, cross-device across mobile, web, and desktop, aware of provider preferences and patient context, and as proactive as possible — for example, suggesting the next best step in the care pathway when a new lab report arrives.

### 06:43 — The multi-agent orchestrator
Kenthapadi picks one technical component as a flavor of the system. Given a doctor viewing patient Samantha's record and asking "show me the recent labs," the orchestrator must decide whether to search structured records holding labs, unstructured data such as medical notes, or both, while incorporating UI context and patient context, and supporting multi-turn conversation. Harder variants follow the same path: side effects of Samantha's current medications, or the best course of action given past records and newly arrived results. The orchestrator holds a library of tools and skills, decides which to invoke, and wraps invocation in guardrails — input-side guardrails that matter especially in patient-facing rather than doctor-facing deployments, catching sensitive queries and escalating medical emergencies, and output-side guardrails on the agent's response.

### 08:50 — Latency and cost optimization
Containing latency and cost is treated as an engineering discipline rather than an afterthought. Named optimizations include caching, parallel computation, and runtime model routing: deciding per query whether a complex reasoning model is warranted, whether a simpler language model suffices, or whether deterministic Python code can answer outright. Making that call at runtime saves on both axes. He notes several further optimizations he will not cover.

### 09:28 — From one application to a healthcare-wide multi-agent system
Scaling from a single-application multi-agent architecture to a multi-agent healthcare system brings in many stakeholders — patients, doctors, administrative staff, payers — and many systems, notably the electronic health records, across tasks including search, document summarization, and medical coding. Getting all those agents to interact is the open problem, and much can go wrong; he points to a tutorial he and collaborators presented at a recent ACM conference on agentic systems and AI.

### 10:25 — Evaluation and the omission problem
Two failure classes get named. First, evaluation: offline results may not translate online, either because the assumptions no longer hold or because the patient distribution has shifted, and business metrics must be mapped to applied-science metrics that can actually be measured and iterated on. Second, omissions: when presenting a patient summary to a doctor, recall is extremely important in a way it is not for web search, because missing something medically pertinent is a patient-safety failure.

### 11:09 — Medical imaging: workflow-inspired sub-agents
A second system illustrates the pattern in chest X-ray interpretation, where the question is how to encode clinical workflows and leverage the tools clinicians already use. The design again pairs an orchestrator agent with sub-agents, here inspired by the ABCDE system in medical imaging (airway, breathing, and so on). Sub-agents are invoked in parallel and a synthesizer combines their potentially conflicting results to decide the best course of action.

### 12:04 — Closing lessons
Healthcare is heavily regulated, which motivates parallel work in data privacy and in bias and fairness that he skips for time. His concluding takeaways: understand the domain rather than focusing only on model development, investing equally in data validation and evaluation methodology; iterate with clinicians by understanding their needs and shipping early versions to learn from; recognize that frontier models lack healthcare-specific nuance, so domain- and task-specific knowledge should be encoded as a semantic knowledge graph and semantic data layer; and treat trust and safety as first-order, exemplified by an AI review for health process.

## Notable Quotes
- "About 80% of clinicians were experiencing burnout causing them to quit the profession."
- "Here recall is extremely important. If you miss something which is medically pertinent in the summary, that can lead to patient safety."
- "We use frontier models, but those may not have all the healthcare specific nuances."
- "It's important to iterate with the clinicians, understanding their needs, having some early version out, and iterating based on that."

## Concepts Introduced
- [[Clinical AI Agent]] — Oracle's deployed product that ambiently captures notes and orders from consented doctor-patient conversations and pre-summarizes patient records.
- [[Multi-Agent Orchestrator]] — the routing layer that picks tools/skills, chooses structured vs. unstructured retrieval, and applies guardrails per query.
- [[Input and Output Guardrails]] — pre- and post-agent checks for sensitive queries, emergency escalation, and unsafe responses.
- [[Runtime Model Routing]] — deciding at query time between a reasoning model, a simpler LLM, or deterministic code to bound latency and cost.
- [[Omission Error]] — a missing medically pertinent fact in a clinical summary, making recall a patient-safety property.
- [[Offline-Online Evaluation Gap]] — the failure of offline evaluation to transfer online when assumptions break or patient distribution shifts.
- [[ABCDE Sub-Agent Decomposition]] — chest X-ray sub-agents modeled on the clinical ABCDE workflow, run in parallel and reconciled by a synthesizer.
- [[Semantic Knowledge Graph]] — encoding domain- and task-specific healthcare knowledge that frontier models lack, alongside a semantic data layer.
