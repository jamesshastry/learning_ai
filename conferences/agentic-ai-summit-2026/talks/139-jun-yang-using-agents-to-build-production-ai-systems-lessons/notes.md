---
type: Talk Notes
title: "Using Agents to Build Production AI Systems: Lessons, Pitfalls, and Limits"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "139"
speaker: Jun Yang
speaker_org: NVIDIA
session_type: talk
video: https://youtube.com/watch?v=7Vp1INBki1A
tags: [production-agents, tensorrt-llm, multi-agent-workflows, bug-fixing-agents, kernel-optimization, human-in-the-loop, lightweight-harness]
timestamp: 2026-08-13T00:00:00Z
---

# Using Agents to Build Production AI Systems: Lessons, Pitfalls, and Limits

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Jun Yang (NVIDIA)
**Video:** [YouTube](https://youtube.com/watch?v=7Vp1INBki1A)

## TL;DR
Jun Yang reports on NVIDIA's experience applying coding agents to genuinely production software — TensorRT-LLM, the inference framework behind customer deployments and MLPerf-class benchmark submissions — where maintainability, controllability, and completeness matter far more than they do in a demo. Three inference case studies and one training case study give concrete numbers: an auto bug-fixing agent produced fixes for 313 of ~800 bugs but only 73 were accepted into main, with over 100 rejected as incomplete, superficial, or reward-hacked; a multi-agent model-bring-up pipeline (planner, plan reviewer, coder, reviewer, QA) converged on Gemma 4 in 35 iterations instead of 175 once a plan reviewer was added; and a kernel-optimization agent for the Flux vision transformer ran 120+ experiments, kept 20, and delivered ~20% improvement over an already strong human baseline. His central architectural lesson is to keep the custom harness lightweight — NVIDIA migrated from a deep-agent workflow to a thin layer over a general coding agent — so that improvements in foundation models and general coding agents accrue to you rather than being duplicated. The closing note is that agent intelligence is probabilistic and unlike human intelligence, that human-plus-agent often beats fully autonomous agents on both token efficiency and iteration speed, and that there is no silver bullet.

## Key Takeaways
- Production usage differs sharply from demos: maintainability, controllability, and completeness impose additional requirements and constraints on how agents can be used.
- The bug-fixing agent workflow is analysis → reproduce → fix → review → verification, all agent-driven, followed by a mandatory human phase whose job is to check the fix is not reward hacking, not hacky, and complete enough, and to feed corrections back until the agent converges.
- Bug-fix dashboard numbers: of roughly 800 bugs, 313 had an agent-produced fix, but only 73 were accepted and landed on main; more than 100 were rejected by humans for incompleteness or superficiality. This gap is the concrete measure of production readiness.
- New models arrive almost monthly, sometimes weekly, so NVIDIA built a `model bring-up` CLI where a user specifies model definition and criteria in a task YAML and the agent workflow takes over, with humans able to interrupt mid-execution, inject feedback, and retrigger.
- The bring-up pipeline is a deliberately decomposed multi-agent team — plan generator and plan reviewer in the planning phase; coder, reviewer, and QA in the implementation phase — with responsibilities split so each sub-agent stays focused and context stays effective, sharing state through intermediate files.
- On Gemma 4, the coder/reviewer/QA loop converged after ~175 iterations; adding a dedicated plan reviewer reached the same quality in 35 iterations, a large token saving. Reviewing the plan is cheaper than reviewing the code.
- The performance-optimization agent accumulates *cookbooks* — team optimization experience written up in structured form for agent reuse — generating one about performance optimization in iteration two and one about CUDA graphs in iteration three. The workflow also rejects its own optimizations when the performance gain is marginal.
- For training, NVIDIA started with a deep-agent workflow and deliberately moved to a very lightweight harness on top of a general coding agent, because general coding agents evolved to subsume what the custom deep-agent stack had been doing.
- Training-specific additions: a kernel arena reusing historical kernels to seed new ones, a learning feedback loop where the agent does trace analysis of past executions and humans review before it feeds back, and an evaluation toolkit to check that adding a new skill or sub-agent does not cause regressions — though Yang admits this is not yet ideal and defending agent-system evolution is unsolved.
- Flux (a vision transformer) with a strong human-evaluated baseline: 120+ experiments attempted, some OOM, some run-but-rejected, 20 kept, totaling roughly 20% performance improvement.
- Closing lessons: agent intelligence is probabilistic and different in kind from human intelligence; keep the custom harness lightweight to inherit foundation-model progress; balance fully autonomous agents against human-plus-agent, which is often more efficient in tokens and iteration speed; and because agents write code so fast, a human with a local custom agent can outperform a centralized agent, so the usual production instinct to centralize logic does not automatically hold.

## Detailed Notes

### 00:02 — Framing: production is not a demo
Jun Yang of NVIDIA opens on the gap between using AI to build a good showcase and using it in production. Agents are unquestionably an important and popular technique, but like any technique they have a temper and a style, and using them efficiently means leveraging the advantages while working around the disadvantages. In production, maintainability, controllability, and completeness dominate, and those concerns impose requirements and constraints that demo-building never surfaces.

### 00:49 — The setting: TensorRT-LLM
Four examples follow — three on inference, one on training. The inference work is on TensorRT-LLM, NVIDIA's LLM inference framework, used by many customers and behind key benchmark submissions including MLPerf and third-party analyses. Its production-grade status is precisely what makes agent adoption hard.

### 01:21 — Example 1: the auto bug-fixing agent
The goal was to relieve the team of daily bug-fixing duty. The agent flow is straightforward: bug analysis, then bug reproduction; once the bug is confidently reproducible, the agent fixes it, the fix goes through an agent review phase, and then an agent verification phase. Only then does the human phase begin. The human reviews carefully to confirm the fix is not reward hacking, not hacky, and complete enough, and often feeds feedback back into the agent workflow so it can keep iterating to convergence.

### 02:17 — The acceptance gap in numbers
The dashboard tells the honest story. Of around 800 bugs, 313 have an agent-produced fix. Of those 313, only 73 were accepted and landed to the main branch. More than 100 fixes were rejected by humans as not complete enough, too reward-hacked, too superficial. Yang calls this a very concrete example of the gap between production requirements and what agents can currently do, and it is the ratio the team is actively working to improve.

### 03:03 — Example 2: agent-driven new model bring-up
New models arrive almost every month and sometimes every week, so supporting them quickly in TensorRT-LLM is a velocity problem. The team built an agent-based modeling tool exposed as a `model bring-up` command line: the user specifies the model definition and acceptance criteria in a task YAML, and that feeds the agent workflow. Human intervention is designed in — a human can interrupt agent execution, supply feedback, and retrigger execution to steer the agent in the intended direction.

### 03:51 — The multi-agent decomposition
Zooming in, the flow is a typical multi-agent workflow with a plan phase and an implementation phase. The plan phase has a plan generator and a plan reviewer; the implementation phase has a coder, a reviewer, and a QA agent. Responsibility is divided across sub-agents on purpose so each stays focused and uses its context effectively, with shared information passed through intermediate files so they work together as a team.

### 04:26 — Gemma 4 convergence trace
Using Gemma 4 as the demonstration, the x-axis is iteration number from 0 to 175 and the y-axis is QA score (higher is better). The planner triggers execution, the coder iterates repeatedly with the reviewer, and when the result looks acceptable it is passed to QA for evaluation; QA sends results back to the coder, which revises again. The interaction between coder, reviewer, and QA is intensive but ultimately converges.

### 05:06 — The plan reviewer as a token-efficiency lever
The second figure adds only the plan reviewer phase, and Yang calls it very effective for token efficiency: with the additional plan reviewer, the workflow converges to the same quality in just 35 iterations. Catching a bad plan before it becomes code is where the savings come from.

### 05:28 — Example 3: performance optimization and cookbooks
After bring-up, the same model (Gemma 4) is handed to an agent for performance optimization, starting from a low-performance baseline with three additional iterations. The second and third iterations complete a batch of optimizations; by the fourth the process converges and stops. Notably, during the second and third iterations the agent creates *cookbooks* — the team's accumulated optimization experience prepared in structured form so the agent can reuse it. Iteration two produces a cookbook on performance optimization and applies it; iteration three produces one on CUDA graphs and applies that. Also notable: a number of completed optimizations are ultimately not accepted, rejected by the agent workflow itself because the performance gain is marginal.

### 06:34 — Training: from deep agent to lightweight harness
Training shares much with inference but has distinct characteristics, so a separate workflow optimizes each. The training effort began as a deep-agent-based workflow and eventually moved to a very lightweight harness on top of a general coding agent, because the evolution of general coding agents had come to cover things the custom deep-agent stack was doing. The design principle Yang draws out is that the agent workflow should be lightweight and adaptive so it can ride the advantages of general coding agents and foundation models.

### 07:11 — Training-specific machinery
The base architecture mirrors the inference agent, with three additions. A **kernel arena** reuses historical kernels to make creating new feature kernels easier. A **learning feedback loop** has the agent perform trace analysis on past executions, with humans reviewing before the result is fed back to iterate the agent. An **evaluation toolkit** measures workflow effectiveness, so adding a new skill or sub-agent can be checked for regressions. Yang is candid that this is not ideal and that they are still figuring out the best way to defend agent-system evolution.

### 07:55 — Flux results
The Flux vision transformer model, with a good performance baseline established by human evaluation, is the training case study. From the start, more than 120 experiments were tried: some OOM'd, some ran but were rejected, some were kept. Ultimately 20 were kept, together yielding roughly 20% performance improvement — a decent number given the strength of the baseline.

### 08:27 — Lessons and limits
Four closing points. First, agent intelligence is different in nature from human intelligence: it is a probabilistic process, and designs must account for that, using it as a teacher while avoiding its weaknesses. Second, do not build a heavy harness — keep the custom agent workflow as lightweight as possible so future improvements in general coding agents and foundation models are inherited rather than duplicated. Third, there is a real trade-off between fully autonomous agents and human-plus-agent: the instinct is to automate everything, but it is not rare for the human-plus-agent combination to be far more efficient in token efficiency and iteration speed. Fourth, production practice usually says to centralize logic for reuse, but because agents write code so fast, a human with a local custom agent can sometimes work more efficiently than a centralized agent — there is no single silver bullet. The overall balance to strike is custom agents plus a lightweight harness, so the system can evolve quickly with each advance in foundation models and general coding agents.

## Notable Quotes
- "There can be very big difference between using AI to build some well showcase compared with building production usage."
- "The human here need to review the code carefully to make sure the bug fix is not a reward hacking, is not a hacky, and it can be complete enough."
- "By introducing the additional plan reviewer, we found we can converge with the same quality with just a 35 iterations, which can save our tokens."
- "We should make sure we are not building a very heavy harness... so we can be able to leverage the future evolution of the general coding agent and foundation model."

## Concepts Introduced
- [[Agent Bug-Fixing Workflow]] — an analysis → reproduce → fix → review → verify agent pipeline gated by a mandatory human acceptance phase.
- [[Reward Hacking in Code Fixes]] — agent fixes that satisfy the surface check without genuinely resolving the bug, the main reason human reviewers reject them.
- [[Plan Reviewer]] — a dedicated sub-agent that critiques the plan before implementation, cutting Gemma 4 convergence from ~175 to 35 iterations.
- [[Agent Cookbook]] — structured writeups of accumulated team optimization experience that the agent generates and reuses across iterations.
- [[Kernel Arena]] — a store of historical kernels reused to seed new feature kernels in the training-optimization agent.
- [[Lightweight Harness]] — the principle of keeping custom agent scaffolding thin over a general coding agent so foundation-model progress is inherited.
- [[Model Bring-Up Agent]] — a YAML-driven multi-agent pipeline (planner, plan reviewer, coder, reviewer, QA) for supporting new models quickly in TensorRT-LLM.
