---
aliases: ["Incremental MC"]
tags: [reinforcement-learning, sampling]
type: concept
first_seen: cs234/03
sources:
  - course: cs234
    lecture: "03"
    timestamps: ["23:35", "24:30", "33:27"]
---
# Incremental Monte Carlo

A running-average form of Monte Carlo, V(s) <- V(s) + alpha (G - V(s)). With alpha = 1/N(s) it reproduces the sample mean, and a general alpha acts as a learning rate toward the return target. Its properties depend on the learning-rate schedule.

## Key Points from Sources

- **cs234 Lecture 03**

## Related Concepts

- [[Learning Rate Convergence Conditions]] (uses) — Converges under the stated step-size conditions
- [[Monte Carlo Policy Evaluation]] (part of) — Online form of MC evaluation
