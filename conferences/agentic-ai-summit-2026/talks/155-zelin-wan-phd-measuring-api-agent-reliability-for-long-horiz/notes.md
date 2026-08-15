---
type: Talk Notes
title: "Measuring API Agent Reliability for Long Horizon Tasks in Production"
conference: agentic-ai-summit-2026 Agentic AI Summit 2026
organization: UC Berkeley RDI
talk_id: "155"
speaker: Zelin Wan
speaker_org: Postman
session_type: talk
video: https://youtube.com/watch?v=v6dnEzND-sM
tags: [agent-benchmarks, api-agents, long-horizon-tasks, agent-reliability, synthetic-task-generation, evaluation-harness, enterprise-ai]
timestamp: 2026-08-13T00:00:00Z
---

# Measuring API Agent Reliability for Long Horizon Tasks in Production

**Conference:** Agentic AI Summit 2026 (UC Berkeley RDI)
**Speaker:** Zelin Wan (Postman)
**Video:** [YouTube](https://youtube.com/watch?v=v6dnEzND-sM)

## TL;DR
Postman built **API Flow Bench**, a benchmark that measures whether AI agents can stay correct across long chains of dependent API calls rather than one-shot API questions. On isolated single-API tasks nearly every current model scores 88–97%, which makes the problem look solved; when the same primitives are chained so each step consumes the previous step's output, scores collapse to 44–73%. The benchmark decomposes API work into seven failure modes (authentication, discovery, schema repair, multi-step execution, error recovery, pagination, statefulness), grades each separately so failures are diagnosable, and generates tasks over a simulated enterprise API ecosystem behind three trustworthiness gates (self-testing, solvability, golden replay). Across ~44,000 trials over 19 models, open-source models (GLM, Qwen3) are now reaching the second and third leaderboard positions alongside closed frontier models. The core message for enterprises: the risk isn't whether a model can answer, it's that a tiny early error compounds into a broken result twenty steps later.

## Key Takeaways
- Single-API tasks are effectively saturated — most models, including small ones, land between **88% and 97%** pass rate — so solo-task benchmarks no longer separate models.
- Chaining those same tasks into dependency chains drops pass rates to **44–73%** without making any individual step harder; the difficulty is *carrying state and correctness forward*, not the API call itself.
- The benchmark decomposes API work into **seven failure modes** — authentication, discovery, schema repair, multi-step execution, error recovery, pagination, statefulness — and grades each independently, because "failed at statefulness" and "failed at pagination" have completely different causes.
- Tasks are generated on top of a **simulated enterprise API ecosystem** via a multi-step pipeline starting at step zero (ecosystem generation), with a validation step after every generated task.
- **Solvability gate:** a frontier model attempts each candidate task 10 times and the task is kept only if it passes at least 3 times; failing tasks go to a *fixer agent* that sees the trial transcripts and code, then get re-run, and are discarded and regenerated if they still fail.
- **Golden replay gate:** for chain tasks, the reference answers from each subtask are concatenated and replayed through the chain to confirm the assembled chain is actually correct.
- Grading uses **three validators** — two deterministic (final environment state, final answer) that produce the leaderboard pass rate, plus an LLM validator that is *not* scored and instead flags doubtful passes for human review.
- Scale: **467 tasks across 13 generated worlds**, yielding ~20-step long chain tasks, **19 models evaluated**, 5 samples per model per trial, ≈**44,000 trials** total, with all transcripts published on the leaderboard.
- Open-source models are converging on the closed frontier: GLM and Qwen3 variants occupy second and third positions on the chain-task leaderboard (orange bars = open source, purple = closed).

## Detailed Notes

### 00:02 — The enterprise long-horizon failure problem
Zelin Wan, an engineer at Postman, opens with the operational pain their benchmark targets: when a company puts an AI agent on a long-horizon task, a small mistake made early can fail the entire task. The tasks they care about are the ones engineers actually build against a service — wiring a build job to a monitoring API, creating a record, recovering from a rate limit — and those are exactly the task shapes encoded in the benchmark.

### 00:51 — Solo tasks look solved; chains do not
On single-API tasks, nearly all models — including small ones — reach 88–97%, which superficially suggests the problem is solved. But when those single tasks are wired into a long dependent chain, scores fall to 44–73%. Wan is careful about the interpretation: the individual tasks did not get harder. The failure appears precisely where a later task depends on the output of an earlier one. Since enterprise business logic is wrapped in APIs and agents are now being wired into those APIs, a small early error becomes a large downstream problem. The framing he lands on: the real question is no longer *can the model answer*, it's *can the agent stay correct across a long horizon of dependent tasks* — the difference between answering and executing.

### 02:20 — Seven failure modes as the minimum covering set
One or two failure modes aren't enough to characterize real API work, so the benchmark breaks it into seven: authentication, discovery, schema repair, multi-step execution, error recovery, pagination, and statefulness. Each is graded separately because each fails for a different reason. His worked example is statefulness: the agent updates something at step three, and step fifteen only works if that update was actually persisted at step three. A model that fails statefulness has a fundamentally different defect than one that fails pagination, and separate grading is what turns a score into a diagnosis of *why* the model failed.

### 03:12 — Simulated enterprise ecosystem and the task-generation pipeline
Rather than scraping real user workflows, they approximate them by building a simulated enterprise API ecosystem that mimics a real company's APIs, then generate tasks on top of it. Generation starts at step zero (ecosystem generation) and proceeds through a fixed sequence of steps, with a validation step attached to every generated task. The motivation is explicit: LLM-generated tasks include some that are simply unsolvable, and evaluating frontier models on unsolvable tasks would misattribute generator noise to model limits. When a task fails validation, its trial transcripts and code are handed to a **fixer agent**; the repaired task is re-run through the trials, and if it still fails it is discarded and regenerated.

### 04:46 — Benchmark architecture: ecosystem, tasks, harness, graders
The bench has four components: the API ecosystem, the tasks built on it, one shared harness, and the graders that score each trial. The harness exposes seven tools operating over five entity types, and every task and every trial runs on that same harness — only the ecosystem and the graders vary. This keeps the tool surface constant so differences in score reflect model behavior rather than harness differences.

### 05:02 — Three validators, two of them deterministic
Grading uses three validators. Two are deterministic: one checks the final state of the environment, the other checks the final answer the agent produced. Those two produce the pass rate shown on the public leaderboard. The third is a language-model validator that is deliberately excluded from the score and used only to flag doubtful passes for human review.

### 05:30 — Three gates for trustworthy synthetic tasks
To make generated tasks trustworthy, three gates each guard a different generation failure. **Self-testing:** a blank submission must always fail, and a reference answer with sabotaged evidence must also fail — if either passes, the task or its validator is broken. **Solvability:** a frontier model runs each task 10 times and the task is kept only if it passes at least 3 times. **Golden replay:** for chain tasks, the reference answers from every subtask are assembled and replayed through the full chain to confirm the composed chain is correct and behaves as intended.

### 06:34 — Experimental scale and leaderboard
The run covers 467 tasks across 13 generated worlds, condensing into roughly 20-step long chain tasks, evaluated over 19 models with five samples per model per trial — around 44,000 trials in total, all transcripts published on the leaderboard. Next version plans to expand both the number of tasks and the chain length. On the chain-task leaderboard, orange bars mark open-source models and purple bars closed models; the leaderboard was refreshed the week of the talk with additional recent models. The notable finding is that open-source models are approaching the top group of closed models — GLM and Qwen3 variants reach the second and third positions.

### 08:02 — Three takeaways
First, all current models — even small ones — do well on single tasks, which hides the gap between them; chain tasks exist to expose that limit, and the recurring pattern is a tiny early mistake becoming a broken report much later. Second, anyone generating synthetic tasks should use hard gates — his example being at least 3 passes out of 10 trials — plus golden replay to confirm the reference answer actually works. Third, both deterministic and LLM validators are needed, with a human in the loop continually polishing them, because a wrong validator cannot reveal the true performance of the models. The blog and leaderboard are at blog.postman.com.

## Notable Quotes
- "So, the task itself didn't getting harder, but if the later task is depend on the result of the previous task, the earlier task, then that's where the model start to fail."
- "The real problem is can the AI agent stay correct across a long horizon of dependent chain task. So, that's the difference between answering and executing."
- "When you guys generate synthetic task, always use the hard gate to make sure the task you generated are trustworthy."
- "A wrong validator cannot reveal the true performance of the models."

## Concepts Introduced
- [[API Flow Bench]] — Postman's benchmark measuring whether agents stay correct across chains of dependent enterprise API calls.
- [[Long-Horizon Dependent Chain Task]] — a task whose later steps consume earlier steps' outputs, so early errors compound instead of being isolated.
- [[API Failure Mode Taxonomy]] — the seven separately graded categories of API work: authentication, discovery, schema repair, multi-step execution, error recovery, pagination, statefulness.
- [[Solvability Gate]] — keeping a generated task only if a frontier model passes it at least 3 of 10 attempts.
- [[Golden Replay]] — validating a composed chain task by replaying the concatenated reference answers of its subtasks.
- [[Self-Testing Gate]] — checking that blank submissions and evidence-sabotaged reference answers both fail, catching broken tasks or validators.
- [[Deterministic vs LLM Validator]] — scoring on deterministic final-state and final-answer checks while using an LLM validator only to flag doubtful passes for human review.
- [[Simulated Enterprise API Ecosystem]] — a synthetic mimic of a real company's API surface used as the substrate for task generation.
