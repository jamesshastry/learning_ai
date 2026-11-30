---
aliases: ["evals as source of truth", "eval-driven development", "Eval-First Training", "Eval Maxing", "Evaluation-Driven Development"]
tags: [methodology, agent-evaluation, evaluation, process, agents, training, application]
type: concept
first_seen: cs329z/10
sources:
  - course: cs329z
    lecture: "10"
    timestamps: ["13:21", "15:23", "25:10"]
  - course: cs329z
    lecture: "14"
    timestamps: ["03:07", "03:57", "02:27"]
  - course: mse435
    lecture: "06"
    timestamps: ["24:04", "24:45", "24:52", "25:16"]
---
# Eval-Driven Development

The practice at AI labs where evaluation benchmarks define the training roadmap — you first define the hill to climb (the eval), then use RL as an "eval-maxing machine" to climb it. Evals are the most guarded asset at labs. SWE-bench sparked the coding model race. Enterprise evals differ from lab evals and define the specialization opportunity.

## Key Points from Sources

- **cs329z Lecture 10**
- **cs329z Lecture 14**
- **mse435 Lecture 06**

## Related Concepts

- [[Capability Benchmark Hill-Climbing]] (enables) — Offline automated evals give the tightest hill-climbing loop
- [[Harbor]] (uses)
- [[Quick-and-Dirty Prototyping]] (contrasts with) — Process should evolve continuously from the quick end to the rigorous end
- [[Error Analysis for Agentic Workflows]] (uses) — Driven by error analysis
- [[RLVR (RL with Verifiable Rewards)]] (enables) — Evals provide the reward signal that RL training optimizes against.
- [[Enterprise Model Specialization]] (enables) — Enterprise-specific evals are what enable meaningful model specialization beyond frontier labs.
