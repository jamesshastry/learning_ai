---
aliases: ["average reward evaluation", "lifetime reward evaluation"]
tags: [evaluation, reinforcement-learning]
type: concept
first_seen: cs224r/16
sources:
  - course: cs224r
    lecture: "16"
    timestamps: ["10:20", "13:43", "14:43"]
---
# Continuing Policy Evaluation

Evaluates autonomous RL by the average reward accumulated over the agent's whole lifetime, the limit of (1/H) times the sum of rewards as H goes to infinity. The expectation is over the learning process, not a single fixed policy. It suits settings like a Mars rover where behavior while learning matters.

## Key Points from Sources

- **cs224r Lecture 16**

## Related Concepts

- [[Deployed Policy Evaluation]] (contrasts with) — Lifetime reward rather than final policy quality
