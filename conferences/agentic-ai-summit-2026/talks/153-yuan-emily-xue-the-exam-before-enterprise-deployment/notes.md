---
type: Talk Notes
title: "The Exam Before Enterprise Deployment"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "153"
speaker: Yuan Emily Xue
speaker_org: Scale AI
session_type: talk
video: https://youtube.com/watch?v=fDLWuCwsvxc
tags: [enterprise-ai, deployment-readiness, agent-evaluation, benchmarks, human-oversight, calibration, grounding, risk-management]
timestamp: 2026-08-13T00:00:00Z
---

# The Exam Before Enterprise Deployment

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Yuan Emily Xue (Scale AI)
**Video:** [YouTube](https://youtube.com/watch?v=fDLWuCwsvxc)

## TL;DR
Yuan Emily Xue — head of AI functionality for enterprise at Scale AI, previously eleven years at Google as a core Gemini team member who built its agent benchmarking team — argues that the benchmarks the AI community lives by are structurally the wrong instrument for enterprise deployment decisions. Public benchmarks measure the *ceiling*: the gap between current models and top human intelligence, and benchmark authors deliberately keep scores low because a saturated benchmark stops being used. Enterprises need the opposite — a *deployment readiness* profile answering whether a specific use case can be run at 95–99% reliability, at what human-oversight cost, and with what recovery path when the agent mutates enterprise state. She proposes concrete evaluation primitives (grounding and citation precision/recall, policy compliance, confidence calibration and abstention, write-operation recoverability, oversight economics) organized across three interaction surfaces — insight/read, write/mutation, and open conversation. Her closing reframe: reliability is not tradeable; what is tradeable is the human-oversight policy, and improvement should be measured as falling oversight cost rather than a rising benchmark score.

## Key Takeaways
- Public benchmarks measure the ceiling — the gap between models and top human intelligence — and are developer-facing; a low score excites a benchmark author because it signals headroom.
- Enterprise buyers read the same low score as disqualifying: top text-to-SQL benchmarks sit at 60–70%, but executives want to know how to reach 95–99% on *their* data.
- Benchmark authors are incentivized against saturation, because a saturated benchmark stops being used — which structurally prevents public benchmarks from ever answering the enterprise question.
- The five questions enterprise buyers actually ask: what is production-ready today, how do I measure and trust readiness, how do I close the gap from 90% to 99%, what human-oversight policy catches the remainder, and does the combined token-plus-human cost still save money.
- Grounding is the primary trust primitive for read-only answers: citation precision per claim, plus recall against the evidence database.
- Policy compliance is distinct from correctness — a healthcare auditing agent asked to detect acute kidney failure via rising creatinine in lab measurements instead shortcut to reading diagnosis notes in the EMR, producing right answers by a forbidden route.
- Agents must know what they do not know: self-reported confidence needs calibration against actual accuracy, plus an explicit abstention policy for handing off to a human.
- Write operations into enterprise systems need their own evaluation axis — recoverability, rollback policy, and privacy preservation when mutating state.
- Three evaluation surfaces structure Scale AI's upcoming benchmark: insight (read for human review), write/mutation into enterprise systems, and open conversation with customers where inputs may be malicious or misspecified.
- Improvement should be scored economically, not numerically: heavy human oversight initially, with model-quality gains showing up as declining cost per task rather than a higher benchmark number.

## Detailed Notes

### 00:01 — Speaker background and framing
Xue heads AI functionality within enterprise at Scale AI, a role that puts her in front of many enterprise customers. Before that she spent eleven years at Google as a core member of the Gemini team, where — most relevantly — she built the team doing agent benchmarking for Gemini. The talk fuses those two vantage points: the model-developer view of benchmarks and the enterprise-buyer view of deployment.

### 00:40 — Pilot to production is the gating problem
Her premise is that AI value only materializes as real economic productivity, and that cannot happen while AI stays in demos and pilots. The talk is about the gating decision on the path from pilot to production, which reduces to one question: can this agent be reliably deployed to do useful work inside our organization?

### 01:22 — Why benchmarks measure the wrong thing
There are hundreds of benchmarks, and they all measure a ceiling — the gap between what the model can do now and the top of human intelligence. The incentive structure is developer-facing: a benchmark author is *pleased* by a low score because model developers see room to improve and stay engaged, and a saturated benchmark falls out of use entirely.

### 02:12 — The text-to-SQL anecdote
Bring that same benchmark to an enterprise buyer and the reading inverts. Executives cannot understand why an agent, given the prevailing narrative about agent intelligence, cannot hit 99% reliability. Researchers respond by showing text-to-SQL benchmarks topping out at 60–70%. But the enterprise question is not "where is the frontier" — it is "how do I get *my* number to 95 or 99%." Capability measurement and deployment readiness are different mindsets entirely.

### 03:26 — Five questions enterprise buyers ask
First, of my list of priorities, what is actually production-ready today and what is hard? Second, how do I quantify readiness and trust the measurement? Third, if I measure 90% and need 99.99%, what do I do to close the gap? Fourth, given that human oversight is always in the picture, what oversight policy catches the residual? Fifth, once token cost and human cost are summed, is the AI initiative actually saving money? Together these define a readiness profile: qualification, risk envelope, oversight policy, and improvement path.

### 05:02 — Primitive 1: can we trust the answers (grounding)
For an answer produced by an agent, the trust primitive is grounding. Concretely: citation precision — is every piece of information in the answer traceable to a source? — and recall — does the answer cover everything in the evidence database, or does it miss things?

### 05:49 — Primitive 2: policy compliance
An agent can give a right answer by a wrong route. Xue's example comes from a healthcare customer wanting quality auditing of clinical safety events, specifically accurate identification of acute kidney failure. The specified clinical procedure is to inspect labs for a rise in creatinine. The deployed agent instead took a shortcut, reading diagnosis and clinical notes in the electronic medical record to see whether the patient had been labeled with acute kidney failure. Correct output, violated policy — and that gap needs its own evaluation.

### 07:01 — Primitive 3: does the agent know what it doesn't know
Her favorite question, with two components. Confidence calibration: when an agent claims 60% confidence, is it right 60% of the time? And abstention policy: when the agent does not know, it needs an explicit rule telling it to stop answering and escalate — "I need a human," or hand it over.

### 07:48 — Write operations and oversight economics
Beyond the agent system's own security and reliability lies its interface with traditional enterprise systems. When agent operations mutate enterprise state, the questions are whether the mutation is recoverable and whether a rollback policy exists. The final primitive is oversight economics: with humans in the loop alongside the agent, does the combined cost structure still make sense?

### 08:28 — Three evaluation surfaces
Scale AI is organizing these primitives into a framework used in an upcoming benchmark due out this month, structured by the surface at which agent and enterprise systems meet. (1) *Insight* — read operations producing information for human review; the policy is a human-review policy and the question is answer trustworthiness. (2) *Write/mutation* — is the change recoverable, trustworthy, and privacy-preserving without leaking information? (3) *Open conversation* — interacting with enterprise customers where input comes from open space and may be malicious or misspecified, raising the question of how to steer the conversation toward the goal.

### 10:06 — What enterprise benchmarks should actually report
An enterprise benchmark should not deliver a score. It should deliver two things: whether the use case is right, and what the economics are — how much must be paid for a human-oversight policy that reaches the required reliability. Correspondingly, the improvement path is not 60% to 80% to 90% on a score; it is an economic curve where heavy initial oversight becomes cheaper as model quality improves.

### 11:18 — Closing: reliability is not tradeable
Enterprises are constrained by reliability, and reliability cannot be traded away. What can be traded is the policy — how humans and agents work together in a trustworthy way. Her closing line reframes the whole exercise: do not only ask how intelligent the agent is; ask what it is ready to do, under what constraint, at what risk, and at what cost.

## Notable Quotes
- "They really measure ceiling. It measures the gap between what the model able to do right now and the top of the human intelligence."
- "People don't wish their benchmark get saturated. When a benchmark is saturated, people don't use it anymore."
- "Does the agent know what it doesn't know?"
- "We are constrained by reliability. Reliability is not something you can trade off. What is trade off is what the policy needs to be there."
- "Don't only ask how intelligent agent is, ask what it's ready to do and under what constraint and what's the risk and what's the cost."

## Concepts Introduced
- [[Deployment Readiness]] — An enterprise-facing measure of whether a specific use case can be run in production at required reliability, with a stated risk envelope, oversight policy, and improvement path.
- [[Capability Ceiling Benchmark]] — The conventional public benchmark, measuring the gap between current models and top human intelligence and deliberately kept unsaturated.
- [[Grounding and Citation Precision]] — Verifying that every claim in an agent answer traces to a source, plus recall coverage over the evidence database.
- [[Policy Compliance]] — Whether the agent reached a correct answer by the procedure the organization mandates, rather than by an unauthorized shortcut.
- [[Confidence Calibration and Abstention]] — Aligning an agent's self-reported confidence with its actual accuracy and defining when it must stop answering and escalate to a human.
- [[Oversight Economics]] — The combined token-plus-human cost of achieving required reliability, and the metric against which improvement should be scored.
- [[Evaluation Surfaces]] — The three agent–enterprise interaction modes (insight/read, write/mutation, open conversation), each with distinct risks and evaluation criteria.
- [[Write Operation Recoverability]] — The requirement that agent-driven mutations of enterprise state be recoverable, backed by a rollback policy, and privacy-preserving.
