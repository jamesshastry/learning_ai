---
type: Talk Notes
title: "Spec Driven Agents: Hierarchical Specs, Tooling, and Trajectory Based Evaluation"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "134"
speaker: Srijith Rajamohan
speaker_org: Redis
session_type: talk
video: https://youtube.com/watch?v=BIBDhLDgMdE
tags: [agent-evaluation, trajectory-evaluation, tool-design, knowledge-organization, failure-modes, production-agents, redis]
timestamp: 2026-08-13T00:00:00Z
---

# Spec Driven Agents: Hierarchical Specs, Tooling, and Trajectory Based Evaluation

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Srijith Rajamohan (Redis)
**Video:** [YouTube](https://youtube.com/watch?v=BIBDhLDgMdE)

## TL;DR
Rajamohan reports on a diagnostic-and-remediation agent built at Redis to help customer support triage issues with the Redis query engine, where LLM parametric knowledge is thin (unlike SQL) and queries are highly context-dependent. The central lesson is that grading only the final answer is insufficient: correctness, completeness, and usefulness are answer-level properties, but efficiency — repeated reads, backtracking, dead-end searches — is only visible in the trajectory, and inefficient trajectories both cost tokens and degrade accuracy via context exhaustion. Two interventions moved the needle more than upgrading to a frontier model: splitting tools into always-called *setup tools* versus model-chosen *discretionary tools*, and reorganizing raw documentation into a *diagnostic playbook* (a symptom→problem-type router pointing at handbooks). Playbooks yielded a 43% token reduction and 48% error-rate reduction plus better instruction following; setup tools mainly cut trajectory variance rather than headline quality. The takeaway: measure trajectories, structure knowledge for agent access, and separate mandatory baseline context from exploratory context.

## Key Takeaways
- The agent targets Redis query-engine diagnosis for customer support, motivated by complex queries escalating all the way to the development team; the goal was unblocking customers and cutting time-to-solution.
- Unlike SQL, the LLM's parametric knowledge of the Redis query engine is limited and frequently wrong, forcing a skills-and-tools agent running a *clarify → diagnose → confirm* loop.
- Failure modes fall into four buckets: correctness (wrong paths, misread metrics — hallucinations), completeness (diagnoses only part of the issue), usefulness (too much/too generic to be actionable, or advice that violates semantic intent), and efficiency (a trajectory property).
- Example of a semantic-intent violation: telling a user whose query is slow to "reduce the number of search terms" — technically correct, but does not serve their purpose.
- Tool architecture split: **setup tools** are always invoked at startup (analogous to job onboarding) so the agent knows the landscape; **discretionary tools** are chosen by the model per problem.
- Tool overload is real: the "full" tool set (a superset of "minimal", with pre-composed tools like `get_slowest_shard` alongside `get_shard_info`) was *slower* and marginally worse in quality than minimal. Tool orthogonality/separability matters — if the agent cannot tell whether to call B or C, that is a problem.
- Setup tools and minimal scored similarly on headline metrics, but drilling into trajectories showed minimal-without-setup-tools produced far more unique tool-call sequences; setup tools reduce per-step decision-making and hence variance and inconsistency.
- The diagnostic playbook (router mapping symptoms → problem type → handbook(s), plus the handbooks themselves) beat reading raw guides on answer grounding, specificity, first-pass success, and dead-end rate — with 43% fewer total tokens and a 48% lower total error rate.
- Users arrive with *concerns*, not symptoms; the agent's job is mapping concern → symptom(s), and the engineer's job is making that mapping easy.

## Detailed Notes

### 00:00 — The problem: diagnosing Redis query-engine issues
Rajamohan, who until recently headed AI research at Redis, introduces a diagnostic and remediation agent built for the Redis query engine. It was built primarily to assist customer support agents. Redis already provides a rich tool suite and extensive documentation, yet complex queries kept escalating to the development team — not a sustainable path. The agent aims to unblock those cases and reduce time-to-solution.

### 00:49 — Why this is hard
Unlike SQL, where models have strong parametric knowledge, the LLM's built-in knowledge of the Redis query engine is limited and often wrong. Many queries are also context-dependent: the agent must work out what is missing from the user's query before it can answer. This pushed the design toward an agent with explicit skills and tools that runs a clarify–diagnose–confirm loop for reliability.

### 01:17 — Final results are not enough
Early lessons: evaluating only the final result is insufficient because *how* the agent got there matters. Correctness is essential but so is consistency — "the only thing worse than a system that doesn't work is something that just works occasionally." Inefficient trajectories are expensive and, learned the hard way, error-prone downstream because of trajectory length and context exhaustion. Moving to a more capable frontier model resolves some issues, but what actually moved the needle was restructuring the knowledge and how agents access information.

### 02:15 — Four failure-mode buckets
Correctness, completeness, and usefulness relate to the final result; efficiency relates to the trajectory. Correctness failures stem from wrong paths, misread metrics, and general hallucination. Completeness failures diagnose only part of an issue. Usefulness splits in two: dumping so much generic information that nothing is actionable, and giving advice that violates semantic intent (e.g. "reduce the number of search terms" to a user complaining of slowness). Efficiency failures — repeated reads, backtracking, dead-end searches — waste tokens and also hurt accuracy. Crucially, most of these can only be caught by inspecting the trajectory.

### 03:54 — Intervention 1: setup vs discretionary tools
The first dimension was tool architecture. Tools were split into setup tools, always called at startup, and discretionary tools, called at the model's judgement based on the problem. The analogy is onboarding into a new role: you are first told what is happening, who is doing what, and whom to talk to. Setup tools supply enough context that the agent proceeds correctly and knows *when* to reach for each discretionary tool.

### 04:45 — Intervention 2: the diagnostic playbook
The second dimension was knowledge-base organization. Raw documents work, but performance improved when reorganized into a diagnostic playbook: a router plus a set of handbooks. The router maps a symptom to a problem type and routes to one or more handbooks. Since users present concerns rather than symptoms, the agent must map concern → symptom(s); the playbook exists to make that mapping easy.

### 05:28 — Measuring the tool interventions
The two interventions were studied separately across several datasets, measuring end-to-end latency, number of tool calls, and result quality. A baseline of auto-generated tools underperformed: slow, with debatable quality. Two domain-knowledge-informed sets followed — "minimal" and "full", where full is a superset (e.g. offering both `get_shard_info` and a pre-composed `get_slowest_shard` so no post-processing is needed). Full did not perform better; it was slower with marginally worse quality. Conclusion: tool overload is real, and tool orthogonality/separability is what matters — ambiguity about whether to call B or C is itself the failure.

### 06:57 — Setup tools cut trajectory variance
Setup tools are just the minimal set with a subset moved to startup time, so the agent chooses among fewer tools while solving. Headline results for setup-tools and minimal were similar; the difference appeared only on trajectory inspection. Minimal-without-setup-tools produced far more unique tool-call sequences. Not every unique sequence is bad, but some are, and reducing the number of decisions the LLM must make at any point reduces variance and improves consistency — achieved here by forcing an onboarding context.

### 07:58 — Playbook results
Playbook effects were bucketed into answer quality (answer grounding, specificity) and trajectory quality (first-pass success, dead-end rate). Playbooks improved performance across the board versus reading raw guides, with a 43% reduction in total tokens and a 48% reduction in total error rate, plus somewhat better instruction following. Making information easier to access reduced cost *and* reduced forgetfulness, improving reliability.

### 08:59 — Open problems and closing takeaways
Not everything works as expected; recursive self-improvement — a recurring theme at the summit — is a prime candidate for further gains, though common failure modes are already reduced. Closing advice: measure the trajectory, not just the final answer, since many issues never surface in the final result; structure knowledge so an agent can identify and access it easily; and audit your tooling to separate mandatory baseline context from discretionary/exploratory context. Achieving correctness, completeness, usefulness, and efficient trajectories together makes production-reliable agents likely.

## Notable Quotes
- "The only thing worse than a system that doesn't work is something that just works occasionally."
- "Most of these things can only be resolved by looking at the trajectory. They don't show up in the final result."
- "Tool overload is very much a real thing. And more importantly, what I'd call tool orthogonality or separability is pretty important."
- "Users don't come to you saying I have a certain symptom — they have concerns. It's the agent's job to actually map the concern to a symptom or a set of symptoms."

## Concepts Introduced
- [[Trajectory-Based Evaluation]] — grading the sequence of agent actions, not just the final answer, to surface efficiency and consistency failures.
- [[Setup Tools]] — tools always invoked at agent startup to force a baseline onboarding context before discretionary tool use.
- [[Discretionary Tools]] — tools the model elects to call based on the specific problem, after setup context is established.
- [[Diagnostic Playbook]] — a symptom→problem-type router plus handbooks, replacing raw documentation as the agent's knowledge base.
- [[Tool Orthogonality]] — the property that an agent can unambiguously decide which of two tools to call; degraded by superset/overlapping tool sets.
- [[Agent Failure Taxonomy]] — correctness, completeness, usefulness (answer-level) and efficiency (trajectory-level).
- [[Clarify-Diagnose-Confirm Loop]] — the agent's control loop for context-dependent diagnostic queries.
