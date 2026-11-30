---
aliases: ["PAV", "process advantage verifiers"]
tags: [online-rl, process-supervision, llm-reasoning]
type: concept
first_seen: cs224r/10
sources:
  - course: cs224r
    lecture: "10"
    timestamps: ["01:06:08", "01:06:39", "01:07:21"]
---
# Process Advantage Verifier

A learned model that predicts per-step advantages under a rollout (prover) policy and is added as a dense bonus to the 0/1 outcome reward in online RL. It gave 5-6x sample efficiency and 6-7% higher accuracy than outcome-reward RL and helped find solutions to hard questions through better exploration.

## Key Points from Sources

- **cs224r Lecture 10**

## Related Concepts

- [[Process Reward Model]] (example of) — A process reward model that predicts advantages rather than raw scores
- [[Reinforcement Learning with Verifiable Rewards]] (composes) — Adds dense advantage bonus on top of the outcome reward
- [[Step-Level Advantage]] (uses) — Regression target
