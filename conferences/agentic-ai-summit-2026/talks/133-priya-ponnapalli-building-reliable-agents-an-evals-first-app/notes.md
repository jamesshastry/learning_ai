---
type: Talk Notes
title: "Building Reliable Agents: An Evals First Approach"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "133"
speaker: Priya Ponnapalli
speaker_org: Scale AI
session_type: talk
video: https://youtube.com/watch?v=msNGcO_kdmQ
tags: [agent-evaluation, enterprise-ai, reliability, layered-evals, human-in-the-loop, regulated-industries, grader-calibration, production-readiness]
timestamp: 2026-08-13T00:00:00Z
---

# Building Reliable Agents: An Evals First Approach

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Priya Ponnapalli (Scale AI)
**Video:** [YouTube](https://youtube.com/watch?v=msNGcO_kdmQ)

## TL;DR
Ponnapalli, SVP of Engineering at Scale AI, frames enterprise agent reliability as the problem of extracting deterministic business outcomes from inherently stochastic technology — a gap that matters far more in regulated settings (defense, healthcare, finance, telco) than in consumer productivity agents, where an agent wrong 5% of the time is a liability, not an inconvenience. Scale's answer is an evals-first approach: every production agent must clear eight engineering gates, and evaluation is treated as a *system* reliability capability spanning model, prompts, tools, orchestration, and environment rather than model output text. The core is a four-layer eval framework — L0 business KPIs, L1 black-box task success, L2 component evals, L3 diagnostics — kept separate but causally linked, with the explicit warning that teams often over-optimize L2/L3 without moving L1. Two case studies (an oil-well casing design agent whose deterministic core guarantees 100% numerical fidelity, and a financial due diligence agent that cut four-to-six weeks down to two days) show the framework applied end to end, with SME-built evals, calibrated and synthetically expanded grader sets, and limited production rollouts used to grow eval data. The recurring thesis: evals are living assets and the customer's real IP moat, since models can be swapped underneath a stable eval suite.

## Key Takeaways
- The central tension: the technology is inherently stochastic, but enterprises need deterministic business outcomes. Scale's mission is reliable AI for high-stakes decisions, and its approach is eval-first.
- Context for the approach: 90% of frontier labs use Scale's data engine, and Scale builds AI applications for the US Department of Defense and the Defense Innovation Unit as well as regulated enterprises in healthcare, finance, and telco — including work with the Mayo Clinic on agents for patient care.
- "Mostly right" is not good enough. Citing an MIT study referenced earlier that day, 95% of AI pilots never reach production; an agent wrong 5% of the time means a wrong invoice number, a misstatement in a compliance filing, or a bad write to a production database thousands of systems depend on.
- Every production agent at Scale passes **eight engineering gates** covering data privacy, access control (AuthZ/AuthN), and — the talk's focus — rigorous evals.
- Enterprise agent evaluation is a *system* reliability capability, not model benchmarking: you evaluate model + prompts + tools + orchestration + environment (production APIs, knowledge bases, files, business workflows). Good eval design keeps tunable components separate from given ones.
- The **four-layer eval framework**: L0 business outcomes / North Star KPIs (resolution rate, cost per ticket, analyst time saved); L1 black-box task success (was the refund the correct amount? is the case record in the correct final state?); L2 component evals on subtasks (fact extraction, field selection, record changes); L3 diagnostics explaining *why* L1/L2 fail.
- L1 is the operational center of gravity — what you iterate against. A common failure mode is spending all the effort on L2/L3 optimization without confirming L1 improves.
- Casing design agent: the deterministic core keeps the engineer in charge running trusted physics-based simulators, results are checked deterministically against company standards, and the engineer approves. The agent never computes a number or drives a workflow, so numerical fidelity is 100% by design; it extracts context from hundreds of simulations, answers questions with clause-level citations, and drafts the Basis of Design (BOD).
- For that agent, L0 = annual BODs signed off by SMEs, L1 = complete/correct/review-ready docs, L2 = retrieval and context management, L3 = terminology grounding, fidelity, and recall.
- Method: build evals with SMEs, calibrate graders, and — because SME time is the bottleneck — synthetically expand SME templates and have SMEs validate the additions. Hill-climbing on L1 correctness improved terminology precision from a starting 83% and claims precision from a starting 68%, earning customer engineers' confidence and a limited production rollout.
- Financial due diligence agent for a Big Four professional services and accounting firm: same framework, L0 defined as total time to human-validated insights, cutting analyst work from four to six weeks down to two days.
- Limited production rollouts are treated as an eval-data acquisition strategy, since insufficient eval data is one of the biggest bottlenecks; traces are collected, scored, and folded back into an evolving suite.
- Process: every agent gets an **eval design review**, run with a forward-deployed engineering team embedded with the enterprise or agency, scored against a **performance maturity matrix**. Nothing ships until the scorecard is all green.
- Closing principles: evaluate systems not models; use **hybrid graders** — deterministic wherever possible, model-based where necessary, human review for calibration and high-stakes cases; and treat evals as living assets that grow over time.

## Detailed Notes

### 00:02 — Stochastic technology, deterministic outcomes
Ponnapalli introduces herself as SVP of Engineering at Scale AI, whose mission is building reliable AI systems for some of the world's most important decisions. She names the core difficulty directly: the underlying technology is inherently stochastic, yet the job is to deliver deterministic business outcomes from it. Scale's approach to that problem is eval-first.

### 00:33 — Where the approach comes from
The credibility base: 90% of frontier labs use Scale's data engine, and Scale has built AI applications for governments — the US Department of Defense and the Defense Innovation Unit — and for enterprises in regulated industries including healthcare, finance, and telco. Unlike consumer and prosumer agents used for day-to-day productivity, these settings make reliability the dominant requirement. Her sharpest example is work with the Mayo Clinic on agents to improve patient care, where the goal is literally saving lives, leaving no room for error and demanding extremely rigorous, robust, well-tested agents.

### 01:37 — Why "mostly right" fails
She cites the MIT study referenced in an earlier talk that day: 95% of AI pilots never make it to production. In an enterprise setting, an agent that is wrong even 5% of the time is a liability — a wrong number on a customer invoice, a misstatement in a compliance filing, or a bad write to a production database on which thousands of downstream systems depend. This is simply not acceptable.

### 02:19 — Eight engineering gates
Scale holds every production agent to eight engineering gates spanning data privacy, correct access control frameworks with proper AuthZ and AuthN, and more. The gate this talk drills into is rigorous evals.

### 02:46 — Evaluating systems, not models
Enterprise agent evaluation differs fundamentally from model benchmarking: it is a system reliability capability. An agent unfolds over time and interacts with a real environment, so what is evaluated is an end-to-end system — the model, the prompts, the tools, the orchestration, and the environment, which in an enterprise means production APIs, knowledge bases, files, and existing business workflows. A useful discipline is distinguishing which components can be tuned from which are given; good eval design keeps those separate.

### 03:48 — The four-layer eval framework
The framework keeps business alignment, black-box evaluation, and debuggability separate but causally linked. **L0** is business outcomes — the North Star KPIs capturing value the agent actually drives, such as resolution rate, cost per ticket, or analyst time saved. **L1** is task success, treating the agent as a black box: was the refund issued in the correct amount, is the case record in the correct final state? L1 is the operational center of agent evaluation and the score teams iterate against. **L2** opens the black box for component evals on subtasks — extracting relevant facts, choosing the right fields, producing the right record changes. **L3** is diagnostics for debugging and optimization: the *why* behind L1 and L2 failures. Because the layers form a chain, a common failure mode is teams sinking time into L3 and L2 optimization without ensuring L1 also improves.

### 05:39 — Case study: oil well casing design
Scale is helping a top oil company design wells better, including casing — the steel pipe around the well. Designing casing is typically a multi-week loop in which an engineer runs hundreds of simulations and references standards buried in PDFs and libraries. The design has two parts. The **deterministic core** keeps the engineer in charge: they run the simulations on trusted physics-based simulators, results are checked deterministically against company standards, and the engineer makes the final call approving safe well designs. The **casing design agent** follows along, extracting the right context from hundreds of simulations, answering the engineer's questions with clause-level citations grounded in the interaction, and finally producing the well design doc, known as the Basis of Design. Crucially, the agent never computes a number or drives a workflow, so numerical fidelity is 100% by construction — reducing the eval question to how well the agent answers questions and generates complete, correct BODs.

### 07:31 — Applying the layers, and hill-climbing
The same four-layer framework is instantiated: L0 is the number of annual BODs signed off by SMEs; L1 is whether the agent produces complete, correct, review-ready documents; L2 focuses on retrieval and context management; L3 covers terminology grounding, fidelity, and recall. Evals are built with SMEs and the graders are calibrated. Because SMEs are bottlenecked on time, the team synthetically expands SME templates and has the SMEs validate the additional data. Hill-climbing on L1 correctness moved terminology precision up from 83% and claims precision up from 68%, which won the confidence of the customer's well design engineers. The agent is now in limited production rollout, collecting additional production traces to score and to evolve the eval sets.

### 08:47 — Evals as the durable asset
Ponnapalli's central claim: evals are living assets and the most durable one. You can always swap out the model or redesign aspects of the agent and re-test against the same eval suite. This is the real IP moat customers invest in, and what lets them ride on top of the wave of foundation model improvements rather than being disrupted by it.

### 09:16 — Case study: financial due diligence
Working with a top-four professional services and accounting firm, Scale built a financial due diligence agent that gets analysts to the same human-validated insights in two days instead of four to six weeks. The same framework applies, with L0 defined as total time to human-validated insights and all layers built out; the team hill-climbed on L1 correctness. It too is going to production rollout, learning from every run. She underlines that having sufficient eval data is often the biggest bottleneck, so limited production rollouts are a valuable opportunity to collect data and evolve the eval suite.

### 10:13 — Process: eval design review and the maturity matrix
Every agent built at Scale gets an eval design review. A forward-deployed engineering team partners with enterprises and government agencies to build them. The team uses a performance maturity matrix as an eval scorecard for every agent, and does not ship until the scorecard is all green.

### 10:36 — Closing principles
Three principles: you are evaluating systems, not just models; use hybrid graders — deterministic wherever possible, model-based where necessary, human review for calibration and high-stakes use cases; and treat evals as living assets that grow over time. Her summary line is that evals-first is how "mostly right" becomes production ready.

## Notable Quotes
- "You have technology that is inherently stochastic and you are trying to deliver deterministic business outcomes using this."
- "If your agent is wrong even 5% of the time, that's a liability."
- "The agent never computes any number or drives any workflow. So, by design, numerical fidelity is uh 100%."
- "Evals first is how mostly right becomes production ready."

## Concepts Introduced
- [[Evals-First Development]] — building agents around a rigorous evaluation suite from the start, so reliability is engineered rather than discovered in production.
- [[Layered Eval Framework]] — Scale's L0-L3 stack separating business outcomes, black-box task success, component evals, and diagnostics while keeping them causally linked.
- [[Deterministic Core]] — an architecture where trusted deterministic tools and human sign-off own all numeric computation and workflow execution, bounding the agent's blast radius.
- [[Living Eval Assets]] — the view that eval suites are durable, continuously grown IP that outlives any particular model choice.
- [[Hybrid Graders]] — grading that is deterministic where possible, model-based where necessary, and human for calibration and high-stakes cases.
- [[Performance Maturity Matrix]] — the eval scorecard reviewed for every agent, which must be all green before shipping.
- [[SME Template Expansion]] — synthetically expanding subject-matter-expert eval templates and having SMEs validate the additions to relieve the SME time bottleneck.
