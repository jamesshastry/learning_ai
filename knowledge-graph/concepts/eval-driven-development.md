---
aliases: ["evals as source of truth", "eval-driven development", "Eval-First Training", "Eval Maxing", "Evaluation-Driven Development"]
tags: [evaluation, agents, industry, methodology, agent-evaluation, process, training, application]
type: concept
first_seen: cme295/09
sources:
  - course: cme295
    lecture: "09"
    timestamps: ["01:36:30", "01:36:48", "01:37:01", "01:40:34"]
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

Treating problems as evals problems, because your expertise sits at the output level. Users dictate the inputs and prompts get adjusted more automatically, so you judge what the output should be and build a constrained set of input-output pairs for the system to hill-climb on. Shervine pairs this with studying quality against cost at the task level, since price per token and lines of code both mislead.

## Key Points from Sources

- **cme295 Lecture 09**
- **cs329z Lecture 10**
- **cs329z Lecture 14**
- **mse435 Lecture 06**

## Related Concepts

- [[Goodhart's Law]] (related to) — Counting lines of code stops measuring productivity
- [[AI Task Time Horizon]] (related to) — Longer tasks finish end to end, so aim at the end goal
- [[Capability Benchmark Hill-Climbing]] (enables) — Offline automated evals give the tightest hill-climbing loop
- [[Harbor]] (uses)
- [[Quick-and-Dirty Prototyping]] (contrasts with) — Process should evolve continuously from the quick end to the rigorous end
- [[Error Analysis for Agentic Workflows]] (uses) — Driven by error analysis
- [[RLVR (RL with Verifiable Rewards)]] (enables) — Evals provide the reward signal that RL training optimizes against.
- [[Enterprise Model Specialization]] (enables) — Enterprise-specific evals are what enable meaningful model specialization beyond frontier labs.
