---
aliases: ["Monte Carlo Online Control"]
tags: [reinforcement-learning, control]
type: concept
first_seen: cs234/04
sources:
  - course: cs234
    lecture: "04"
    timestamps: ["17:38", "18:28"]
---
# Monte Carlo Control

Model-free control that samples a full episode under an epsilon-greedy policy, updates Q toward observed returns with a first-visit average, then makes the policy epsilon-greedy with respect to the new Q. Epsilon decays (1/k), and with a GLIE schedule it converges to Q star in the tabular case.

## Key Points from Sources

- **cs234 Lecture 04**

## Related Concepts

- [[Monte Carlo Policy Evaluation]] (uses) — Evaluation step is first-visit MC on Q
- [[Greedy in the Limit of Infinite Exploration]] (uses) — GLIE condition gives convergence to Q star
